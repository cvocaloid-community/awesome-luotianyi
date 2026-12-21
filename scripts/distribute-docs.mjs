import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Distributes the volume-shared documents (CONTRIBUTING/CRITERIA/GOVERNANCE/...) and the
// GitHub issue/PR templates to every character volume, substituting the character name,
// repository URLs and the affiliation disclaimer. The luotianyi volume is the source of
// truth; run this after editing any of the listed files.
//
//   node scripts/distribute-docs.mjs [--out <dir>]     (default /tmp/vol-docs)
//
// The output is one tree per volume; copy each tree into a fresh clone of the matching
// awesome-* repository and commit. Nothing is pushed automatically.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chars = JSON.parse(fs.readFileSync(root + '/data/characters.json', 'utf8'));

export function xform(s, c) {
  return s
    .replace(/luotianyi-community\/awesome-luotianyi/g, 'cvocaloid-community/' + c.repo)
    .replace(/luotianyi-community/g, 'cvocaloid-community')
    .replace(/awesome-luotianyi/g, c.repo)
    .replace(/洛天依/g, c.zh)
    .replace(/Luo Tianyi/g, c.en)
    .replace(/LuoTianyi/g, c.enNoSpace)
    .replace(/Luotianyi/g, c.enNoSpace)
    .replace(/天依/g, c.zh)
    .replace(/luotianyi/g, c.id)
    .replace(/（([^（）]+)）/g, (m, inner) => {
      if (!inner.includes(' / ')) return m;
      const seen = new Set(); const out = [];
      for (const p of inner.split(' / ')) { if (!seen.has(p)) { seen.add(p); out.push(p); } }
      return '（' + out.join(' / ') + '）';
    })
    .replace(/\(([^()]+)\)/g, (m, inner) => {
      if (!inner.includes(' / ')) return m;
      const seen = new Set(); const out = [];
      for (const p of inner.split(' / ')) { if (!seen.has(p)) { seen.add(p); out.push(p); } }
      return '(' + out.join(' / ') + ')';
    });
}

export function volumeMeta() {
  const list = [];
  for (const c of chars.characters || []) {
    if (c.id === 'luotianyi') continue;
    list.push({ id: c.id, zh: c.zh, en: c.en || c.id, enNoSpace: (c.en || c.id).replace(/ /g, ''), repo: c.repo, group: c.group });
  }
  list.push({ id: 'other', zh: '中V', en: 'Chinese VOCALOID', enNoSpace: 'ChineseVOCALOID', repo: chars.other.repo, group: 'other' });
  list.push({ id: 'general', zh: '中V', en: 'Chinese VOCALOID', enNoSpace: 'ChineseVOCALOID', repo: chars.general.repo, group: 'general' });
  return list;
}

export function disclaimZh(c) {
  if (c.group === 'Vsinger') return c.zh + ' 是上海禾念信息科技有限公司（Vsinger）旗下虚拟歌手。';
  if (c.group === '五维介质') return c.zh + ' 是五维介质（Medium5）旗下虚拟歌手。';
  if (c.group === 'other' || c.group === 'general') return '中V（中文虚拟歌手）涵盖 Vsinger、五维介质等企划。';
  return c.zh + ' 是一名中文虚拟歌手。';
}
export function disclaimEn(c) {
  if (c.group === 'Vsinger') return c.en + ' is a virtual singer under Shanghai Henian Information Technology Co., Ltd. (Vsinger).';
  if (c.group === '五维介质') return c.en + ' is a virtual singer under Medium5.';
  if (c.group === 'other' || c.group === 'general') return '中V (Chinese VOCALOID) covers the Vsinger, Medium5 and other projects.';
  return c.en + ' is a Chinese virtual singer.';
}

export function applyDoc(s, c) {
  let t = xform(s, c);
  // group-accurate disclaimer
  t = t.replace(/^.*?是上海禾念信息科技有限公司（Vsinger）旗下虚拟歌手。/m, disclaimZh(c));
  t = t.replace(/^.*? is a virtual singer under Shanghai Henian Information Technology Co\.?, Ltd\. \(Vsinger\)\./m, disclaimEn(c));
  if (c.group === 'general' || c.group === 'other') {
    t = t.replace(/她/g, '它').replace(/\bher\b/g, 'it').replace(/\bshe\b/g, 'it');
  }
  return t;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out');
  const outDir = outIdx >= 0 && args[outIdx + 1] ? path.resolve(args[outIdx + 1]) : '/tmp/vol-docs';
  const files = ['docs/CRITERIA.md','docs/CRITERIA.en.md','docs/CONTRIBUTING.md','docs/CONTRIBUTING.en.md','docs/GOVERNANCE.md','docs/GOVERNANCE.en.md','docs/CODE_OF_CONDUCT.md','docs/CODE_OF_CONDUCT.en.md','docs/SECURITY.md','docs/SECURITY.en.md','.github/ISSUE_TEMPLATE/add-repo.yml','.github/ISSUE_TEMPLATE/report-correction.yml','.github/ISSUE_TEMPLATE/config.yml','.github/PULL_REQUEST_TEMPLATE.md'];
  for (const c of volumeMeta()) {
    for (const f of files) {
      const src = fs.readFileSync(root + '/' + f, 'utf8');
      fs.mkdirSync(path.join(outDir, c.repo, path.dirname(f)), { recursive: true });
      fs.writeFileSync(path.join(outDir, c.repo, f), applyDoc(src, c));
    }
  }
  console.log('written', volumeMeta().length, 'volumes to', outDir);
}