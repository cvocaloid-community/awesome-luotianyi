import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const root = '/data/dsh/home/Luotianyi/awesome-luotianyi';
const token = process.env.GITHUB_TOKEN;
const dir = path.join(root, 'dist/subrepos');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const repos = fs.readdirSync(dir).filter((n) => fs.statSync(path.join(dir, n)).isDirectory());
for (const repo of repos) {
  const w = '/tmp/eng-' + repo;
  fs.rmSync(w, { recursive: true, force: true });
  let ok = false;
  for (let a = 0; a < 4; a += 1) {
    try {
      execFileSync('git', ['clone', '-q', 'https://x-access-token:' + token + '@github.com/cvocaloid-community/' + repo + '.git', w], { stdio: 'pipe' });
      fs.cpSync(path.join(dir, repo), w, { recursive: true });
      execFileSync('git', ['add', '-A'], { cwd: w, stdio: 'pipe' });
      try { execFileSync('git', ['-c', 'user.name=cvocaloid-bot', '-c', 'user.email=bot@cvocaloid.invalid', 'commit', '-q', '-m', 'chore(engine): sync i18n and character-detection updates [skip ci]'], { cwd: w, stdio: 'pipe' }); } catch (e) { const t = String(e.stdout||'')+String(e.stderr||''); if (/nothing to commit|no changes/i.test(t)) { console.log(repo, 'unchanged'); ok = true; break; } throw e; }
      execFileSync('git', ['push', 'origin', 'HEAD:refs/heads/main'], { cwd: w, stdio: 'pipe' });
      console.log(repo, 'pushed'); ok = true; break;
    } catch (e) { const t = String(e.stderr || e.message).slice(0,100); console.log(repo, 'retry', a+1, t); await sleep(15000); }
  }
  if (!ok) console.log(repo, 'FAILED');
  await sleep(3000);
}