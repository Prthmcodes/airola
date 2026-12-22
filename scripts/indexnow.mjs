// Tells Bing and other IndexNow search engines which pages changed. Google does not use IndexNow.
// Run by hand after a deploy that the owner has approved:
//   node scripts/indexnow.mjs                      dry run: lists the URLs, sends nothing
//   node scripts/indexnow.mjs --since=2026-12-22   only pages with a sitemap lastmod on or after that date
//   node scripts/indexnow.mjs --submit             sends them
// The key file in public/ is public by design: it proves we control the site.
import { readFile, readdir } from 'node:fs/promises';

const HOST = 'airola.co.uk';
const args = process.argv.slice(2);
const unknown = args.filter(a => a !== '--submit' && !/^--since=\d{4}-\d{2}-\d{2}$/.test(a));
if (unknown.length) {
  console.error(`Unknown option: ${unknown.join(' ')}`);
  process.exit(1);
}
const submit = args.includes('--submit');
const since = args.find(a => a.startsWith('--since='))?.slice(8) ?? '';

const publicDir = new URL('../public/', import.meta.url);
const key = (await readdir(publicDir)).find(f => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
if (!key) throw new Error('No IndexNow key file in public/');

const sitemap = await readFile(new URL('sitemap.xml', publicDir), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)]
  .filter(([, , lastmod]) => lastmod >= since)
  .map(([, loc]) => loc);

console.log(`${urlList.length} URLs${since ? ` changed since ${since}` : ''}:`);
urlList.forEach(u => console.log(`  ${u}`));

if (!submit) {
  console.log('Dry run: nothing sent. Add --submit to send.');
} else if (urlList.length) {
  const keyLocation = `https://${HOST}/${key}.txt`;
  const live = await fetch(keyLocation);
  if (!live.ok || (await live.text()).trim() !== key) throw new Error(`Key file is not live at ${keyLocation}: deploy first`);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
  });
  console.log(`IndexNow answered ${res.status} ${res.statusText}`);
  if (!res.ok) process.exit(1);
}
