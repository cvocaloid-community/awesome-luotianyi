import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/util.mjs';
import { loadRegistry, saveRegistry } from './lib/registry.mjs';
import { assignCharacter } from './lib/character.mjs';
import { assignTags } from './lib/tags.mjs';
import { evaluateRepo, loadRules } from './lib/match.mjs';

// Re-review every historical entry against the rules as they stand now.
//
// The catalog grew under a single-character rule set. Moving to per-character volumes
// means some entries belong elsewhere, some were rejected for reasons that no longer
// apply, and many carry tags assigned before the vocabulary existed. This produces a
// report first; nothing is changed until --apply.
function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; }
}

// Character detection is much weaker without the README: the name and a one-line
// description rarely name the character, while the README usually does.
function readmeFor(root, fullName) {
  try {
    return fs.readFileSync(path.join(root, 'data/archive/readme', String(fullName).replace('/', '__') + '.md'), 'utf8');
  } catch { return ''; }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root || process.cwd());
  const apply = !!args.apply;
  const registry = loadRegistry(root);
  const characters = readJson(path.join(root, 'data/characters.json'), { characters: [], other: { id: 'other' } });
  const tagsConfig = readJson(path.join(root, 'data/tags.json'), { tags: [] });
  const manual = readJson(path.join(root, 'data/tags.manual.json'), {});
  const rules = loadRules(path.join(root, 'data/rules/detection.json'));
  const low = readJson(path.join(root, 'data/entries/low.json'), { version: 1, entries: [] });
  // A waiver records a maintainer decision that a suggestion is rejected: without it the
  // same item is re-suggested on every run.
  const waivers = readJson(path.join(root, 'data/review/waivers.json'), { entries: [] });
  const waived = new Set((waivers.entries || []).map((w) => w.full_name + '|' + w.action));

  const report = { generated_at: new Date().toISOString(), listed: [], low: [], rejected: [], excluded: [], summary: {} };

  // 1. Listed: is the character right, and do the tags still validate?
  for (const entry of registry.listed.entries) {
    const expected = assignCharacter({
      full_name: entry.full_name, name: String(entry.full_name).split('/')[1],
      desc: entry.desc, topics: entry.topics || []
    }, characters, readmeFor(root, entry.full_name));
    const item = { full_name: entry.full_name, current: entry.character || null, expected };
    if (entry.character && entry.character !== expected) item.action = 'reassign-character';
    const nextTags = assignTags(entry, tagsConfig, manual);
    if (JSON.stringify(nextTags) !== JSON.stringify(entry.tags || [])) {
      item.tags_before = entry.tags || [];
      item.tags_after = nextTags;
      item.action = item.action || 'retag';
    }
    if (item.action && !waived.has(item.full_name + '|' + item.action)) report.listed.push(item);
  }

  // 2. Low relevance: would any of them qualify as listed under the current rules?
  for (const entry of low.entries || []) {
    const evaluation = evaluateRepo({
      id: entry.id, full_name: entry.full_name, name: String(entry.full_name).split('/')[1],
      description: entry.desc || '', topics: [], stargazers_count: entry.stars || 0,
      archived: false, fork: false, size: 1
    }, rules, {});
    if (evaluation.verdict === 'issue' || evaluation.verdict === 'queue') {
      if (!waived.has(entry.full_name + '|consider-listing')) report.low.push({ full_name: entry.full_name, score: evaluation.score, verdict: evaluation.verdict, action: 'consider-listing' });
    }
  }

  // 3. Rejected: was the reason specific to the old single-character scope?
  for (const entry of registry.rejected.entries) {
    const reason = String(entry.reason || '');
    // A rejection whose stated reason is about Luo Tianyi specifically may not hold now
    // that other characters have their own volumes.
    if (/仅|只|与洛天依|不相关|相关性/.test(reason) && /洛天依/.test(reason)) {
      if (!waived.has(entry.full_name + '|review-against-new-scope')) report.rejected.push({ full_name: entry.full_name, reason, action: 'review-against-new-scope' });
    }
  }

  report.summary = {
    listed_total: registry.listed.entries.length,
    listed_needing_action: report.listed.length,
    low_total: (low.entries || []).length,
    low_worth_listing: report.low.length,
    rejected_total: registry.rejected.entries.length,
    rejected_to_review: report.rejected.length
  };

  fs.mkdirSync(path.join(root, 'data/review'), { recursive: true });
  fs.writeFileSync(path.join(root, 'data/review/pending.json'), JSON.stringify(report, null, 2) + '\n');

  // Human-readable report
  const lines = [];
  lines.push('# 历史条目复审报告');
  lines.push('');
  lines.push('生成于 ' + report.generated_at.slice(0, 10) + '。本报告只提出建议，不改动数据。');
  lines.push('');
  lines.push('## 概览');
  lines.push('');
  lines.push('| 项 | 数量 |');
  lines.push('| --- | --- |');
  for (const [k, v] of Object.entries(report.summary)) lines.push('| ' + k + ' | ' + v + ' |');
  lines.push('');
  lines.push('## 已收录：需要调整');
  lines.push('');
  if (!report.listed.length) lines.push('_无。_');
  for (const item of report.listed) {
    lines.push('- `' + item.full_name + '` — ' + item.action);
    if (item.action === 'reassign-character') lines.push('  - 角色：' + item.current + ' → ' + item.expected);
    if (item.tags_after) lines.push('  - 标签：' + JSON.stringify(item.tags_before) + ' → ' + JSON.stringify(item.tags_after));
  }
  lines.push('');
  lines.push('## 相关性较低：可能可以收录');
  lines.push('');
  if (!report.low.length) lines.push('_无。_');
  for (const item of report.low) lines.push('- `' + item.full_name + '` — 评分 ' + item.score + '（' + item.verdict + '）');
  lines.push('');
  lines.push('## 已否决：按新范围重审');
  lines.push('');
  if (!report.rejected.length) lines.push('_无。_');
  for (const item of report.rejected) lines.push('- `' + item.full_name + '` — ' + item.reason.slice(0, 100));
  lines.push('');
  fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
  const reportPath = path.join(root, 'docs/REVIEW.md');
  fs.writeFileSync(reportPath, lines.join('\n'));

  if (apply) {
    let changed = 0;
    for (const item of report.listed) {
      const entry = registry.listed.entries.find((e) => e.full_name === item.full_name);
      if (!entry) continue;
      if (item.action === 'reassign-character' && item.expected) entry.character = item.expected;
      if (item.tags_after) entry.tags = item.tags_after;
      changed += 1;
    }
    saveRegistry(registry, {});
    console.log('applied to ' + changed + ' entries');
  }

  console.log(JSON.stringify(report.summary, null, 2));
}

try {
  main();
} catch (err) {
  console.error('review failed: ' + err.message);
  process.exit(1);
}