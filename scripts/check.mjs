// Checks the built site in dist/ (run after the build): internal links and #anchors, one <h1>, title, description,
// canonical, hreflang pairs, html lang, unique ids, valid JSON-LD, image alt and size, sitemap entries and leftover
// placeholder text, and Serbian words in page addresses or on screen.
// No dependencies: `node scripts/check.mjs` (OUT_DIR and BASE_PATH as for the build). Exits with 1 when something is wrong.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS } from '../src/data/site.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.resolve(ROOT, process.env.OUT_DIR || 'dist');
const rawBase = (process.env.BASE_PATH ?? '/').trim();
const BASE = !rawBase || rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(p);
  }
})(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const errors = [];
const err = (file, msg) => errors.push(`${path.relative(DIST, file)}: ${msg}`);
const ids = new Map(); // file → Set(ids)
const src = new Map();
for (const f of html) {
  const s = fs.readFileSync(f, 'utf8');
  src.set(f, s);
  ids.set(f, new Set([...s.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

/** Resolve an internal URL (with the base path) to a file in dist/. */
function target(url) {
  let p = url.split('#')[0].split('?')[0];
  if (!p.startsWith(BASE)) return null;
  p = decodeURIComponent(p.slice(BASE.length));
  const file = path.join(DIST, p);
  if (p === '' || p.endsWith('/')) return path.join(file, 'index.html');
  return file;
}

// Redirect pages (old addresses): only check that they lead to a page that exists.
const isRedirect = (f) => /<meta http-equiv="refresh"/.test(src.get(f));
for (const f of html.filter(isRedirect)) {
  const to = (src.get(f).match(/http-equiv="refresh" content="0; url=([^"]+)"/) || [])[1];
  if (!to || !fs.existsSync(target(to))) err(f, `redirect to a missing page (${to})`);
  else if (to.includes('#') && !fs.readFileSync(target(to), 'utf8').includes(` id="${to.split('#')[1]}"`)) err(f, `redirect to a missing section (${to})`);
}

// Serbian (or wrong) words that came with the catalogue export. Allowed only as hidden search words and in the former
// addresses that redirect ("strisho", not "bris"; "hormone", not "hormone seksuale").
const WRONG_WORDS = /(?<![\p{L}\d])(bris(?:a|u|evi)?|ritam|mleka|mleko|krvi|polni|aktivni|amonijak|kateholamini|alkohol|hormon[a-z]* seksual[a-z]*|[a-z]+urija)(?![\p{L}\d])/iu;

for (const f of html.filter((x) => !isRedirect(x))) {
  const s = src.get(f);
  const rel = path.relative(DIST, f);
  const inAddress = rel.replace(/[-_/\\]/g, ' ').match(WRONG_WORDS);
  if (inAddress) err(f, `address contains "${inAddress[0]}"`);
  const is404 = /(^|\/)404\.html$/.test(rel);
  const lang = (s.match(/<html lang="([^"]+)"/) || [])[1];
  const expectLang = LANGS.find((l) => l !== 'sq' && rel.startsWith(`${l}/`)) ?? 'sq';
  if (lang !== expectLang) err(f, `html lang="${lang}", expected "${expectLang}"`);
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(f, `${h1} <h1> elements`);
  const title = (s.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  if (title.length < 10 || title.length > 110) err(f, `title length ${title.length}: "${title}"`);
  const desc = (s.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (desc.length < 50 || desc.length > 320) err(f, `description length ${desc.length}`);
  if (!/<link rel="canonical" href="https?:\/\/[^"]+"/.test(s)) err(f, 'missing canonical');
  if (!is404) for (const hl of [...LANGS, 'x-default']) if (!s.includes(`hreflang="${hl}"`)) err(f, `missing hreflang ${hl}`);
  if (!/<meta property="og:image" content="https?:\/\/[^"]+"/.test(s)) err(f, 'missing og:image');
  // duplicate ids
  const seen = new Set();
  for (const m of s.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(m[1])) err(f, `duplicate id "${m[1]}"`);
    seen.add(m[1]);
  }
  // JSON-LD
  for (const m of s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(f, `invalid JSON-LD: ${e.message}`); }
  }
  // leftovers
  if (!rel.startsWith('de/')) {
    const wrong = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').match(WRONG_WORDS);
    if (wrong) err(f, `visible text contains "${wrong[0]}"`);
  }
  for (const bad of ['lorem', 'ipsum', 'TODO', 'undefined', 'NaN', '[object', '{n}', '{name}', '{t}']) {
    const visible = s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
    if (visible.includes(bad)) err(f, `visible text contains "${bad}"`);
  }
  // images: every <img> has an alt (empty only when the picture is decorative) and its width / height
  for (const m of s.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(m[0])) err(f, `image without alt: ${m[0].slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(m[0]) || !/\sheight="\d+"/.test(m[0])) err(f, `image without width/height: ${m[0].slice(0, 80)}`);
  }
  // links and assets
  for (const m of s.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|viber:|data:|#$)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (!ids.get(f).has(url.slice(1))) err(f, `missing anchor ${url}`);
      continue;
    }
    const file = target(url);
    if (!file) { err(f, `link outside base: ${url}`); continue; }
    if (!fs.existsSync(file)) { err(f, `broken link ${url}`); continue; }
    const hash = url.split('#')[1];
    if (hash && file.endsWith('.html') && !ids.get(file)?.has(hash)) err(f, `missing anchor ${url}`);
  }
}

// sitemap
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of locs) if (!fs.existsSync(target(p))) errors.push(`sitemap.xml: ${p} has no file`);
// Fictional sample staff profiles (src/data/team-samples.mjs): preview only, never indexed, never announced.
const samples = html.filter((f) => !isRedirect(f) && /class="sample-tag"/.test(fs.readFileSync(f, 'utf8')));
const samplePages = samples.filter((f) => /[\\/]stafi[\\/][^\\/]+[\\/]index\.html$/.test(f));
if (samples.length && fs.existsSync(path.join(DIST, '.htaccess'))) errors.push(`${samples.length} page(s) with fictional sample profiles in a production build`);
const llms = fs.readFileSync(path.join(DIST, 'llms.txt'), 'utf8');
for (const f of samplePages) {
  const s = fs.readFileSync(f, 'utf8');
  if (!/<meta name="robots" content="noindex/.test(s)) err(f, 'a sample profile must be noindex');
  if (/"@type":\s*"Person"/.test(s)) err(f, 'a sample profile must not carry Person data');
  const at = f.slice(f.lastIndexOf('stafi')).replace(/\\/g, '/').replace('index.html', '');
  if (locs.some((p) => p.endsWith(`/${at}`)) || llms.includes(`/${at}`)) err(f, 'a sample profile is in sitemap.xml or llms.txt');
}
const pages = html.filter((f) => !/404\.html$/.test(f) && !isRedirect(f)).length - samplePages.length;
if (locs.length !== pages) errors.push(`sitemap.xml: ${locs.length} URLs for ${pages} pages`);

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${html.length} HTML files (${html.filter(isRedirect).length} redirects), ${locs.length} sitemap URLs${samplePages.length ? `, ${samplePages.length} sample profiles` : ''} — links, anchors, images, titles, descriptions, hreflang, ids and JSON-LD OK`);
