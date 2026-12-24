// "Plani juaj" on /pergatitja/ (id "plani"): the visitor picks their tests and the time they come, and gets their own
// steps — days before, the day before, the last meal, the morning, at the centre. Every rule is the one the page
// already states (PREP in src/data/tests.mjs and the general rules); only the hours are worked out: the last meal lies
// 12 to 8 hours before the visit. Tests already on "Lista ime" are filled in (behaviour: src/assets/prep.js).
import { SITE } from '../data/site.mjs';
import { TESTS, PREP, CATALOGUE_LINK } from '../data/tests.mjs';
import { esc, h, icon, dict, L, fold } from './html.mjs';
import { sectionHead, shortName } from './parts.mjs';

const T = dict('prep-plan', {
  sq: {
    eyebrow: 'Plani juaj',
    title: 'Si të përgatiteni për *analizat tuaja*',
    text: 'Zgjidhni analizat dhe orën kur vini. Plani ju tregon çfarë të bëni, hap pas hapi.',
    q1: 'Cilat analiza do të bëni?',
    q1_hint: 'Zgjidhni një ose më shumë.',
    search: 'Kërko një analizë tjetër',
    ph: 'p.sh. insulina, AMH, kalciumi',
    none: 'Nuk e gjetëm këtu.',
    none_link: 'Kërkojeni në katalog',
    from_list: 'I morëm analizat nga “Lista ime”.',
    q2: 'Në çfarë ore vini?',
    q2_label: 'Ora e vizitës',
    q2_hint: 'Mëngjesi është koha më e mirë për shumicën e analizave.',
    sat: 'Të shtunën hapim në orën {t}.',
    plan: 'Plani juaj',
    empty: 'Zgjidhni të paktën një analizë dhe plani shfaqet këtu.',
    status: 'Plani për: {list}. Ora {t}.',
    for: 'Për:',
    before: 'Ditët para analizës',
    eve: 'Një ditë më parë',
    eve_d: 'Pa alkool, pa ushqime shumë të yndyrshme dhe pa ushtrime të rënda.',
    last: 'Vakti i fundit: ora {a}–{b}',
    last_d: 'Pastaj vetëm ujë i thjeshtë, 8–12 orë deri te marrja e gjakut.',
    last_care: 'Nëse keni diabet ose jeni shtatzënë, pyesni mjekun para se të agjëroni.',
    morning: 'Në mëngjes, para se të niseni',
    fast_m: 'Vetëm ujë i thjeshtë: pa kafe, pa çaj me sheqer dhe pa çamçakëz.',
    meds: 'Mos ndërprisni asnjë bar pa folur me mjekun; na tregoni çfarë barnash merrni.',
    there: 'Ora {t}, në qendër',
    rest: 'Pushoni 15–30 minuta para marrjes së gjakut, pa stres dhe pa aktivitet fizik.',
    rest_late: 'Kjo analizë bëhet më mirë ndërmjet orës 07:30 dhe 09:00.',
    ogtt: 'Testi zgjat rreth 2 orë: pini tretësirën e glukozës dhe qëndroni në qendër deri rreth orës {end}.',
    bring: 'Sillni dokumentin e identifikimit, udhëzimin e mjekut dhe analizat e mëparshme.',
    home: 'Mostrën që e merrni në shtëpi e sillni brenda 2 orësh, me emrin dhe orën e shkruar në enë.',
    eat: 'mund të hani',
    window: 'vakti i fundit',
    water: 'vetëm ujë',
    visit: 'vizita',
    strip: 'Vakti i fundit mes orës {a} dhe {b}, pastaj vetëm ujë deri në orën {t}.',
    add: 'Shto analizat në listë',
    on: 'Në listë',
    added: 'Analizat janë në listë',
    copy: 'Kopjo planin',
    copied: 'Plani u kopjua',
    note: 'Udhëzime të përgjithshme: udhëzimet e mjekut tuaj kanë përparësi.',
  },
  en: {
    eyebrow: 'Your plan',
    title: 'How to prepare for *your tests*',
    text: 'Choose your tests and the time you are coming. The plan tells you what to do, step by step.',
    q1: 'Which tests are you having?',
    q1_hint: 'Choose one or more.',
    search: 'Search for another test',
    ph: 'e.g. insulin, AMH, calcium',
    none: 'We could not find it here.',
    none_link: 'Search the catalogue',
    from_list: 'We took the tests from “My list”.',
    q2: 'What time are you coming?',
    q2_label: 'Time of the visit',
    q2_hint: 'The morning is the best time for most tests.',
    sat: 'On Saturdays we open at {t}.',
    plan: 'Your plan',
    empty: 'Choose at least one test and your plan appears here.',
    status: 'Plan for: {list}. Time: {t}.',
    for: 'For:',
    before: 'The days before the test',
    eve: 'The day before',
    eve_d: 'No alcohol, no very fatty food and no strenuous exercise.',
    last: 'Last meal: {a}–{b}',
    last_d: 'Then plain water only, 8–12 hours until the blood test.',
    last_care: 'If you have diabetes or are pregnant, ask your doctor before you fast.',
    morning: 'In the morning, before you leave',
    fast_m: 'Plain water only: no coffee, no sweetened tea and no chewing gum.',
    meds: 'Do not stop any medicine without talking to your doctor; tell us which medicines you take.',
    there: '{t}, at the centre',
    rest: 'Rest for 15–30 minutes before the blood test, without stress or exercise.',
    rest_late: 'This test is best done between 07:30 and 09:00.',
    ogtt: 'The test takes about 2 hours: you drink the glucose solution and stay at the centre until about {end}.',
    bring: 'Bring an ID document, your doctor’s referral and any earlier results.',
    home: 'Bring a sample you collect at home within 2 hours, with the name and time written on the container.',
    eat: 'you can eat',
    window: 'last meal',
    water: 'water only',
    visit: 'visit',
    strip: 'Last meal between {a} and {b}, then water only until {t}.',
    add: 'Add the tests to my list',
    on: 'On your list',
    added: 'The tests are on your list',
    copy: 'Copy the plan',
    copied: 'The plan was copied',
    note: 'General guidelines: your doctor’s instructions come first.',
  },
  de: {
    eyebrow: 'Ihr Plan',
    title: 'So bereiten Sie sich auf *Ihre Analysen* vor',
    text: 'Wählen Sie Ihre Analysen und die Uhrzeit Ihres Besuchs. Der Plan zeigt Ihnen Schritt für Schritt, was zu tun ist.',
    q1: 'Welche Analysen lassen Sie machen?',
    q1_hint: 'Wählen Sie eine oder mehrere.',
    search: 'Weitere Analyse suchen',
    ph: 'z. B. Insulin, AMH, Kalzium',
    none: 'Hier nicht gefunden.',
    none_link: 'Im Katalog suchen',
    from_list: 'Wir haben die Analysen aus „Meine Liste“ übernommen.',
    q2: 'Um wie viel Uhr kommen Sie?',
    q2_label: 'Uhrzeit des Besuchs',
    q2_hint: 'Für die meisten Analysen ist der Morgen die beste Zeit.',
    sat: 'Samstags öffnen wir um {t} Uhr.',
    plan: 'Ihr Plan',
    empty: 'Wählen Sie mindestens eine Analyse, dann erscheint Ihr Plan hier.',
    status: 'Plan für: {list}. Uhrzeit: {t}.',
    for: 'Für:',
    before: 'In den Tagen davor',
    eve: 'Am Vortag',
    eve_d: 'Kein Alkohol, keine sehr fettreichen Speisen und keine schwere körperliche Anstrengung.',
    last: 'Letzte Mahlzeit: {a}–{b} Uhr',
    last_d: 'Danach nur reines Wasser, 8–12 Stunden bis zur Blutabnahme.',
    last_care: 'Wenn Sie Diabetes haben oder schwanger sind, fragen Sie Ihre Ärztin oder Ihren Arzt, bevor Sie fasten.',
    morning: 'Am Morgen, bevor Sie losgehen',
    fast_m: 'Nur reines Wasser: kein Kaffee, kein gesüßter Tee und kein Kaugummi.',
    meds: 'Setzen Sie kein Medikament ab, ohne mit Ihrer Ärztin oder Ihrem Arzt zu sprechen; sagen Sie uns, welche Medikamente Sie einnehmen.',
    there: '{t} Uhr, im Zentrum',
    rest: 'Ruhen Sie sich vor der Blutabnahme 15–30 Minuten aus, ohne Stress und ohne körperliche Anstrengung.',
    rest_late: 'Diese Analyse wird am besten zwischen 07:30 und 09:00 Uhr gemacht.',
    ogtt: 'Der Test dauert etwa 2 Stunden: Sie trinken die Glukoselösung und bleiben bis etwa {end} Uhr im Zentrum.',
    bring: 'Bringen Sie einen Ausweis, die Überweisung Ihrer Ärztin oder Ihres Arztes und frühere Befunde mit.',
    home: 'Eine zu Hause gewonnene Probe bringen Sie innerhalb von 2 Stunden mit; Name und Uhrzeit stehen auf dem Gefäß.',
    eat: 'Essen erlaubt',
    window: 'letzte Mahlzeit',
    water: 'nur Wasser',
    visit: 'Besuch',
    strip: 'Letzte Mahlzeit zwischen {a} und {b} Uhr, danach nur Wasser bis {t} Uhr.',
    add: 'Analysen zur Liste hinzufügen',
    on: 'Auf der Liste',
    added: 'Die Analysen sind auf Ihrer Liste',
    copy: 'Plan kopieren',
    copied: 'Der Plan wurde kopiert',
    note: 'Allgemeine Hinweise: Die Anweisungen Ihrer Ärztin oder Ihres Arztes haben Vorrang.',
  },
});

// The tests offered as buttons, one or two of each kind of preparation; every other test is found with the search.
const COMMON = ['cbc', 'glucose', 'cholesterol', 'hba1c', 'tsh', 'vitd', 'iron', 'urinalysis', 'urine-culture', 'stool-parasites', 'prolactin', 'fsh', 'psa-total', 'ogtt', 'vaginal-swab'];
for (const id of COMMON) if (!TESTS.some((x) => x.id === id)) throw new Error(`prep-plan: unknown test "${id}"`);

/** The section with the questions, its data and its script. */
export function prepPlan(ctx) {
  const { lang } = ctx;
  const t = T[lang];
  const data = {
    t,
    // id → [short name, name, preparation, words the search knows, id in the full catalogue]
    tests: Object.fromEntries(TESTS.map((x) => [x.id, [shortName(x.id, lang), L(x.name, lang), x.prep, fold([x.name.sq, x.name.en, x.name.de, x.aka].filter(Boolean).join(' ')), CATALOGUE_LINK[x.id] ?? '']])),
    prep: Object.fromEntries(Object.entries(PREP).map(([k, v]) => [k, [L(v.short, lang), L(v.text, lang)]])),
    sat: SITE.hours[6]?.[0] ?? '',
    cat: ctx.url('analizat'),
  };
  const seg = (cls, label) => h`<span class="fast-seg fast-${cls}"><span>${esc(label)}</span></span>`;
  return h`<section class="section section-tight plan js-only" id="plani" aria-labelledby="h-plan">
    <div class="wrap">
      <div class="finder">
        ${sectionHead({ eyebrow: t.eyebrow, title: t.title, text: t.text, id: 'h-plan' })}
        <div class="finder-in">
          <form class="finder-form" data-plan novalidate>
            <fieldset class="finder-q">
              <legend><span class="finder-num" aria-hidden="true">1</span>${esc(t.q1)} <span class="finder-hint">${esc(t.q1_hint)}</span></legend>
              <p class="plan-from" data-plan-from hidden>${icon('test-tubes', { size: 16 })}<span>${esc(t.from_list)}</span></p>
              <div class="finder-chips" data-plan-chips>${COMMON.map(
                (id) => h`<label class="finder-chip"><input type="checkbox" name="a" value="${id}" /><span>${icon('check', { size: 16 })}${esc(shortName(id, lang))}</span></label>`,
              )}</div>
              <div class="plan-search">
                <label class="sr-only" for="plan-q">${esc(t.search)}</label>
                ${icon('search', { size: 18 })}
                <input id="plan-q" type="search" autocomplete="off" placeholder="${esc(t.ph)}" aria-describedby="plan-found" />
              </div>
              <div class="plan-found" id="plan-found" aria-live="polite" data-plan-found></div>
            </fieldset>
            <fieldset class="finder-q">
              <legend><span class="finder-num" aria-hidden="true">2</span>${esc(t.q2)}</legend>
              <div class="plan-time">
                <output class="plan-clock" for="plan-t" data-plan-clock>08:00</output>
                <input id="plan-t" type="range" min="450" max="600" step="30" value="480" aria-label="${esc(t.q2_label)}" aria-valuetext="08:00" />
                <span class="plan-ends" aria-hidden="true"><span>07:30</span><span>10:00</span></span>
              </div>
              <p class="finder-hint">${esc(t.q2_hint)} <span data-plan-sat></span></p>
            </fieldset>
          </form>
          <div class="finder-result plan-result" data-plan-result>
            <h3 class="finder-result-title">${esc(t.plan)}</h3>
            <p class="plan-empty" data-plan-empty>${icon('clipboard-list', { size: 22 })}<span>${esc(t.empty)}</span></p>
            <div class="fast" data-plan-fast role="img" hidden>
              <div class="fast-bar">${seg('eat', t.eat)}${seg('last', t.window)}${seg('water', t.water)}<span class="fast-pin">${icon('droplet', { size: 16 })}</span></div>
              <div class="fast-hours"><span data-fast-a></span><span data-fast-b></span><span data-fast-t></span></div>
            </div>
            <ol class="test-path plan-path" data-plan-path></ol>
            <div class="plan-actions" data-plan-actions hidden>
              <button class="btn btn-primary btn-sm" type="button" data-add-panel="" data-done="${esc(t.added)}" data-on="${esc(t.on)}">${icon('plus', { size: 16, cls: 'add-off' })}${icon('check', { size: 16, cls: 'add-on' })}<span>${esc(t.add)}</span></button>
              <button class="btn btn-outline btn-sm" type="button" data-plan-copy>${icon('copy', { size: 16 })}${esc(t.copy)}</button>
            </div>
          </div>
        </div>
        <p class="sr-only" aria-live="polite" data-plan-status></p>
        <p class="finder-note">${icon('info', { size: 16 })}<span>${esc(t.note)}</span></p>
      </div>
    </div>
    <script type="application/json" id="hp-plan">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
    <script src="${ctx.base}assets/prep.js?v=${ctx.version}" defer></script>
  </section>`;
}

/** The address of the plan with a test already chosen: `id` = a common test, or an entry of the full catalogue. */
export function planUrl(ctx, id) {
  const own = TESTS.some((x) => x.id === id) ? id : Object.keys(CATALOGUE_LINK).find((k) => CATALOGUE_LINK[k] === id);
  return `${ctx.url('pergatitja')}${own ? `?analiza=${own}` : ''}#plani`;
}
