// /rezultatet/ — how to read a lab report: an invented example explained part by part, a value to move through its
// reference range, what can change a result, and questions for the doctor. General patient education, sources at the
// bottom; it never says what a visitor's own value means. Working texts for the doctors to approve (README → What is
// placeholder).
import { SITE } from '../data/site.mjs';
import { UI } from '../data/ui.mjs';
import { esc, h, icon, dict } from '../lib/html.mjs';
import { pageHero, sectionHead, ctaBand } from '../lib/parts.mjs';
import { explainer } from '../lib/explain.mjs';

const SOURCES = [
  ['MedlinePlus: How to Understand Your Lab Results', 'https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/'],
  ['MedlinePlus: How to Prepare for a Lab Test', 'https://medlineplus.gov/lab-tests/how-to-prepare-for-a-lab-test/'],
];

const T = dict('results', {
  sq: {
    title: 'Si lexohet rezultati i analizave',
    desc: 'Si ta kuptoni fletën e rezultateve: emri i analizës, vlera, njësia, vlerat e referencës dhe shenjat ↑ ↓. Me një shembull që e provoni vetë dhe pyetje për mjekun.',
    eyebrow: 'Rezultatet',
    h1: 'Fleta e rezultateve, *me fjalë të thjeshta*.',
    lead: 'Pesë pjesë janë njësoj pothuajse në çdo fletë. Kur i njihni, e dini çfarë të pyesni te mjeku.',
    when: 'Kur dhe si i marr rezultatet?',
    parts_eyebrow: 'Fleta',
    parts_title: 'Pesë gjëra që *i gjeni* në fletë.',
    sheet: 'Fletë rezultatesh',
    sheet_tag: 'Shembull, vlera të trilluara',
    c_name: 'Analiza', c_result: 'Rezultati', c_unit: 'Njësia', c_ref: 'Referenca',
    test: 'Analiza', negative: 'Negativ', high: 'mbi kufij', low: 'nën kufij',
    p1: 'Emri', p1_t: 'Emri i analizës', p1_d: 'Tregon çfarë u mat. Shpesh është shkurtesë, si TSH ose CRP. Kërkojeni në katalog dhe lexoni për çfarë përdoret.', p1_link: 'Kërko një analizë',
    p2: 'Rezultati', p2_t: 'Rezultati juaj', p2_d: 'Një numër ose një fjalë. “Negativ” do të thotë se ajo që u kërkua nuk u gjet në mostër.',
    p3: 'Njësia', p3_t: 'Njësia matëse', p3_d: 'Për shembull mmol/L ose mg/dL. Laboratorët mund të përdorin njësi të ndryshme, prandaj mos krahasoni dy numra pa e parë njësinë.',
    p4: 'Referenca', p4_t: 'Vlerat e referencës', p4_d: 'Kufijtë ku bien zakonisht njerëzit e shëndetshëm. Ndryshojnë sipas moshës, gjinisë dhe metodës, prandaj vlejnë kufijtë e shkruar në fletën tuaj.',
    p5: 'Shenja', p5_t: 'Shenja ↑ ose ↓', p5_d: 'Vlera është mbi ose nën kufij. Është arsye për ta pyetur mjekun, jo diagnozë.',
    try_eyebrow: 'Provojeni',
    try_title: 'Brenda apo jashtë *kufijve*?',
    try_text: 'Lëvizeni vlerën dhe shikoni çfarë do të thotë vendi i saj. Numrat janë të trilluar.',
    try_label: 'Vlera e shembullit',
    ref: 'vlerat e referencës',
    z_low: 'Nën kufij', z_low_d: 'Mund të ketë një arsye të thjeshtë, ose të kërkojë kontroll. Mjeku vendos nëse analiza përsëritet.',
    z_in: 'Brenda kufijve', z_in_d: 'Zakonisht është shenjë e mirë. Nëse nuk ndiheni mirë, tregojani prapë mjekut: një vlerë e mirë nuk e përjashton çdo problem.',
    z_high: 'Mbi kufij', z_high_d: 'Ndodh edhe te njerëzit e shëndetshëm. Një vlerë e vetme rrallë mjafton: mjeku shikon edhe simptomat dhe analizat e tjera.',
    why_eyebrow: 'Pse ndryshon',
    why_title: 'Dy analiza, dy numra: *është normale*.',
    why_text: 'Vlerat lëvizin nga dita në ditë. Këto i ndryshojnë më shpesh:',
    w1: 'Ushqimi dhe pijet', w1_d: 'Sidomos sheqeri dhe yndyrnat. Për këtë disa analiza bëhen esëll.',
    w2: 'Barnat dhe suplementet', w2_d: 'Tregoni çfarë merrni. Mos ndërprisni asnjë bar pa folur me mjekun.',
    w3: 'Sforcimi dhe stresi', w3_d: 'Një stërvitje e rëndë një ditë më parë mund të shihet në gjak.',
    w4: 'Ora dhe dita', w4_d: 'Disa hormone ndryshojnë gjatë ditës ose sipas ditës së ciklit.',
    w5: 'Mosha, gjinia, shtatzënia', w5_d: 'Kufijtë e një fëmije nuk janë ata të një të rrituri.',
    w6: 'Laboratori dhe metoda', w6_d: 'Për t’i krahasuar me kohën, bëjini analizat në të njëjtin laborator.',
    ask_eyebrow: 'Te mjeku',
    ask_title: 'Pesë pyetje që *ia vlen* t’i bëni.',
    a1: 'Cila vlerë është jashtë kufijve dhe sa larg tyre?',
    a2: 'Çfarë mund ta ketë shkaktuar?',
    a3: 'A duhet përsëritur analiza, dhe kur?',
    a4: 'A duhet të ndryshoj diçka te ushqimi ose te barnat?',
    a5: 'A më duhet një analizë tjetër ose një specialist?',
    urgent: 'Nuk ndiheni mirë? Mos e prisni rezultatin. Nëse është urgjencë, telefononi menjëherë 112 (ambulanca: 194).',
    note: 'Shpjegim i përgjithshëm, jo këshillë mjekësore. Rezultatin tuaj e shpjegon mjeku.',
    sources: 'Burimet',
    cta_title: 'E keni rezultatin në *dorë*?',
    cta_text: 'Rezervoni një konsultë dhe sillni edhe analizat e mëparshme, që mjeku t’i krahasojë.',
  },
  en: {
    title: 'How to read your lab results',
    desc: 'How to understand your lab report: test name, value, unit, reference range and the ↑ ↓ marks. With an example you can try yourself and questions for your doctor.',
    eyebrow: 'Results',
    h1: 'Your lab report, *in plain words*.',
    lead: 'Five parts are the same on almost every report. Once you know them, you know what to ask your doctor.',
    when: 'When and how do I get my results?',
    parts_eyebrow: 'The report',
    parts_title: 'Five things you will *find* on it.',
    sheet: 'Lab report',
    sheet_tag: 'Example, invented values',
    c_name: 'Test', c_result: 'Result', c_unit: 'Unit', c_ref: 'Reference',
    test: 'Test', negative: 'Negative', high: 'above the range', low: 'below the range',
    p1: 'Name', p1_t: 'The name of the test', p1_d: 'It says what was measured. It is often an abbreviation, such as TSH or CRP. Look it up in the catalogue to read what it is for.', p1_link: 'Search for a test',
    p2: 'Result', p2_t: 'Your result', p2_d: 'A number or a word. “Negative” means that what was looked for was not found in the sample.',
    p3: 'Unit', p3_t: 'The unit', p3_d: 'For example mmol/L or mg/dL. Laboratories may use different units, so do not compare two numbers without checking the unit.',
    p4: 'Reference', p4_t: 'The reference range', p4_d: 'The limits where healthy people usually fall. They vary with age, sex and method, so go by the range printed on your own report.',
    p5: 'Mark', p5_t: 'The ↑ or ↓ mark', p5_d: 'The value is above or below the range. It is a reason to ask your doctor, not a diagnosis.',
    try_eyebrow: 'Try it',
    try_title: 'Inside or outside *the range*?',
    try_text: 'Move the value and see what its place means. The numbers are invented.',
    try_label: 'Example value',
    ref: 'reference range',
    z_low: 'Below the range', z_low_d: 'There may be a simple reason, or it may need a check. Your doctor decides whether to repeat the test.',
    z_in: 'Inside the range', z_in_d: 'Usually a good sign. If you do not feel well, still tell your doctor: a good value does not rule out every problem.',
    z_high: 'Above the range', z_high_d: 'It happens in healthy people too. One value alone is rarely enough: your doctor also looks at your symptoms and other tests.',
    why_eyebrow: 'Why it changes',
    why_title: 'Two tests, two numbers: *that is normal*.',
    why_text: 'Values move from day to day. These change them most often:',
    w1: 'Food and drink', w1_d: 'Especially sugar and fats. That is why some tests are done fasting.',
    w2: 'Medicines and supplements', w2_d: 'Tell us what you take. Do not stop any medicine without talking to your doctor.',
    w3: 'Exercise and stress', w3_d: 'A hard workout the day before can show in your blood.',
    w4: 'Time and day', w4_d: 'Some hormones change during the day or with the day of your cycle.',
    w5: 'Age, sex, pregnancy', w5_d: 'A child’s range is not the same as an adult’s.',
    w6: 'Laboratory and method', w6_d: 'To compare over time, have your tests done at the same laboratory.',
    ask_eyebrow: 'At the doctor’s',
    ask_title: 'Five questions *worth* asking.',
    a1: 'Which value is outside the range, and by how much?',
    a2: 'What could have caused it?',
    a3: 'Should the test be repeated, and when?',
    a4: 'Should I change anything in my diet or medicines?',
    a5: 'Do I need another test or a specialist?',
    urgent: 'Feeling unwell? Do not wait for the result. If it is an emergency, call 112 now (ambulance: 194).',
    note: 'A general explanation, not medical advice. Your doctor explains your own result.',
    sources: 'Sources',
    cta_title: 'Have your result *in hand*?',
    cta_text: 'Book a consultation and bring your earlier tests too, so the doctor can compare them.',
  },
  de: {
    title: 'So lesen Sie Ihre Laborergebnisse',
    desc: 'So verstehen Sie Ihren Laborbefund: Name der Analyse, Wert, Einheit, Referenzbereich und die Zeichen ↑ ↓. Mit einem Beispiel zum Ausprobieren und Fragen für das Arztgespräch.',
    eyebrow: 'Ergebnisse',
    h1: 'Ihr Laborbefund, *einfach erklärt*.',
    lead: 'Fünf Teile sind auf fast jedem Befund gleich. Wenn Sie sie kennen, wissen Sie, was Sie im Arztgespräch fragen können.',
    when: 'Wann und wie erhalte ich meine Ergebnisse?',
    parts_eyebrow: 'Der Befund',
    parts_title: 'Fünf Dinge, die Sie dort *finden*.',
    sheet: 'Laborbefund',
    sheet_tag: 'Beispiel, erfundene Werte',
    c_name: 'Analyse', c_result: 'Ergebnis', c_unit: 'Einheit', c_ref: 'Referenz',
    test: 'Analyse', negative: 'Negativ', high: 'über dem Bereich', low: 'unter dem Bereich',
    p1: 'Name', p1_t: 'Der Name der Analyse', p1_d: 'Er sagt, was gemessen wurde. Oft ist es eine Abkürzung wie TSH oder CRP. Schlagen Sie sie im Katalog nach und lesen Sie, wofür sie dient.', p1_link: 'Analyse suchen',
    p2: 'Ergebnis', p2_t: 'Ihr Ergebnis', p2_d: 'Eine Zahl oder ein Wort. „Negativ“ bedeutet, dass das Gesuchte in der Probe nicht gefunden wurde.',
    p3: 'Einheit', p3_t: 'Die Maßeinheit', p3_d: 'Zum Beispiel mmol/L oder mg/dL. Labore verwenden mitunter verschiedene Einheiten. Vergleichen Sie zwei Zahlen daher nie, ohne auf die Einheit zu achten.',
    p4: 'Referenz', p4_t: 'Der Referenzbereich', p4_d: 'Die Grenzen, in denen gesunde Menschen meist liegen. Sie hängen von Alter, Geschlecht und Methode ab. Es gilt der Bereich auf Ihrem eigenen Befund.',
    p5: 'Zeichen', p5_t: 'Das Zeichen ↑ oder ↓', p5_d: 'Der Wert liegt über oder unter dem Bereich. Das ist ein Grund, ärztlich nachzufragen, aber keine Diagnose.',
    try_eyebrow: 'Probieren Sie es aus',
    try_title: 'Im *Referenzbereich* oder nicht?',
    try_text: 'Verschieben Sie den Wert und sehen Sie, was seine Lage bedeutet. Die Zahlen sind erfunden.',
    try_label: 'Beispielwert',
    ref: 'Referenzbereich',
    z_low: 'Unter dem Bereich', z_low_d: 'Der Grund kann einfach sein, oder der Wert muss überprüft werden. Ihre Ärztin oder Ihr Arzt entscheidet, ob die Analyse wiederholt wird.',
    z_in: 'Im Bereich', z_in_d: 'Meist ein gutes Zeichen. Wenn Sie sich nicht wohlfühlen, sagen Sie es trotzdem: Ein guter Wert schließt nicht jedes Problem aus.',
    z_high: 'Über dem Bereich', z_high_d: 'Das kommt auch bei Gesunden vor. Ein einzelner Wert reicht selten aus: Ihre Ärztin oder Ihr Arzt berücksichtigt auch Beschwerden und andere Analysen.',
    why_eyebrow: 'Warum er sich ändert',
    why_title: 'Zwei Analysen, zwei Zahlen: *ganz normal*.',
    why_text: 'Werte schwanken von Tag zu Tag. Das beeinflusst sie am häufigsten:',
    w1: 'Essen und Trinken', w1_d: 'Vor allem Zucker und Fette. Deshalb erfolgen manche Analysen nüchtern.',
    w2: 'Medikamente und Nahrungsergänzung', w2_d: 'Sagen Sie uns, was Sie einnehmen. Setzen Sie nichts ohne ärztliche Rücksprache ab.',
    w3: 'Anstrengung und Stress', w3_d: 'Ein hartes Training am Vortag kann sich im Blut zeigen.',
    w4: 'Uhrzeit und Tag', w4_d: 'Manche Hormone schwanken im Tagesverlauf oder mit dem Zyklustag.',
    w5: 'Alter, Geschlecht, Schwangerschaft', w5_d: 'Für Kinder gelten andere Bereiche als für Erwachsene.',
    w6: 'Labor und Methode', w6_d: 'Für einen Vergleich über die Zeit lassen Sie Ihre Analysen am besten im selben Labor machen.',
    ask_eyebrow: 'Im Arztgespräch',
    ask_title: 'Fünf Fragen, die sich *lohnen*.',
    a1: 'Welcher Wert liegt außerhalb des Bereichs, und wie weit?',
    a2: 'Was könnte die Ursache sein?',
    a3: 'Soll die Analyse wiederholt werden, und wann?',
    a4: 'Soll ich an Ernährung oder Medikamenten etwas ändern?',
    a5: 'Brauche ich eine weitere Analyse oder eine Fachärztin bzw. einen Facharzt?',
    urgent: 'Fühlen Sie sich nicht wohl? Warten Sie nicht auf das Ergebnis. Im Notfall rufen Sie sofort 112 an (Rettungsdienst: 194).',
    note: 'Eine allgemeine Erklärung, keine ärztliche Beratung. Ihr eigenes Ergebnis erklärt Ihnen Ihre Ärztin oder Ihr Arzt.',
    sources: 'Quellen',
    cta_title: 'Haben Sie Ihr Ergebnis *in der Hand*?',
    cta_text: 'Buchen Sie eine Beratung und bringen Sie auch frühere Befunde mit, damit sie verglichen werden können.',
  },
});

export function resultsPage(ctx) {
  const { lang } = ctx;
  const t = T[lang];
  const u = UI[lang];
  const n = (s) => (lang === 'en' ? s : s.replace(/\./g, ','));
  const hero = pageHero(ctx, {
    trail: [[t.eyebrow, 'rezultatet']],
    eyebrow: t.eyebrow,
    title: t.h1,
    lead: t.lead,
    photo: 'consult',
    actions: h`<a class="btn btn-outline" href="${esc(ctx.url('pyetje'))}#faq-rezultatet">${icon('clock', { size: 18 })}${esc(t.when)}</a>`,
  });

  // The invented report: "Test A–D", so nobody compares a real value with it.
  const flag = (dir, text) => h`<span class="rp-flag"><span aria-hidden="true">${dir}</span><span class="sr-only">${esc(text)}</span></span>`;
  const rows = [
    ['A', n('5.1'), 'mmol/L', n('4.0–6.0'), ''],
    ['B', n('7.4'), 'g/L', n('3.5–5.5'), flag('↑', t.high)],
    ['C', '18', 'U/L', '20–60', flag('↓', t.low)],
    ['D', t.negative, '–', t.negative, ''],
  ];
  const sheet = h`<div class="rp-sheet">
    <div class="rp-head"><p>${icon('clipboard-list', { size: 20 })}${esc(t.sheet)}</p><p class="rp-tag">${esc(t.sheet_tag)}</p></div>
    <table class="rp-table"><caption class="sr-only">${esc(`${t.sheet}: ${t.sheet_tag}`)}</caption>
      <thead><tr><th scope="col" class="rp-1">${esc(t.c_name)}</th><th scope="col" class="rp-2">${esc(t.c_result)}</th><th scope="col" class="rp-3">${esc(t.c_unit)}</th><th scope="col" class="rp-4">${esc(t.c_ref)}</th></tr></thead>
      <tbody>${rows.map(([id, v, unit, ref, f]) => h`<tr><th scope="row" class="rp-1">${esc(`${t.test} ${id}`)}</th><td class="rp-2"><span class="rp-v">${esc(v)}</span>${f}</td><td class="rp-3">${esc(unit)}</td><td class="rp-4">${esc(ref)}</td></tr>`)}</tbody>
    </table>
  </div>`;
  const parts = h`<section class="section section-white" aria-labelledby="h-parts">
    <div class="wrap">
      ${sectionHead({ eyebrow: t.parts_eyebrow, title: t.parts_title, id: 'h-parts' })}
      ${explainer(ctx, {
        cls: 'sx-report',
        start: 0,
        stage: sheet,
        steps: [1, 2, 3, 4, 5].map((i) => ({
          nav: t[`p${i}`],
          title: t[`p${i}_t`],
          body: h`<p>${esc(t[`p${i}_d`])}</p>${i === 1 && h`<p><a class="link" href="${esc(ctx.url('analizat'))}">${esc(t.p1_link)}${icon('arrow-right', { size: 16 })}</a></p>`}`,
        })),
      })}
    </div>
  </section>`;

  const range = h`<section class="section" aria-labelledby="h-try">
    <div class="wrap">
      ${sectionHead({ eyebrow: t.try_eyebrow, title: t.try_title, text: t.try_text, id: 'h-try', center: true })}
      <div class="rg" data-range data-lo="4" data-hi="6">
        <div class="rg-track js-only">
          <p class="rg-now" aria-hidden="true"><output></output> mmol/L</p>
          <input type="range" min="2" max="8" step="0.1" value="7.2" aria-label="${esc(t.try_label)}">
          <div class="rg-scale" aria-hidden="true"><span>${n('2.0')}</span><span class="rg-lo">${n('4.0')}</span><span class="rg-ref">${esc(t.ref)}</span><span class="rg-hi">${n('6.0')}</span><span>${n('8.0')}</span></div>
        </div>
        <ul class="rg-zones">${[['low', 'arrow-down'], ['in', 'check'], ['high', 'arrow-up']].map(
          ([z, ic]) => h`<li data-zone="${z}"><p>${icon(ic, { size: 18 })}<strong>${esc(t[`z_${z}`])}</strong></p><p>${esc(t[`z_${z}_d`])}</p></li>`,
        )}</ul>
      </div>
    </div>
  </section>`;

  const why = h`<section class="section section-tint" aria-labelledby="h-why">
    <div class="wrap why-in">
      <div>${sectionHead({ eyebrow: t.why_eyebrow, title: t.why_title, text: t.why_text, id: 'h-why' })}</div>
      <dl class="why-list">${[['utensils-crossed', 1], ['pill', 2], ['activity', 3], ['clock', 4], ['users', 5], ['microscope', 6]].map(
        ([ic, i]) => h`<div class="reveal"><dt>${icon(ic, { size: 22 })}${esc(t[`w${i}`])}</dt><dd>${esc(t[`w${i}_d`])}</dd></div>`,
      )}</dl>
    </div>
  </section>`;

  const ask = h`<section class="section" aria-labelledby="h-ask">
    <div class="wrap ask-in">
      <div>
        ${sectionHead({ eyebrow: t.ask_eyebrow, title: t.ask_title, id: 'h-ask' })}
        <p class="note note-urgent">${icon('circle-alert', { size: 20 })}<span>${esc(t.urgent)}</span></p>
      </div>
      <ul class="ask-list">${[1, 2, 3, 4, 5].map((i) => h`<li>${icon('message-circle-question', { size: 22 })}<span>${esc(t[`a${i}`])}</span></li>`)}</ul>
      <p class="ask-src small muted">${esc(t.note)} ${esc(t.sources)}: ${SOURCES.map(([name, href], i) => h`${i ? ', ' : ''}<a href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}</a>`)}.</p>
    </div>
  </section>`;

  return {
    id: 'results',
    title: `${t.title} · ${SITE.name}`,
    description: t.desc,
    jsonld: [hero.jsonld, { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: t.title, url: ctx.abs('rezultatet'), inLanguage: lang, audience: { '@type': 'PeopleAudience', audienceType: 'Patient' }, citation: SOURCES.map(([, url]) => url), publisher: { '@id': ctx.clinicId } }],
    body: hero.html + parts + range + why + ask + ctaBand(ctx, { title: t.cta_title, text: t.cta_text }),
  };
}
