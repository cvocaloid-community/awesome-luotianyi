import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseArgs } from './lib/util.mjs';

// Bootstrap sub-repos over git, not the Contents API.
//
// The API path is unusable here: every write eventually returns 403 'Resource not
// accessible by personal access token' -- a per-account secondary limit that stays in
// force for about an hour, so pacing only delays the failure. Git is a separate channel
// and has no such limit.
const PROGRESS = '/tmp/cvocaloid-push-progress.log';
function note(line) { fs.appendFileSync(PROGRESS, line + '\n'); }
function git(cwd, args) { return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }

function pushRepo(token, org, repo, dir, message, workDir) {
  // One directory per repo, removed first: reusing a shared path lets a previous clone's
  // .git leak into the next run and the commit ends up with nothing to say.
  const target = path.join(workDir, repo);
  fs.rmSync(target, { recursive: true, force: true });
  const url = 'https://x-access-token:' + token + '@github.com/' + org + '/' + repo + '.git';
  git(workDir, ['clone', '-q', url, target]);
  fs.cpSync(dir, target, { recursive: true });
  git(target, ['add', '-A']);
  const dirty = git(target, ['status', '--porcelain']).trim();
  if (!dirty) return { repo, status: 'unchanged' };
  try {
    git(target, ['-c', 'user.name=cvocaloid-bot', '-c', 'user.email=bot@cvocaloid.invalid', 'commit', '-q', '-m', message]);
  } catch (err) {
    const text = String(err.stdout || '') + String(err.stderr || '');
    if (/nothing to commit|no changes added/i.test(text)) return { repo, status: 'unchanged' };
    throw new Error('commit failed: ' + text.slice(0, 200));
  }
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      git(target, ['push', 'origin', 'HEAD:refs/heads/main']);
      return { repo, status: 'pushed', sha: git(target, ['rev-parse', '--short', 'HEAD']).trim() };
    } catch (err) {
      const text = String(err.stderr || '');
      // A 403 here is throttling, not a real permission problem: the same push works when
      // attempted alone a minute later.
      if (!/403|Permission to/i.test(text) || attempt === 3) throw err;
      execFileSync('sleep', [String(30 * (attempt + 1))]);
    }
  }
  throw new Error('unreachable');
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root || process.cwd());
  const token = args.token || process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN required');
  const org = args.org || 'cvocaloid-community';
  const dir = path.resolve(args.dir || path.join(root, 'dist/subrepos'));
  const workDir = path.resolve(args.work || '/tmp/cvocaloid-push');
  fs.mkdirSync(workDir, { recursive: true });
  const only = args.only ? String(args.only).split(',') : null;
  const message = args.message || 'feat: initialize from the shared engine [skip ci]';
  // Never bootstrap a repo that owns the real catalog.
  const PROTECTED = new Set(['awesome-luotianyi', 'awesome-cvocaloid']);
  const results = [];
  note('start ' + new Date().toISOString());
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!fs.statSync(full).isDirectory()) continue;
    if (only && !only.includes(name)) continue;
    if (PROTECTED.has(name)) { note('skip protected ' + name); console.log('skip protected', name); continue; }
    try {
      const r = pushRepo(token, org, name, full, message, workDir);
      results.push(r);
      note(r.status + ' ' + name + (r.sha ? ' ' + r.sha : ''));
      console.log(r.status, name);
    } catch (err) {
      const msg = String(err.stderr || err.message).slice(0, 160);
      results.push({ repo: name, status: 'failed', error: msg });
      note('FAILED ' + name + ' ' + msg.slice(0, 140));
      console.error('FAILED', name, msg);
    }
  }
  const summary = {
    pushed: results.filter((r) => r.status === 'pushed').length,
    unchanged: results.filter((r) => r.status === 'unchanged').length,
    failed: results.filter((r) => r.status === 'failed').length
  };
  note('summary ' + JSON.stringify(summary));
  console.log(JSON.stringify(summary, null, 2));
}

main();