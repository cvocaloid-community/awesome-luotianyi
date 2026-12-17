import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/util.mjs';

// Contents API only.
//
// git push is refused for freshly-created repos in this org ('Permission ... denied to
// IPF-Sinon') even though the token is org admin and the API reports push access; the
// API itself accepts the same writes. Pacing matters because a fast burst trips a
// secondary limit that 403s every call for about an hour.
const PROGRESS = '/tmp/cvocaloid-push-progress.log';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function note(line) { fs.appendFileSync(PROGRESS, line + '\n'); }

async function gh(token, method, url, body) {
  const res = await fetch('https://api.github.com' + url, {
    method,
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
      'User-Agent': 'cvocaloid-bootstrap'
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  let data = null;
  try { data = JSON.parse(text); } catch { data = { raw: text }; }
  if (!res.ok) {
    const err = new Error(method + ' ' + url + ' -> ' + res.status + ' ' + text.slice(0, 130));
    err.status = res.status;
    throw err;
  }
  return data;
}

function walk(dir, base) {
  const out = [];
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const rel = base ? base + '/' + name : name;
    const stat = fs.statSync(full);
    if (stat.isDirectory()) out.push(...walk(full, rel));
    else out.push({ path: rel, content: fs.readFileSync(full) });
  }
  return out;
}

async function putFile(token, org, repo, file, message) {
  const url = '/repos/' + org + '/' + repo + '/contents/' + encodeURIComponent(file.path).replace(/%2F/g, '/');
  let sha;
  try {
    const existing = await gh(token, 'GET', url);
    sha = existing.sha;
    // Skip identical files: a retry after a partial run should only pay for what is left.
    if (existing.content) {
      const current = Buffer.from(String(existing.content).replace(/\n/g, ''), 'base64');
      if (current.equals(file.content)) return false;
    }
  } catch { sha = undefined; }
  const body = { message, content: file.content.toString('base64') };
  if (sha) body.sha = sha;
  // GET-then-PUT in quick succession is what trips the secondary limit, so pause between
  // them and back off on refusal. Re-read the sha each retry: a refused PUT may still have
  // landed, and reusing the stale sha turns the next attempt into a 409.
  for (let i = 0; i < 5; i += 1) {
    try {
      await sleep(600);
      await gh(token, 'PUT', url, body);
      return true;
    } catch (err) {
      if (err.status !== 403 && err.status !== 409) throw err;
      if (i === 4) throw err;
      await sleep(20000 * (i + 1));
      try {
        const again = await gh(token, 'GET', url);
        body.sha = again.sha;
        const cur = Buffer.from(String(again.content || '').replace(/\n/g, ''), 'base64');
        if (cur.equals(file.content)) return false;
      } catch { /* keep the old sha */ }
    }
  }
  throw new Error('unreachable');
}

async function pushDir(token, org, repo, dir, message) {
  const files = walk(dir, '');
  const plain = files.filter((f) => !f.path.startsWith('.github/workflows/'));
  const workflows = files.filter((f) => f.path.startsWith('.github/workflows/'));
  let skipped = 0;
  for (const f of plain) {
    if ((await putFile(token, org, repo, f, message)) === false) { skipped += 1; continue; }
    // 4s keeps the write rate around 15/min; the limit that bites is roughly 20-25/min.
    await sleep(4000);
  }
  for (const f of workflows) {
    if ((await putFile(token, org, repo, f, message)) === false) { skipped += 1; continue; }
    await sleep(5000);
  }
  return { repo, status: 'pushed', files: files.length, skipped };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root || process.cwd());
  const token = args.token || process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN required');
  const org = args.org || 'cvocaloid-community';
  const dir = path.resolve(args.dir || path.join(root, 'dist/subrepos'));
  const only = args.only ? String(args.only).split(',') : null;
  const message = args.message || 'feat: initialize from the shared engine [skip ci]';
  const results = [];
  note('start ' + new Date().toISOString());
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (!fs.statSync(full).isDirectory()) continue;
    if (only && !only.includes(name)) continue;
    try {
      const r = await pushDir(token, org, name, full, message);
      results.push(r);
      note('pushed ' + name + ' ' + r.files);
      console.log('pushed', name, r.files);
    } catch (err) {
      results.push({ repo: name, status: 'failed', error: String(err.message).slice(0, 150) });
      note('FAILED ' + name + ' ' + String(err.message).slice(0, 130));
      console.error('FAILED', name, String(err.message).slice(0, 150));
    }
  }
  const summary = {
    pushed: results.filter((r) => r.status === 'pushed').length,
    failed: results.filter((r) => r.status === 'failed').length
  };
  note('summary ' + JSON.stringify(summary));
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => { note('FATAL ' + err.message); console.error('fatal: ' + err.message); process.exit(1); });