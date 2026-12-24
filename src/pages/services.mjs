import { SITE } from '../data/site.mjs';
import { SERVICES, LAB, SPECIALISTS } from '../data/services.mjs';
import { UI } from '../data/ui.mjs';
import { esc, h, icon, brand, dict, L } from '../lib/html.mjs';
import { SERVICE_PHOTOS } from '../data/photos.mjs';
import { photo } from '../lib/photo.mjs';
import { PANELS } from '../data/tests.mjs';
import { pageHero, sectionHead, serviceCard, testRow, ctaBand, TEST_BY_ID } from '../lib/parts.mjs';
import { serviceStaff } from './team.mjs';

const T = dict('services', {
  sq: {
    title: 'Shërbimet — laborator, pediatri, gjinekologji dhe endokrinologji',
    description: 'Laboratori i Human+ në Prishtinë — hematologji, biokimi, hormone, imunologji dhe mikrobiologji (parazitologji dhe mikologji) — dhe shërbimet specialistike: pediatri, gjinekologji dhe endokrinologji.',
    eyebrow: 'Shërbimet',
    h1: 'Laboratori dhe shërbimet *specialistike*.',
    lead: 'Mjekët specialistë dhe laboratori punojnë në të njëjtën ndërtesë — analizat që kërkon mjeku i bëni aty për aty, dhe rezultatet i shqyrtoni me të njëjtin ekip.',
    lab_group: 'Laboratori',
    lab_text: 'Pesë module, një laborator — mostra merret këtu në qendër.',
    doc_group: 'Shërbimet specialistike',
    doc_text: 'Mjekët specialistë punojnë në të njëjtën ndërtesë me laboratorin.',
    soon: 'Drejtime të tjera do të shtohen',
    soon_text: 'Human+ po zgjerohet me drejtime të reja specialistike. Na pyesni për mjekun që ju nevojitet.',
    soon_cta: 'Na pyesni',
    tests_cat: 'Shiko në katalog',
    cta_title: 'Nuk e dini cilin *specialist* ju duhet?',
    cta_text: 'Na telefononi ose na shkruani — ju drejtojmë te mjeku ose analiza e duhur.',
    // detail
    what: 'Çfarë ofrojmë',
    tests: 'Analizat që kërkohen shpesh',
    tests_text: 'Shtojini në listë dhe na e dërgoni — ju tregojmë çmimin dhe përgatitjen.',
    tests_all: 'Të gjitha analizat',
    others: 'Shërbime të tjera',
    way_eyebrow: 'Vizita',
    way_title: 'Si shkon *vizita*',
    lab_1: 'Zgjidhni analizat', lab_1_d: 'Shtojini në “Lista ime” dhe na e dërgoni. Recepsioni ju tregon çmimin.',
    lab_2: 'Përgatituni', lab_2_d: 'Plani juaj tregon hap pas hapi çfarë të bëni para se të vini.', lab_2_a: 'Hap planin',
    lab_3: 'Jepni mostrën', lab_3_d: 'Mostra merret këtu në qendër. Stafi ju tregon kur dhe si t’i merrni rezultatet.',
    lab_4: 'Lexoni rezultatin', lab_4_d: 'Udhëzuesi ynë shpjegon çfarë do të thotë çdo kolonë e fletës.', lab_4_a: 'Si lexohet',
    doc_1: 'Rezervoni', doc_1_d: 'Me telefon, WhatsApp ose këtu në faqe. Recepsioni e konfirmon orën.', doc_1_a: 'Rezervo termin',
    doc_2: 'Takoni mjekun', doc_2_d: 'Sillni udhëzimin nëse e keni, listën e barnave dhe analizat e mëparshme.',
    doc_3: 'Analizat aty për aty', doc_3_d: 'Nëse mjeku kërkon analiza, laboratori është në të njëjtën ndërtesë.', doc_3_a: 'Shiko analizat',
    doc_4: 'Shqyrtoni rezultatet', doc_4_d: 'Rezultatet i shqyrtoni me të njëjtin ekip.',
    panels: 'Paketa që i përfshijnë këto analiza',
    panel_n: '{n} analiza',
    book_this: 'Rezervo termin',
    ask: 'Pyet në WhatsApp',
    aside_title: 'Rezervoni ose pyetni',
    aside_text: 'Recepsioni ju kthen përgjigje dhe e konfirmon orën.',
    detail_desc_suffix: 'në Human+ Qendra Diagnostike, Prishtinë.',
    wa_msg: 'Përshëndetje Human+! Kam një pyetje për shërbimin:',
  },
  en: {
    title: 'Services — laboratory, paediatrics, gynaecology and endocrinology',
    description: 'The Human+ laboratory in Prishtina — haematology, biochemistry, hormones, immunology and microbiology (parasitology and mycology) — and the specialist services: paediatrics, gynaecology and endocrinology.',
    eyebrow: 'Services',
    h1: 'Laboratory and *specialist* services.',
    lead: 'Specialists and the laboratory work in the same building — the tests your doctor asks for are done on the spot, and you go through the results with the same team.',
    lab_group: 'Laboratory',
    lab_text: 'Five modules, one laboratory — samples are taken here at the centre.',
    doc_group: 'Specialist services',
    doc_text: 'The specialists work in the same building as the laboratory.',
    soon: 'More specialties coming',
    soon_text: 'Human+ is adding further specialties. Ask us about the doctor you need.',
    soon_cta: 'Ask us',
    tests_cat: 'See them in the catalogue',
    cta_title: 'Not sure which *specialist* you need?',
    cta_text: 'Call or message us — we will point you to the right doctor or test.',
    what: 'What we offer',
    tests: 'Frequently requested tests',
    tests_text: 'Add them to your list and send it to us — we will tell you the price and how to prepare.',
    tests_all: 'All lab tests',
    others: 'Other services',
    way_eyebrow: 'The visit',
    way_title: 'How the *visit* goes',
    lab_1: 'Choose the tests', lab_1_d: 'Add them to “My list” and send it to us. Reception tells you the price.',
    lab_2: 'Prepare', lab_2_d: 'Your plan shows step by step what to do before you come.', lab_2_a: 'Open the plan',
    lab_3: 'Give the sample', lab_3_d: 'The sample is taken here at the centre. The staff tell you when and how to collect your results.',
    lab_4: 'Read the result', lab_4_d: 'Our guide explains what each column of the report means.', lab_4_a: 'How to read it',
    doc_1: 'Book', doc_1_d: 'By phone, on WhatsApp or here on the site. Reception confirms the time.', doc_1_a: 'Book an appointment',
    doc_2: 'See the doctor', doc_2_d: 'Bring your referral if you have one, the list of your medicines and any earlier results.',
    doc_3: 'Tests on the spot', doc_3_d: 'If the doctor asks for tests, the laboratory is in the same building.', doc_3_a: 'See the tests',
    doc_4: 'Go through the results', doc_4_d: 'You go through the results with the same team.',
    panels: 'Check-ups that include these tests',
    panel_n: '{n} tests',
    book_this: 'Book an appointment',
    ask: 'Ask on WhatsApp',
    aside_title: 'Book or ask',
    aside_text: 'Reception replies and confirms the time.',
    detail_desc_suffix: 'at Human+ Diagnostic Centre, Prishtina.',
    wa_msg: 'Hello Human+! I have a question about:',
  },
  de: {
    title: 'Leistungen — Labor, Kinderheilkunde, Gynäkologie und Endokrinologie',
    description: 'Das Labor von Human+ in Prishtina — Hämatologie, Biochemie, Hormone, Immunologie und Mikrobiologie (Parasitologie und Mykologie) — und die fachärztlichen Leistungen: Kinderheilkunde, Gynäkologie und Endokrinologie.',
    eyebrow: 'Leistungen',
    h1: 'Labor und *fachärztliche* Leistungen.',
    lead: 'Fachärzte und Labor arbeiten im selben Gebäude — die Analysen, die Ihre Ärztin oder Ihr Arzt anordnet, werden direkt vor Ort durchgeführt, und die Ergebnisse besprechen Sie mit demselben Team.',
    lab_group: 'Labor',
    lab_text: 'Fünf Bereiche, ein Labor — die Proben werden hier im Zentrum entnommen.',
    doc_group: 'Fachärztliche Leistungen',
    doc_text: 'Die Fachärzte arbeiten im selben Gebäude wie das Labor.',
    soon: 'Weitere Fachrichtungen folgen',
    soon_text: 'Human+ erweitert sein Angebot um weitere Fachrichtungen. Fragen Sie uns nach der Fachrichtung, die Sie brauchen.',
    soon_cta: 'Fragen Sie uns',
    tests_cat: 'Im Katalog ansehen',
    cta_title: 'Unsicher, welchen *Facharzt* Sie brauchen?',
    cta_text: 'Rufen Sie an oder schreiben Sie uns — wir helfen Ihnen, den richtigen Arzt oder die passende Analyse zu finden.',
    what: 'Unser Angebot',
    tests: 'Häufig angeforderte Analysen',
    tests_text: 'Fügen Sie sie Ihrer Liste hinzu und senden Sie uns die Liste — wir nennen Ihnen den Preis und sagen Ihnen, wie Sie sich vorbereiten.',
    tests_all: 'Alle Laboranalysen',
    others: 'Weitere Leistungen',
    way_eyebrow: 'Der Besuch',
    way_title: 'So läuft Ihr *Besuch* ab',
    lab_1: 'Analysen wählen', lab_1_d: 'Fügen Sie sie zu „Meine Liste“ hinzu und senden Sie uns die Liste. Die Rezeption nennt Ihnen den Preis.',
    lab_2: 'Vorbereiten', lab_2_d: 'Ihr Plan zeigt Schritt für Schritt, was vor dem Besuch zu tun ist.', lab_2_a: 'Plan öffnen',
    lab_3: 'Probe abgeben', lab_3_d: 'Die Probe wird hier im Zentrum entnommen. Unser Personal sagt Ihnen, wann und wie Sie Ihre Ergebnisse erhalten.',
    lab_4: 'Befund lesen', lab_4_d: 'Unser Leitfaden erklärt, was jede Spalte des Befunds bedeutet.', lab_4_a: 'So lesen Sie ihn',
    doc_1: 'Termin buchen', doc_1_d: 'Telefonisch, per WhatsApp oder hier auf der Website. Die Rezeption bestätigt die Uhrzeit.', doc_1_a: 'Termin buchen',
    doc_2: 'In die Sprechstunde kommen', doc_2_d: 'Bringen Sie, falls vorhanden, die Überweisung, die Liste Ihrer Medikamente und frühere Befunde mit.',
    doc_3: 'Analysen vor Ort', doc_3_d: 'Falls Analysen nötig sind: Das Labor befindet sich im selben Gebäude.', doc_3_a: 'Analysen ansehen',
    doc_4: 'Ergebnisse besprechen', doc_4_d: 'Die Ergebnisse besprechen Sie mit demselben Team.',
    panels: 'Check-ups mit diesen Analysen',
    panel_n: '{n} Analysen',
    book_this: 'Termin buchen',
    ask: 'Auf WhatsApp fragen',
    aside_title: 'Buchen oder fragen',
    aside_text: 'Die Rezeption antwortet Ihnen und bestätigt die Uhrzeit.',
    detail_desc_suffix: 'im Human+ Diagnostikzentrum, Prishtina.',
    wa_msg: 'Hallo Human+! Ich habe eine Frage zur Leistung:',
  },
});

const isLab = (s) => s.group === 'lab';

/** The visit in four steps: choose → prepare → sample → result for the laboratory, book → doctor → tests → results else. */
function visitSteps(ctx, s) {
  const t = T[ctx.lang];
  const k = isLab(s) ? 'lab' : 'doc';
  const go = isLab(s)
    ? { 2: `${ctx.url('pergatitja')}#plani`, 4: ctx.url('rezultatet') }
    : { 1: `${ctx.url('rezervo')}?sherbimi=${s.slug}`, 3: s.tests?.length ? '#h-tests' : ctx.url('analizat') };
  const pic = isLab(s) ? ['list-checks', 'sunrise', 'test-tubes', 'clipboard-list'] : ['calendar-check', 'stethoscope', 'test-tubes', 'clipboard-list'];
  return h`<section class="section section-tight" aria-labelledby="h-way">
    <div class="wrap">
      ${sectionHead({ eyebrow: t.way_eyebrow, title: t.way_title, id: 'h-way' })}
      <ol class="way">${pic.map((ic, i) => h`<li class="reveal">
        <span class="way-pic">${icon(ic, { size: 24 })}</span>
        <div><h3>${esc(t[`${k}_${i + 1}`])}</h3><p>${esc(t[`${k}_${i + 1}_d`])}</p>
        ${go[i + 1] && h`<a class="link" href="${esc(go[i + 1])}">${esc(t[`${k}_${i + 1}_a`])}${icon('arrow-right', { size: 16 })}</a>`}</div>
      </li>`)}</ol>
    </div>
  </section>`;
}

/** The check-ups that share at least two tests with a service, the closest first (or the ones the service names). */
const relatedPanels = (s) => s.panels
  ? s.panels.map((id) => PANELS.find((p) => p.id === id))
  : PANELS.map((p) => [p, p.tests.filter((id) => s.tests.includes(id)).length])
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] / b[0].tests.length - a[1] / a[0].tests.length)
    .slice(0, 3)
    .map(([p]) => p);

/** The card that closes the specialist group: more specialties are coming (the clinic's own words). */
/** "More specialties are coming" — the clinic's own words; a line under the specialists, not a service of its own. */
function soonLine(ctx) {
  const t = T[ctx.lang];
  return h`<p class="svc-soon reveal">${icon('sparkles', { size: 22 })}<span><strong>${esc(t.soon)}.</strong> ${esc(t.soon_text)}</span><a class="link" href="${esc(ctx.url('kontakt'))}">${esc(t.soon_cta)}${icon('arrow-right', { size: 18 })}</a></p>`;
}

/**
 * The two groups — Laboratori (its modules, in one panel) and the specialist services (with their photo or scene) —
 * as on /sherbimet/ and the home page. `extra` = HTML after them.
 */
export function serviceGroups(ctx, { extra = '', heading = 'h2' } = {}) {
  const t = T[ctx.lang];
  const group = (id, title, text, cards, after = '') => h`<div class="svc-group" id="${id}">
    <div class="svc-group-head"><${heading} class="group-title">${esc(title)}</${heading}><p>${esc(text)}</p></div>
    <ul class="svc-list svc-list-${id}">${cards}</ul>
    ${after}
  </div>`;
  return group('laboratori', t.lab_group, t.lab_text, LAB.map((s) => serviceCard(ctx, s)))
    + group('specialistet', t.doc_group, t.doc_text, SPECIALISTS.map((s) => serviceCard(ctx, s, { pic: photo(ctx, `sherbim-${s.slug}`, { fallback: SERVICE_PHOTOS[s.slug], decorative: true, sizes: '(min-width: 880px) 30vw, 130px' }) })), soonLine(ctx) + extra);
}

export function servicesPage(ctx) {
  const { lang } = ctx;
  const t = T[lang];
  const hero = pageHero(ctx, { trail: [[UI[lang].nav_services, 'sherbimet']], eyebrow: t.eyebrow, title: t.h1, lead: t.lead, photo: 'consult' });
  return {
    id: 'services',
    title: `${t.title} · ${SITE.name}`,
    description: t.description,
    jsonld: [hero.jsonld],
    body: hero.html + h`<section class="section section-tight"><div class="wrap svc-groups">${serviceGroups(ctx)}</div></section>` + ctaBand(ctx, { title: t.cta_title, text: t.cta_text }),
  };
}

export function servicePage(ctx, s) {
  const { lang } = ctx;
  const t = T[lang];
  const u = UI[lang];
  const name = L(s.name, lang);
  const book = `${ctx.url('rezervo')}?sherbimi=${s.slug}`;
  const aside = h`<div class="aside-card sticky">
    <span class="tile tile-${s.tone} tile-lg">${icon(s.icon, { size: 34 })}</span>
    <h2>${esc(t.aside_title)}</h2>
    <p>${esc(t.aside_text)}</p>
    <a class="btn btn-primary btn-block" href="${esc(book)}">${icon('calendar-check', { size: 18 })}${esc(t.book_this)}</a>
    <a class="btn btn-wa btn-block" href="${esc(ctx.wa(`${t.wa_msg} ${name}.`))}" target="_blank" rel="noopener">${brand('whatsapp', { size: 18 })}${esc(t.ask)}</a>
    <a class="btn btn-outline btn-block" href="tel:${SITE.phones[0].tel}">${icon('phone', { size: 18 })}${esc(SITE.phones[0].display)}</a>
  </div>`;
  const hero = pageHero(ctx, {
    trail: [[u.nav_services, 'sherbimet'], [name, `sherbim/${s.slug}`]],
    eyebrow: isLab(s) ? T[lang].lab_group : T[lang].doc_group,
    title: name,
    lead: L(s.intro, lang),
    photo: [`sherbim-${s.slug}`, SERVICE_PHOTOS[s.slug]],
  });
  const items = h`<section class="section section-tight" aria-labelledby="h-what">
    <div class="wrap svc-layout">
      <div>
        ${sectionHead({ eyebrow: name, title: t.what, id: 'h-what' })}
        <ul class="ticks ticks-cards">${L(s.items, lang).map((it) => h`<li class="reveal">${icon('circle-check', { size: 22 })}<span>${esc(it)}</span></li>`)}</ul>
        ${s.note && h`<p class="note">${icon('info', { size: 18 })}<span>${esc(L(s.note, lang))}</span></p>`}
      </div>
      <div class="svc-aside">${aside}</div>
    </div>
  </section>`;
  const panels = s.tests?.length ? relatedPanels(s) : [];
  const tests = s.tests?.length
    ? h`<section class="section section-tint" aria-labelledby="h-tests">
      <div class="wrap">
        <div class="split-head">
          ${sectionHead({ eyebrow: u.nav_tests, title: t.tests, text: t.tests_text, id: 'h-tests' })}
          <a class="btn btn-outline" href="${esc(ctx.url('analizat'))}${s.cat ? `?kategoria=${s.cat}` : ''}">${esc(s.cat ? t.tests_cat : t.tests_all)}${icon('arrow-right', { size: 18 })}</a>
        </div>
        <ul class="tests tests-two">${s.tests.map((id) => testRow(ctx, TEST_BY_ID.get(id)))}</ul>
        ${panels.length > 0 && h`<h3 class="group-title rel-title">${esc(t.panels)}</h3>
        <ul class="rel-panels">${panels.map((p) => h`<li><a href="${esc(ctx.url('paketat'))}#paketa-${p.id}"><span class="tile tile-brand">${icon(p.icon, { size: 22 })}</span><span class="rel-text"><strong>${esc(L(p.name, lang))}</strong><span>${esc(L(p.for, lang))} · ${esc(t.panel_n.replace('{n}', p.tests.length))}</span></span>${icon('chevron-right', { size: 20 })}</a></li>`)}</ul>`}
      </div>
    </section>`
    : '';
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 9);
  const more = h`<section class="section" aria-labelledby="h-others">
    <div class="wrap">
      <h2 class="group-title" id="h-others">${esc(t.others)}</h2>
      <ul class="pill-links">${others.map((x) => h`<li><a href="${esc(ctx.url(`sherbim/${x.slug}`))}"><span class="tile tile-${x.tone} tile-sm">${icon(x.icon, { size: 16 })}</span>${esc(L(x.nameShort ?? x.name, lang))}</a></li>`)}</ul>
    </div>
  </section>`;
  const svcLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name,
    url: ctx.abs(`sherbim/${s.slug}`),
    inLanguage: lang,
    about: { '@type': 'Thing', name },
    provider: { '@id': ctx.clinicId },
  };
  return {
    id: 'service',
    title: `${name} · ${SITE.fullName}`,
    description: `${L(s.short, lang)} ${name} ${t.detail_desc_suffix}`,
    jsonld: [hero.jsonld, svcLd],
    body: hero.html + items + visitSteps(ctx, s) + serviceStaff(ctx, s.slug) + tests + more + ctaBand(ctx, { title: T[lang].cta_title, text: T[lang].cta_text }),
  };
}
