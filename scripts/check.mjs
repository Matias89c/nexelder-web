// Post-build SEO checks over dist/. Fails the build on any problem.
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, sep } from 'node:path';

const DIST = 'dist', SITE = 'https://nexelder.vercel.app';
const LANGS = ['es', 'en', 'ca', 'it', 'fr', 'de', 'pt'];
const errors = [];
const fail = (f, m) => errors.push(`${f}: ${m}`);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p)); else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const exists = (p) => stat(p).then(() => true, () => false);
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

const pages = await walk(DIST);
const urls = new Set(pages.map((p) => SITE + '/' + p.slice(DIST.length + 1).split(sep).join('/').replace(/index\.html$/, '')));

for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const is404 = /404/.test(file);
  if (!/<html lang="[a-z-]+"/i.test(html)) fail(file, 'missing html lang');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) fail(file, 'missing <title>'); else if (title.length > 70) fail(file, `title too long (${title.length})`);
  const desc = attr(html.match(/<meta name="description"[^>]*>/)?.[0] ?? '', 'content');
  if (!desc) fail(file, 'missing meta description'); else if (desc.length > 170) fail(file, `description too long (${desc.length})`);
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) fail(file, 'must have exactly one <h1>');
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\balt\b/.test(img)) fail(file, 'img without alt');
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
    if (href.startsWith('key:')) fail(file, `unresolved ${href}`);
    const path = href.startsWith(SITE) ? href.slice(SITE.length) : href;
    // Pages only: /cuidador/, the legal pages and files are served by the panel project or public/.
    if (path.startsWith('/') && path.endsWith('/') && !path.startsWith('/cuidador/') && !urls.has(SITE + path.split('#')[0])) fail(file, `broken link ${href}`);
  }
  for (const s of html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) ?? []) {
    try { JSON.parse(s.replace(/^<script[^>]*>|<\/script>$/g, '')); } catch { fail(file, 'invalid JSON-LD'); }
  }
  const og = attr(html.match(/<meta property="og:image"[^>]*>/)?.[0] ?? '', 'content');
  if (!og) fail(file, 'missing og:image');
  else if (og.startsWith(SITE) && !await exists(join(DIST, og.slice(SITE.length)))) fail(file, `og:image not in dist: ${og}`);
  if (is404) continue;
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  if (!canonical) { fail(file, 'missing canonical'); continue; }
  if (!urls.has(canonical)) fail(file, `canonical not a built page: ${canonical}`);
  const alts = (html.match(/<link rel="alternate" hreflang="[^"]+"[^>]*>/g) ?? []).map((t) => [attr(t, 'hreflang'), attr(t, 'href')]);
  if (!alts.some(([, h]) => h === canonical)) fail(file, 'hreflang set does not include itself');
  if (!alts.some(([l]) => l === 'x-default')) fail(file, 'missing hreflang x-default');
  for (const [l, h] of alts) if (!urls.has(h)) fail(file, `hreflang ${l} points to missing page ${h}`);
}

for (const l of LANGS) {
  const prefix = l === 'es' ? '' : `${l}/`;
  if (!urls.has(`${SITE}/${prefix}`)) fail('dist', `missing home for ${l}`);
  if (!await exists(join(DIST, prefix, 'rss.xml'))) fail('dist', `missing RSS for ${l}`);
}
for (const f of ['sitemap-index.xml', 'robots.txt', 'og.png', 'favicon.ico']) if (!await exists(join(DIST, f))) fail('dist', `missing ${f}`);
const sitemap = await readFile(join(DIST, 'sitemap-0.xml'), 'utf8').catch(() => '');
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const u of urls) if (!/404/.test(u) && !inSitemap.has(u)) fail('sitemap', `missing ${u}`);

if (errors.length) { console.error(errors.join('\n')); console.error(`check: ${errors.length} problem(s)`); process.exit(1); }
console.log(`check: ${pages.length} pages OK, ${inSitemap.size} sitemap URLs`);
