// Building blocks shared by several pages.
import { SITE } from '../data/site.mjs';
import { TESTS, PREP, SAMPLES } from '../data/tests.mjs';
import { UI } from '../data/ui.mjs';
import { esc, h, icon, brand, L, accent, fold, dict } from './html.mjs';
import { labBackground } from './labbg.mjs';
import { photo } from './photo.mjs';
import { commonTestPath } from './slugs.mjs';

export const TEST_BY_ID = new Map(TESTS.map((x) => [x.id, x]));
export const testName = (id, lang) => L(TEST_BY_ID.get(id)?.name, lang);
/** Short label for chips: the optional `short` name, else the name without its bracket or "me …" tail. */
export const shortName = (id, lang) => {
  const x = TEST_BY_ID.get(id);
  return L(x?.short, lang) || testName(id, lang).replace(/\s*\(.*\)/, '').replace(/\s+(me|with|mit)\s.*$/, '');
};

/** Breadcrumb trail + BreadcrumbList JSON-LD. `trail` = [[label, path], …] (the last item is the current page). */
export function crumbs(ctx, trail) {
  const t = UI[ctx.lang];
  const all = [[t.home, ''], ...trail];
  const html = h`<nav class="crumbs" aria-label="${esc(t.breadcrumb)}"><ol>${all.map(([label, path], i) =>
    i === all.length - 1
      ? h`<li><span aria-current="page">${esc(label)}</span></li>`
      : h`<li><a href="${esc(ctx.url(path))}">${esc(label)}</a>${icon('chevron-right', { size: 14 })}</li>`,
  )}</ol></nav>`;
  const jsonld = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map(([label, path], i) => ({ '@type': 'ListItem', position: i + 1, name: label, item: ctx.abs(path) })),
  };
  return { html, jsonld };
}

/** Inner-page hero: breadcrumbs, eyebrow, H1 (with *accent*), lead and optional actions / aside. */
/** `photo` = a photo slot (or [slot, fallback]) shown beside the title on wide screens. */
export function pageHero(ctx, { trail, eyebrow, title, lead, actions = '', aside = '', cls = '', photo: slot = '' }) {
  const [name, fallback] = Array.isArray(slot) ? slot : [slot];
  const pic = name && photo(ctx, name, { fallback, eager: true, sizes: '(min-width: 960px) 34vw, 100vw' });
  const c = crumbs(ctx, trail);
  return {
    jsonld: c.jsonld,
    html: h`<section class="page-hero${pic ? ' has-photo' : ''} ${cls}">
      ${labBackground('page')}
      <div class="wrap page-hero-in">
        <div class="page-hero-text">
          ${c.html}
          ${eyebrow && h`<p class="eyebrow">${esc(eyebrow)}</p>`}
          <h1>${accent(title)}</h1>
          ${lead && h`<p class="lead">${esc(lead)}</p>`}
          ${actions && h`<div class="actions">${actions}</div>`}
        </div>
        ${aside && h`<div class="page-hero-aside">${aside}</div>`}
        ${pic && h`<div class="page-hero-photo">${pic}</div>`}
      </div>
    </section>`,
  };
}

export function sectionHead({ eyebrow, title, text = '', id = '', center = false, light = false }) {
  return h`<div class="section-head${center ? ' center' : ''}${light ? ' light' : ''}">
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h2${id && ` id="${id}"`}>${accent(title)}</h2>
    ${text && h`<p class="section-text">${esc(text)}</p>`}
  </div>`;
}

/** One service: an icon, or its picture when `pic` (HTML) is given. */
export function serviceCard(ctx, s, { pic = '' } = {}) {
  const t = UI[ctx.lang];
  const name = L(s.name, ctx.lang);
  return h`<li class="svc reveal"><a class="svc-link" href="${esc(ctx.url(`sherbim/${s.slug}`))}">
      ${pic || h`<span class="tile tile-${s.tone}">${icon(s.icon, { size: 26 })}</span>`}
      <div class="svc-body"><h3>${esc(name)}</h3><p>${esc(L(s.short, ctx.lang))}</p></div>
      <span class="svc-more"><span>${esc(t.more)}<span class="sr-only">: ${esc(name)}</span></span>${icon('arrow-right', { size: 18 })}</span>
    </a></li>`;
}

/** The "Add to my list" toggle (hidden without JS). */
export function addButton(ctx, id) {
  const t = UI[ctx.lang];
  const name = testName(id, ctx.lang);
  return h`<button class="add-btn add-solid js-only" type="button" data-add="${id}" aria-pressed="false" aria-label="${esc(`${t.list_add}: ${name}`)}">
    <span class="add-off">${icon('plus', { size: 16 })}<span class="add-long">${esc(t.list_add)}</span><span class="add-short">${esc(t.list_short)}</span></span><span class="add-on">${icon('check', { size: 16 })}<span class="add-long">${esc(t.list_added)}</span><span class="add-short">${esc(t.list_short)}</span></span>
  </button>`;
}

export function prepChip(ctx, key) {
  return h`<a class="chip chip-prep" href="${esc(ctx.url('pergatitja'))}#prep-${key}">${icon(key === 'none' ? 'circle-check' : key === 'fasting' || key === 'ogtt' ? 'utensils-crossed' : 'clock', { size: 14 })}${esc(L(PREP[key].short, ctx.lang))}</a>`;
}

export function testRow(ctx, x) {
  const name = L(x.name, ctx.lang);
  const search = fold([x.name.sq, x.name.en, x.name.de, x.aka].filter(Boolean).join(" "));
  return h`<li class="test" data-test="${x.id}" data-cat="${x.cat}" data-search="${esc(search)}">
    <div class="test-main">
      <h3 class="test-name">${commonTestPath(x.id) ? h`<a href="${esc(ctx.url(commonTestPath(x.id)))}">${esc(name)}</a>` : esc(name)}</h3>
    </div>
    <div class="test-meta">
      <span class="chip">${icon(x.sample === 'blood' ? 'droplet' : x.sample === 'swab' ? 'syringe' : 'test-tubes', { size: 14 })}${esc(L(SAMPLES[x.sample], ctx.lang))}</span>
      ${prepChip(ctx, x.prep)}
    </div>
    ${addButton(ctx, x.id)}
  </li>`;
}

/** The WhatsApp text that asks about a check-up panel. */
export function panelMessage(ctx, p) {
  const lang = ctx.lang;
  const name = L(p.name, lang);
  const tests = p.tests.map((id) => testName(id, lang)).join(', ');
  return {
    sq: `Përshëndetje Human+! Dëshiroj informacion për paketën "${name}" (${tests}).`,
    en: `Hello Human+! I would like information about the "${name}" check-up (${tests}).`,
    de: `Hallo Human+! Ich hätte gerne Informationen zum Check-up „${name}“ (${tests}).`,
  }[lang];
}

export function panelCard(ctx, p, { full = false } = {}) {
  const lang = ctx.lang;
  const T = {
    sq: { tests: 'analiza', add: 'Shto në listë', ask: 'Pyet për çmimin', added: 'Paketa është në listë', on: 'Në listë' },
    en: { tests: 'tests', add: 'Add to list', ask: 'Ask the price', added: 'The check-up is on your list', on: 'On your list' },
    de: { tests: 'Analysen', add: 'Zur Liste', ask: 'Preis anfragen', added: 'Check-up ist auf Ihrer Liste', on: 'Auf der Liste' },
  }[lang];
  const name = L(p.name, lang);
  const msg = panelMessage(ctx, p);
  // The full card names its first tests and opens to all of them, so a page of twenty check-ups stays easy to scan.
  const first = p.tests.slice(0, 3).map((id) => shortName(id, lang)).join(', ');
  const rest = p.tests.length - 3;
  return h`<article class="panel${full ? ' panel-full' : ''} reveal" id="paketa-${p.id}">
    <div class="panel-head">
      <span class="tile tile-brand">${icon(p.icon, { size: 24 })}</span>
      ${full
        ? h`<div class="panel-title"><h3>${esc(name)}</h3><p class="panel-for">${esc(L(p.for, lang))}</p></div>`
        : h`<span class="panel-count">${p.tests.length} ${esc(T.tests)}</span>`}
    </div>
    ${!full && h`<h3>${esc(name)}</h3>
    <p class="panel-for">${esc(L(p.for, lang))}</p>`}
    <p class="panel-text">${esc(L(p.text, lang))}</p>
    ${full
      ? h`<details class="panel-open"><summary><span class="panel-sum"><strong>${p.tests.length} ${esc(T.tests)}</strong><span class="panel-first">${esc(first)}${rest > 0 && ` +${rest}`}</span></span>${icon('chevron-down', { size: 20 })}</summary><ul class="panel-tests">${p.tests.map((id) => h`<li>${icon('check', { size: 16 })}${commonTestPath(id) ? h`<a href="${esc(ctx.url(commonTestPath(id)))}">${esc(testName(id, lang))}</a>` : esc(testName(id, lang))}</li>`)}</ul></details>`
      : h`<p class="panel-list">${esc(p.tests.map((id) => testName(id, lang)).join(' · '))}</p>`}
    <div class="panel-actions">
      <button class="btn btn-soft btn-sm js-only" type="button" data-add-panel="${p.tests.join(',')}" data-done="${esc(T.added)}" data-on="${esc(T.on)}">${icon('plus', { size: 16, cls: 'add-off' })}${icon('check', { size: 16, cls: 'add-on' })}<span>${esc(T.add)}</span><span class="sr-only">: ${esc(name)}</span></button>
      <a class="btn btn-ghost btn-sm" href="${esc(ctx.wa(msg))}" target="_blank" rel="noopener">${brand('whatsapp', { size: 16 })}${esc(T.ask)}<span class="sr-only">: ${esc(name)}</span></a>
    </div>
  </article>`;
}

/** Hero-style search box that submits to /analizat/?q=… (works without JS; JS filters in place). */
export function testSearch(ctx, { id = 'q', big = false, autofocus = false, value = '', landmark = true } = {}) {
  const T = {
    sq: { label: 'Kërko një analizë', ph: 'p.sh. vitamina D, TSH', go: 'Kërko' },
    en: { label: 'Search for a test', ph: 'e.g. vitamin D, TSH', go: 'Search' },
    de: { label: 'Analyse suchen', ph: 'z. B. Vitamin D, TSH', go: 'Suchen' },
  }[ctx.lang];
  return h`<form class="search${big ? ' search-big' : ''}"${landmark && ' role="search"'} action="${esc(ctx.url('analizat'))}" method="get" data-search-form>
    <label class="sr-only" for="${id}">${esc(T.label)}</label>
    ${icon('search', { size: 20, cls: 'search-icon' })}
    <input id="${id}" name="q" type="search" placeholder="${esc(T.ph)}" autocomplete="off" enterkeyhint="search" value="${esc(value)}"${autofocus && ' autofocus'} />
    <button class="btn btn-primary" type="submit">${esc(T.go)}</button>
  </form>`;
}

export function ctaBand(ctx, { title, text }) {
  const t = UI[ctx.lang];
  return h`<section class="cta-band">
    <div class="wrap"><div class="cta-in reveal">
      <div>
        <h2>${accent(title)}</h2>
        <p>${esc(text)}</p>
      </div>
      <div class="actions">
        <a class="btn btn-light" href="${esc(ctx.url('rezervo'))}">${icon('calendar-check', { size: 18 })}${esc(t.book)}</a>
        <a class="btn btn-wa" href="${esc(ctx.wa())}" target="_blank" rel="noopener">${brand('whatsapp', { size: 18 })}${esc(t.whatsapp)}</a>
        <a class="btn btn-outline-dark" href="tel:${SITE.phones[0].tel}">${icon('phone', { size: 18 })}${esc(SITE.phones[0].display)}</a>
      </div>
    </div></div>
  </section>`;
}

/** Questions that open; `link` on an item ([path, UI key]) adds "read more" under its answer. */
export function faqList(items, ctx) {
  const { lang } = ctx;
  return h`<div class="faq">${items.map(
    (f) => h`<details class="faq-item reveal" id="faq-${f.id}"><summary><span>${esc(L(f.q, lang))}</span>${icon('chevron-down', { size: 20 })}</summary><div class="faq-a"><p>${esc(L(f.a, lang))}</p>${f.link && h`<p><a class="link" href="${esc(ctx.url(f.link[0]))}">${esc(UI[lang][f.link[1]])}${icon('arrow-right', { size: 16 })}</a></p>`}</div></details>`,
  )}</div>`;
}

const G = dict('gallery', {
  sq: {
    lab: 'Laboratori',
    lab_d: 'Hematologji, biokimi, hormone, imunologji dhe mikrobiologji.',
    sample: 'Marrja e mostrave',
    sample_d: 'Gjaku dhe mostrat e tjera merren nga stafi ynë.',
    ped: 'Pediatria',
    ped_d: 'Pediatri dhe laborator në të njëjtin vend.',
    spec: 'Specialistët',
    spec_d: 'Gjinekologji dhe endokrinologji — drejtime të tjera do të shtohen.',
    rec: 'Recepsioni',
    rec_d: 'Ju orienton dhe e konfirmon terminin.',
  },
  en: {
    lab: 'Laboratory',
    lab_d: 'Haematology, biochemistry, hormones, immunology and microbiology.',
    sample: 'Sample collection',
    sample_d: 'Blood and other samples are taken by our staff.',
    ped: 'Paediatrics',
    ped_d: 'Paediatrics and laboratory in one place.',
    spec: 'Specialists',
    spec_d: 'Gynaecology and endocrinology — more specialties are coming.',
    rec: 'Reception',
    rec_d: 'Guides you and confirms your appointment.',
  },
  de: {
    lab: 'Labor',
    lab_d: 'Hämatologie, Biochemie, Hormone, Immunologie und Mikrobiologie.',
    sample: 'Probenentnahme',
    sample_d: 'Blut und andere Proben werden von unserem Personal entnommen.',
    ped: 'Kinderheilkunde',
    ped_d: 'Kinderheilkunde und Labor an einem Ort.',
    spec: 'Fachärzte',
    spec_d: 'Gynäkologie und Endokrinologie — weitere Fachrichtungen folgen.',
    rec: 'Rezeption',
    rec_d: 'Hilft Ihnen weiter und bestätigt Ihren Termin.',
  },
});

/** "Inside the centre": the lab, sample room, paediatrics, specialists and reception — photos or scenes. */
const MAP = dict('minimap', {
  sq: {
    show: 'Shfaq hartën',
    consent: 'Harta ngarkohet nga Google Maps vetëm kur e hapni. Google mund të vendosë cookies. Zgjedhja ruhet në këtë pajisje për 6 muaj.',
    off: 'Hiq hartën',
    open: 'Hap në Google Maps',
    frame: 'Harta: {name}, {addr}',
  },
  en: {
    show: 'Show the map',
    consent: 'The map loads from Google Maps only when you open it. Google may set cookies. Your choice is kept on this device for 6 months.',
    off: 'Remove the map',
    open: 'Open in Google Maps',
    frame: 'Map: {name}, {addr}',
  },
  de: {
    show: 'Karte anzeigen',
    consent: 'Die Karte wird erst von Google Maps geladen, wenn Sie sie öffnen. Google kann dabei Cookies setzen. Ihre Wahl wird 6 Monate auf diesem Gerät gespeichert.',
    off: 'Karte entfernen',
    open: 'In Google Maps öffnen',
    frame: 'Karte: {name}, {addr}',
  },
});

/**
 * Mini map. An illustrated preview with the address; Google Maps (SITE.mapsEmbed) loads only when the visitor
 * clicks "Show the map" (site.js remembers that choice on this device). Directions and "open" links always work.
 */
export function miniMap(ctx, { id = '', cls = '' } = {}) {
  const { lang } = ctx;
  const t = MAP[lang];
  const u = UI[lang];
  const addr = `${SITE.address.street}, ${lang === 'sq' ? SITE.address.city : SITE.address.cityEn}`;
  const title = t.frame.replace('{name}', SITE.fullName).replace('{addr}', addr);
  return h`<figure class="minimap ${cls}"${id && ` id="${id}"`} data-map="${esc(SITE.mapsEmbed)}" data-map-title="${esc(title)}">
    <div class="minimap-frame" data-map-frame>
      <img class="minimap-preview" src="${ctx.base}assets/map-preview.svg?v=${ctx.version}" width="960" height="400" alt="" loading="lazy" decoding="async">
      <p class="minimap-pin"><strong>${esc(SITE.fullName)}</strong><span>${esc(addr)}</span></p>
      <div class="minimap-consent js-only">
        <button class="btn btn-primary" type="button" data-map-load>${icon('map', { size: 18 })}${esc(t.show)}</button>
        <p>${esc(t.consent)} <a href="${esc(ctx.url('privatesia'))}#harta">${esc(u.nav_privacy)}</a></p>
      </div>
    </div>
    <figcaption class="minimap-bar">
      <span class="minimap-addr">${icon('map-pin', { size: 18 })}${esc(addr)}</span>
      <span class="minimap-links">
        <a href="${esc(SITE.mapsDirections)}" target="_blank" rel="noopener">${icon('route', { size: 16 })}${esc(u.directions)}</a>
        <a href="${esc(SITE.mapsUrl)}" target="_blank" rel="noopener">${icon('external-link', { size: 16 })}${esc(t.open)}</a>
        <button class="minimap-off" type="button" data-map-off hidden>${icon('x', { size: 16 })}${esc(t.off)}</button>
      </span>
    </figcaption>
  </figure>`;
}

export function centreGallery(ctx) {
  const g = G[ctx.lang];
  return h`<ul class="gallery">${[
    ['lab', 'microscope', g.lab, g.lab_d, 'analizat'],
    ['sampling', 'syringe', g.sample, g.sample_d, 'pergatitja'],
    ['pediatrics', 'baby', g.ped, g.ped_d, 'sherbim/pediatri'],
    ['consult', 'stethoscope', g.spec, g.spec_d, 'sherbimet'],
    ['reception', 'calendar-check', g.rec, g.rec_d, 'rezervo'],
  ].map(
    ([slot, ic, title, d, path], i) => h`<li class="gallery-item reveal${i === 0 ? ' gallery-lead' : ''}"><a href="${esc(ctx.url(path))}">
      ${photo(ctx, slot, { decorative: true, sizes: i === 0 ? '(min-width: 960px) 40vw, 100vw' : '(min-width: 960px) 28vw, (min-width: 560px) 50vw, 100vw' })}
      <span class="gallery-cap"><span class="tile tile-brand">${icon(ic, { size: 20 })}</span><span class="gallery-text"><strong>${esc(title)}</strong><small>${esc(d)}</small></span>${icon('arrow-up-right', { size: 18, cls: 'gallery-arrow' })}</span>
    </a></li>`,
  )}</ul>`;
}
