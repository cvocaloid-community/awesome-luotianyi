import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from './lib/util.mjs';

// Archive the README of every listed repo.
//
// The catalog's description is our own summary; the README is what the author actually
// claimed. When a repo disappears that text is gone with it, so keep a copy.
const MAX_BYTES = 200 * 1024;

async function gh(token, url) {
  const res = await fetch('https://api.github.com' + url, {
    headers: {
      Authorization: 'Bearer ' + token,
      Accept: 'application/vnd.github.raw',
      'User-Agent': 'cvocaloid-archive'
    }
  });
  if (!res.ok) {
    const err = new Error(url + ' -> ' + res.status);
    err.status = res.status;
    throw err;
  }
  return res.text();
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const root = path.resolve(args.root || process.cwd());
  const token = args.token || process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN required');
  const listed = JSON.parse(fs.readFileSync(path.join(root, 'data/entries/listed.json'), 'utf8')).entries || [];
  const outDir = path.join(root, 'data/archive/readme');
  fs.mkdirSync(outDir, { recursive: true });
  const indexPath = path.join(outDir, 'index.json');
  const index = fs.existsSync(indexPath) ? JSON.parse(fs.readFileSync(indexPath, 'utf8')) : { version: 1, entries: [] };
  const byName = new Map((index.entries || []).map((e) => [e.full_name, e]));
  const limit = Number(args.limit || 40);
  let saved = 0, skipped = 0, failed = 0, processed = 0;
  for (const entry of listed) {
    if (processed >= limit) break;
    processed += 1;
    const name = entry.full_name;
    const file = path.join(outDir, name.replace('/', '__') + '.md');
    try {
      const commit = await gh(token, '/repos/' + name + '/commits/HEAD');
      const sha = commit.sha;
      const known = byName.get(name);
      // Re-fetch only when the commit moved; otherwise the stored copy is current.
      if (known && known.sha === sha && fs.existsSync(file)) { skipped += 1; continue; }
      let text = await gh(token, '/repos/' + name + '/readme');
      let truncated = false;
      if (Buffer.byteLength(text, 'utf8') > MAX_BYTES) {
        text = text.slice(0, MAX_BYTES) + '\n\n<!-- truncated at 200KB by cvocaloid archive -->\n';
        truncated = true;
      }
      fs.writeFileSync(file, text);
      byName.set(name, { full_name: name, sha, bytes: Buffer.byteLength(text, 'utf8'), truncated, saved_at: new Date().toISOString().slice(0, 10) });
      saved += 1;
    } catch (err) {
      failed += 1;
      byName.set(name, { full_name: name, error: String(err.message).slice(0, 100), saved_at: new Date().toISOString().slice(0, 10) });
    }
  }
  index.entries = Array.from(byName.values()).sort((a, b) => String(a.full_name).localeCompare(String(b.full_name)));
  fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
  console.log(JSON.stringify({ processed, saved, skipped, failed, total_indexed: index.entries.length }, null, 2));
}

main().catch((err) => { console.error('archive-readme failed: ' + err.message); process.exit(1); });