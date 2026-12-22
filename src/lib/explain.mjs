// Explainers: a picture that changes step by step beside its text. On wide screens the picture stays in view while the
// steps scroll past; on phones the steps are cards to swipe under the picture. src/assets/explain.js sets
// data-step on the stage and the CSS does the rest. Without JavaScript every step is readable and the picture shows
// `start`. Used by the sample journey on the home page (below) and by "How to read your results" (pages/results.mjs).
import { SERVICES } from '../data/services.mjs';
import { esc, h, icon, dict, L } from './html.mjs';

const S = dict('explain', {
  sq: { steps: 'Hapat', step: 'Hapi' },
  en: { steps: 'Steps', step: 'Step' },
  de: { steps: 'Schritte', step: 'Schritt' },
});

/** `steps` = [{ nav, title, body }] (body is HTML); `stage` = the picture's HTML; `heading` = tag of the step titles. */
export function explainer(ctx, { cls, stage, steps, start, heading = 'h3' }) {
  const t = S[ctx.lang];
  return h`<div class="sx ${cls}" data-explain>
    <div class="sx-pin">
      <div class="sx-stage" data-explain-stage data-step="${start}">${stage}</div>
      <div class="sx-nav js-only" role="group" aria-label="${esc(t.steps)}">${steps.map(
        (s, i) => h`<button class="sx-dot" type="button" data-explain-go="${i + 1}"><span class="sr-only">${esc(t.step)} </span><span>${i + 1}</span> <span class="sx-dot-label">${esc(s.nav)}</span></button>`,
      )}</div>
    </div>
    <ol class="sx-steps" data-explain-steps>${steps.map(
      (s, i) => h`<li class="sx-step" data-explain-step>
        <span class="sx-num" aria-hidden="true">${i + 1}</span>
        <div class="sx-step-in"><${heading}>${esc(s.title)}</${heading}>${s.body}</div>
      </li>`,
    )}</ol>
  </div>
  <script src="${ctx.base}assets/explain.js?v=${ctx.version}" defer></script>`;
}

/* ---------- the journey of a sample (home page) ---------- */
// General facts only (how laboratories usually work), no equipment or times claimed for Human+.
// Blood is about 55 % plasma, 45 % red cells and under 1 % white cells and platelets: MedlinePlus, American Red Cross.
const T = dict('journey', {
  sq: {
    s1: 'Përgatitja',
    s1_t: 'Fillon një natë më parë',
    s1_d: 'Disa analiza, si glukoza dhe yndyrnat, bëhen esëll: 8–12 orë pa ngrënë, ndërsa uji i thjeshtë lejohet. Shumë të tjera nuk kërkojnë asnjë përgatitje.',
    s1_link: 'Si të përgatiteni',
    s2: 'Mostra',
    s2_t: 'Pak gjak dhe një etiketë',
    s2_d: 'Gjaku merret këtu në qendër, zakonisht nga një venë e krahut. Epruveta merr etiketën me të dhënat tuaja, që të mos ngatërrohet me asnjë tjetër.',
    s2_link: 'Rezervo termin',
    s3: 'Ndarja',
    s3_t: 'Gjaku ndahet në shtresa',
    s3_d: 'Për shumë analiza, epruveta rrotullohet shpejt në centrifugë. Qelizat e rënda zbresin poshtë, ndërsa lart mbetet plazma: një lëng i verdhë i çelët.',
    s4: 'Analiza',
    s4_t: 'Çdo shtresë tregon diçka tjetër',
    plasma: 'Plazma',
    plasma_p: 'rreth 55%',
    plasma_d: 'Sheqeri, yndyrnat, hormonet dhe antitrupat.',
    white: 'Qelizat e bardha dhe trombocitet',
    white_s: 'Qelizat e bardha',
    white_p: 'nën 1%',
    white_d: 'Mbrojtja nga infeksionet dhe mpiksja e gjakut.',
    red: 'Qelizat e kuqe',
    red_p: 'rreth 45%',
    red_d: 'Hemoglobina, që e bart oksigjenin.',
    s4_note: 'Për hemogramin gjaku nuk ndahet: qelizat numërohen në gjakun e plotë.',
    s5: 'Rezultati',
    s5_t: 'Numri merr kuptim te mjeku',
    s5_d: 'Rezultati krahasohet me vlerat e referencës dhe lexohet bashkë me simptomat dhe historinë tuaj. Një vlerë jashtë kufijve nuk është vetvetiu sëmundje.',
    s5_link: 'Si lexohet rezultati',
    tag_fast: '8–12 orë',
    tag_fast_d: 'pa ngrënë',
    tag_water: 'Uji',
    tag_water_d: 'lejohet',
    label: 'EMRI JUAJ',
  },
  en: {
    s1: 'Preparation',
    s1_t: 'It starts the night before',
    s1_d: 'Some tests, such as glucose and blood fats, are done fasting: 8–12 hours without food, though plain water is fine. Many others need no preparation at all.',
    s1_link: 'How to prepare',
    s2: 'Sample',
    s2_t: 'A little blood and a label',
    s2_d: 'Blood is taken here at the centre, usually from a vein in the arm. The tube gets a label with your details, so it is never confused with another.',
    s2_link: 'Book an appointment',
    s3: 'Separation',
    s3_t: 'Blood separates into layers',
    s3_d: 'For many tests the tube is spun quickly in a centrifuge. The heavy cells sink to the bottom and plasma stays on top: a pale yellow liquid.',
    s4: 'Analysis',
    s4_t: 'Each layer tells you something different',
    plasma: 'Plasma',
    plasma_p: 'about 55%',
    plasma_d: 'Sugar, fats, hormones and antibodies.',
    white: 'White cells and platelets',
    white_s: 'White cells',
    white_p: 'under 1%',
    white_d: 'Defence against infection, and clotting.',
    red: 'Red cells',
    red_p: 'about 45%',
    red_d: 'Haemoglobin, which carries oxygen.',
    s4_note: 'For a blood count the blood is not separated: the cells are counted in whole blood.',
    s5: 'Result',
    s5_t: 'The number makes sense with your doctor',
    s5_d: 'The result is compared with the reference range and read together with your symptoms and history. A value outside the range is not a disease by itself.',
    s5_link: 'How to read your results',
    tag_fast: '8–12 hours',
    tag_fast_d: 'without food',
    tag_water: 'Water',
    tag_water_d: 'is fine',
    label: 'YOUR NAME',
  },
  de: {
    s1: 'Vorbereitung',
    s1_t: 'Es beginnt am Abend davor',
    s1_d: 'Manche Analysen, zum Beispiel Glukose und Blutfette, erfolgen nüchtern: 8–12 Stunden ohne Essen, reines Wasser ist erlaubt. Viele andere brauchen keine Vorbereitung.',
    s1_link: 'So bereiten Sie sich vor',
    s2: 'Probe',
    s2_t: 'Etwas Blut und ein Etikett',
    s2_d: 'Das Blut wird hier im Zentrum abgenommen, meist aus einer Armvene. Das Röhrchen erhält ein Etikett mit Ihren Daten, damit es mit keinem anderen verwechselt wird.',
    s2_link: 'Termin buchen',
    s3: 'Trennung',
    s3_t: 'Das Blut trennt sich in Schichten',
    s3_d: 'Für viele Analysen wird das Röhrchen in einer Zentrifuge schnell gedreht. Die schweren Zellen sinken nach unten, oben bleibt das Plasma: eine hellgelbe Flüssigkeit.',
    s4: 'Analyse',
    s4_t: 'Jede Schicht verrät etwas anderes',
    plasma: 'Plasma',
    plasma_p: 'etwa 55 %',
    plasma_d: 'Zucker, Fette, Hormone und Antikörper.',
    white: 'Weiße Blutkörperchen und Blutplättchen',
    white_s: 'Weiße Zellen',
    white_p: 'unter 1 %',
    white_d: 'Abwehr von Infektionen und Blutgerinnung.',
    red: 'Rote Blutkörperchen',
    red_p: 'etwa 45 %',
    red_d: 'Hämoglobin, das den Sauerstoff transportiert.',
    s4_note: 'Für das Blutbild wird das Blut nicht getrennt: Die Zellen werden im Vollblut gezählt.',
    s5: 'Ergebnis',
    s5_t: 'Die Zahl versteht man mit ärztlicher Hilfe',
    s5_d: 'Das Ergebnis wird mit den Referenzwerten verglichen und zusammen mit Ihren Beschwerden und Ihrer Vorgeschichte gelesen. Ein Wert außerhalb des Bereichs ist für sich allein keine Krankheit.',
    s5_link: 'So lesen Sie Ihr Ergebnis',
    tag_fast: '8–12 Stunden',
    tag_fast_d: 'ohne Essen',
    tag_water: 'Wasser',
    tag_water_d: 'ist erlaubt',
    label: 'IHR NAME',
  },
});

// One drawing, five states (site.css → "sample journey"). 520 × 600; the tube stands in the middle.
const slots = Array.from({ length: 8 }, (_, i) => `<rect x="252" y="66" width="16" height="42" rx="8" transform="rotate(${i * 45} 260 310)"/>`).join('');
const rows = [
  [214, 60, 62, 104, 78],
  [262, 68, 50, 104, 132],
  [310, 48, 62, 92, 90],
];
const art = (label) => `<svg class="jr-art" viewBox="0 0 520 600" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="jr-blood"><stop offset="0" stop-color="#8d1a2f"/><stop offset=".35" stop-color="#c8354e"/><stop offset="1" stop-color="#a01f37"/></linearGradient>
    <linearGradient id="jr-cells"><stop offset="0" stop-color="#651020"/><stop offset=".35" stop-color="#98203a"/><stop offset="1" stop-color="#74142a"/></linearGradient>
    <linearGradient id="jr-plasma"><stop offset="0" stop-color="#e3b34c"/><stop offset=".35" stop-color="#f9df94"/><stop offset="1" stop-color="#ecc364"/></linearGradient>
    <linearGradient id="jr-cap"><stop offset="0" stop-color="#0e8240"/><stop offset=".35" stop-color="#35d670"/><stop offset="1" stop-color="#16994b"/></linearGradient>
    <clipPath id="jr-in"><path d="M218 100h84v390a42 42 0 0 1-84 0z"/></clipPath>
  </defs>
  <circle class="jr-halo" cx="260" cy="310" r="238"/>
  <g class="jr-dial"><path class="jr-arc" pathLength="100" d="M86.8 210A200 200 0 1 1 86.8 410"/>
    <g transform="translate(86.8 210)"><circle class="jr-bead" r="25"/><path class="jr-moon" d="M7 6.500A11 11 0 0 1-5-9 11 11 0 1 0 7 6.500z"/></g>
    <g class="jr-sun" transform="translate(86.8 410)"><circle class="jr-bead" r="25"/><circle class="jr-sun-c" r="6"/><path class="jr-sun-r" d="M0-14v3M0 11v3M-14 0h3M11 0h3M-10-10l2 2M8 8l2 2M-10 10l2-2M8-8l2-2"/></g>
  </g>
  <g class="jr-rotor"><circle cx="260" cy="310" r="223"/>${slots}</g>
  <g class="jr-line"><path class="jr-line-t" d="M486 6C452 116 300-52 260 58"/><path class="jr-line-b" pathLength="100" d="M486 6C452 116 300-52 260 58"/></g>
  <g class="jr-tube">
    <path class="jr-glass" d="M212 96h96v394a48 48 0 0 1-96 0z"/>
    <g clip-path="url(#jr-in)"><g class="jr-fill">
      <path fill="url(#jr-blood)" d="M206 190q14-7 27 0t27 0 27 0 27 0v356H206z"/>
      <g class="jr-layers">
        <rect class="jr-l-red" x="206" y="380" width="108" height="170" fill="url(#jr-cells)"/>
        <rect class="jr-l-plasma" x="206" y="180" width="108" height="200" fill="url(#jr-plasma)"/>
        <rect class="jr-l-white" x="206" y="375" width="108" height="10" fill="#fff6e3"/>
      </g>
    </g></g>
    <path class="jr-shine" d="M228 122v340"/>
    <path class="jr-ticks" d="M308 230h-14M308 280h-9M308 330h-14M308 380h-9M308 430h-14"/>
    <path class="jr-edge" d="M212 96v394a48 48 0 0 0 96 0V96"/>
    <g class="jr-label"><rect x="209" y="236" width="102" height="132" rx="5"/><text x="260" y="262" text-anchor="middle">${esc(label)}</text><path class="jr-label-l" d="M224 278h72M224 290h46"/><path class="jr-bar" d="M226 308v42M232 308v42M241 308v42M246 308v42M256 308v42M265 308v42M270 308v42M279 308v42M287 308v42M293 308v42"/></g>
    <g class="jr-cap"><rect x="201" y="58" width="118" height="54" rx="11" fill="url(#jr-cap)"/><path d="M219 70v30M236 70v30M253 70v30M270 70v30M287 70v30M304 70v30"/></g>
  </g>
  <g class="jr-leads"><path d="M196 284h52"/><path d="M196 380h52"/><path d="M196 468h52"/></g>
  <g class="jr-report">
    <rect class="jr-paper" x="226" y="104" width="272" height="392" rx="14"/>
    <rect x="250" y="130" width="34" height="34" rx="9" fill="#28cc63"/><path class="jr-txt" d="M298 140h92M298 155h58"/><path class="jr-rule" d="M250 184h224"/>
    ${rows.map(([y, w, from, len, at]) => `<path class="jr-txt" d="M250 ${y}h${w}"/><path class="jr-track" d="M340 ${y}h134"/><path class="jr-band" d="M${340 + from - 30} ${y}h${len - 34}"/><circle class="jr-dot${at > 120 ? ' is-out' : ''}" cx="${340 + at - 20}" cy="${y}" r="8"/>`).join('')}
    <path class="jr-rule" d="M250 350h224"/><path class="jr-txt" d="M250 378h150M250 398h188M250 418h110"/>
    <g transform="translate(444 452)"><circle r="42" fill="#0a3d24"/><path class="jr-steth" transform="translate(-21 -21) scale(1.75)" d="M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3M20 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4"/></g>
  </g>
</svg>`;

export function sampleJourney(ctx) {
  const t = T[ctx.lang];
  const link = (path, label) => h`<p><a class="link" href="${esc(ctx.url(path))}">${esc(label)}${icon('arrow-right', { size: 16 })}</a></p>`;
  const tag = (k, a, b) => h`<span class="jr-tag jr-tag-${k}"><b>${esc(a)}</b>${esc(b)}</span>`;
  const layer = (k, name, share, d, links) => h`<li class="jr-layer jr-layer-${k}"><p><strong>${esc(name)}</strong> <span>${esc(share)}</span></p><p>${esc(d)}</p><p class="jr-layer-links">${links}</p></li>`;
  const to = (slug) => h`<a href="${esc(ctx.url(`sherbim/${slug}`))}">${esc(L(SERVICES.find((s) => s.slug === slug).name, ctx.lang))}</a>`;
  return explainer(ctx, {
    cls: 'sx-journey',
    start: 4,
    stage: h`<div class="jr-box">${art(t.label)}<div class="jr-tags" aria-hidden="true">
      ${tag('fast', t.tag_fast, t.tag_fast_d)}${tag('water', t.tag_water, t.tag_water_d)}
      ${tag('plasma', t.plasma, t.plasma_p)}${tag('white', t.white_s, t.white_p)}${tag('red', t.red, t.red_p)}
    </div></div>`,
    steps: [
      { nav: t.s1, title: t.s1_t, body: h`<p>${esc(t.s1_d)}</p>${link('pergatitja', t.s1_link)}` },
      { nav: t.s2, title: t.s2_t, body: h`<p>${esc(t.s2_d)}</p>${link('rezervo', t.s2_link)}` },
      { nav: t.s3, title: t.s3_t, body: h`<p>${esc(t.s3_d)}</p>` },
      {
        nav: t.s4,
        title: t.s4_t,
        body: h`<ul class="jr-layers-list">
          ${layer('plasma', t.plasma, t.plasma_p, t.plasma_d, [to('biokimi'), to('hormone'), to('imunologji')])}
          ${layer('white', t.white, t.white_p, t.white_d, [to('hematologji')])}
          ${layer('red', t.red, t.red_p, t.red_d, [to('hematologji')])}
        </ul><p class="small muted">${esc(t.s4_note)}</p>`,
      },
      { nav: t.s5, title: t.s5_t, body: h`<p>${esc(t.s5_d)}</p>${link('rezultatet', t.s5_link)}` },
    ],
  });
}
