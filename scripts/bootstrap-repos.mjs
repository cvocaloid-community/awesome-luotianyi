import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/util.mjs';

// Every sub-repo runs the same engine, so the engine is copied rather than imported:
// each repo must build on its own, without a checkout of its siblings.
//
// What gets copied: scripts/, tests/, the six per-repo workflows, LICENSE.
// What does not: data/ (each repo owns its catalog) and README templates (they name
// the character).
const ENGINE = [
  'scripts/lib/github.mjs',
  'scripts/lib/match.mjs',
  'scripts/lib/pipeline.mjs',
  'scripts/lib/registry.mjs',
  'scripts/lib/render.mjs',
  'scripts/lib/rank.mjs',
  'scripts/lib/tags.mjs',
  'scripts/lib/character.mjs',
  'scripts/lib/search.mjs',
  'scripts/lib/snapshot.mjs',
  'scripts/lib/swh.mjs',
  'scripts/lib/i18n.mjs',
  'scripts/lib/readme-template.mjs',
  'scripts/lib/util.mjs',
  'scripts/add-entry.mjs',
  'scripts/archive-snapshot.mjs',
  'scripts/open-issues.mjs',
  'scripts/queue-board.mjs',
  'scripts/refresh-metadata.mjs',
  'scripts/render-readme.mjs',
  'scripts/scan-catalog.mjs',
  'scripts/scan-radar.mjs',
  'scripts/triage-issue.mjs',
  'scripts/validate.mjs'
];

const WORKFLOWS = [
  'catalog-sync.yml',
  'radar.yml',
  'triage.yml',
  'metadata-refresh.yml',
  'archive.yml',
  'ci.yml'
];

const TESTS = [
  'archive.test.mjs', 'match.test.mjs', 'open-issues.test.mjs', 'queue-board.test.mjs',
  'ranking.test.mjs', 'refresh.test.mjs', 'registry.test.mjs', 'render.test.mjs',
  'tombstone.test.mjs', 'triage.test.mjs', 'validate.test.mjs', 'window.test.mjs'
];

function read(p) { return fs.readFileSync(p, 'utf8'); }

function characterConfig(characters, sub) {
  const all = characters.characters || [];
  const hit = all.find((c) => c.id === sub.character);
  if (hit) return { version: 1, character: hit };
  if (characters.other && characters.other.id === sub.character) return { version: 1, character: characters.other };
  if (characters.general && characters.general.id === sub.character) return { version: 1, character: characters.general };
  return { version: 1, character: characters.other };
}

function scanQueries(character) {
  // The scanner's search terms come from the character's own aliases, so a sub-repo
  // only ever proposes repositories that name its character.
  return character.queries && character.queries.length ? character.queries : [character.zh, character.id];
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root || process.cwd());
  const outDir = path.resolve(args.out || path.join(root, 'dist/subrepos'));
  const characters = JSON.parse(read(path.join(root, 'data/characters.json')));
  const subrepos = JSON.parse(read(path.join(root, 'data/subrepos.json')));
  const tags = JSON.parse(read(path.join(root, 'data/tags.json')));
  const results = [];

  for (const sub of subrepos.subrepos) {
    const dir = path.join(outDir, sub.repo);
    for (const rel of ENGINE.concat(WORKFLOWS.map((w) => '.github/workflows/' + w), TESTS.map((t) => 'tests/' + t))) {
      const src = path.join(root, rel);
      if (!fs.existsSync(src)) { results.push({ repo: sub.repo, missing: rel }); continue; }
      const dst = path.join(dir, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }
    for (const rel of ['LICENSE', 'NOTICE.md', 'data/rules/detection.json', 'data/taxonomy.json']) {
      const src = path.join(root, rel);
      if (!fs.existsSync(src)) continue;
      const dst = path.join(dir, rel);
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
    }

    const char = characterConfig(characters, sub);
    fs.mkdirSync(path.join(dir, 'data'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'data/character.json'), JSON.stringify(char, null, 2) + '\n');
    fs.writeFileSync(path.join(dir, 'data/tags.json'), JSON.stringify(tags, null, 2) + '\n');
    fs.mkdirSync(path.join(dir, 'data/curated'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'data/curated/featured.json'), JSON.stringify({ version: 1, entries: [] }, null, 2) + '\n');
    fs.mkdirSync(path.join(dir, 'data/entries'), { recursive: true });
    for (const rel of ['data/entries/listed.json', 'data/entries/excluded.json', 'data/entries/rejected.json', 'data/entries/low.json', 'data/candidates/queue.json']) {
      const dst = path.join(dir, rel);
      if (fs.existsSync(dst)) continue;
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.writeFileSync(dst, JSON.stringify({ version: 1, entries: [] }, null, 2) + '\n');
    }

    // The scanner reads its query list from the rules file.
    const rulesPath = path.join(dir, 'data/rules/detection.json');
    const rules = JSON.parse(read(rulesPath));
    rules.search_queries = scanQueries(char.character);
    rules.character = char.character.id;
    fs.writeFileSync(rulesPath, JSON.stringify(rules, null, 2) + '\n');

    results.push({ repo: sub.repo, character: char.character.id, files: ENGINE.length });
  }
  console.log(JSON.stringify({ outDir, repos: results.length, results }, null, 2));
}

main();