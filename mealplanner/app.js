// Maaltijdplanner. Alle gegevens staan als losse documenten { sleutel: {v, u} },
// zodat twee apparaten elkaar alleen per onderdeel kunnen overschrijven.
const DAYS = ['Maandag','Dinsdag','Woensdag','Donderdag','Vrijdag','Zaterdag','Zondag'];
const TYPES = ['meal','soup','side','snack','dessert','drink','base'];
const T = {
  nl: { app:'Maaltijdplanner', week:'Week', shop:'Boodschappen', recipes:'Recepten', staples:'Vast', undo:'Ongedaan', add:'Toevoegen', addRecipe:'+ Recept', note:'Notitie', newWeek:'Nieuwe week', nextWeek:'Volgende week', newWeekQ:'Nieuwe week starten? Planning en vinkjes worden gewist, open extra’s blijven staan en volgende week schuift door.', search:'Zoeken…', showAll:'Toon alles', choose:'Kies een recept', close:'← Terug', cook:'Koken', edit:'Bewerken', save:'Opslaan', del:'Verwijderen', delQ:'Dit verwijderen?', checked:'Afgevinkt', empty:'Niets meer te halen.', now:'nu nodig', extra:'extra', staple:'vast', aisles:'Gangpaden', fav:'Favoriet', veg:'Vegetarisch', all:'Alle', name:'Naam', type:'Type', servings:'Personen', time:'Bereidingstijd', source:'Bron', notes:'Notities', ingredients:'Ingrediënten (één per regel, bv. 200 g bloem)', method:'Bereiding (één stap per regel)', newRecipe:'Nieuw recept', byName:'Op naam', byType:'Op type', byLast:'Laatst gepland', backup:'Back-up', export:'Exporteren', import:'Importeren', steps:'Stappen', need:'Ingrediënten', none:'Geen recepten gevonden.', route:'Looproute', newAisle:'Nieuw gangpad', local:'alleen op dit apparaat', ok:'bijgewerkt', offline:'geen verbinding', imported:'Geïmporteerd', link:'Koppellink voor een ander apparaat', copy:'Kopiëren', minutes:'min', today:'vandaag', sync:'Nu synchroniseren', intro:{week:'Kies per dag wat jullie eten en voor hoeveel personen.',shop:'Alles voor deze week, per gangpad. Tik om af te vinken.',recipes:'Zoek, kook of bewerk een recept.',staples:'Wat elke week op de lijst staat, per gangpad.'}, prevWeek:'Vorige week terug', prevWeekQ:'Planning, extra’s en vinkjes van vorige week terugzetten?', pantry:'Al in huis?', plan:'Plannen', planned:'Gepland', thisWeek:'Deze week', planHelp:'Tik op de dagen waarop je dit eet. Personen:', pantryEmpty:'Plan eerst een recept in de week. Dan staan hier de ingrediënten.', pantryHelp:'Tik aan wat jullie nog in huis hebben.', home:'in huis', photo:'Foto', removePhoto:'Foto weghalen',
    types:['Maaltijd','Soep','Bijgerecht','Snack & borrel','Gebak & dessert','Drank','Basisrecept'] },
  en: { app:'Meal planner', week:'Week', shop:'Shopping', recipes:'Recipes', staples:'Staples', undo:'Undo', add:'Add', addRecipe:'+ Recipe', note:'Note', newWeek:'New week', nextWeek:'Next week', newWeekQ:'Start a new week? The plan and ticks are cleared, open extras stay and next week moves up.', search:'Search…', showAll:'Show all', choose:'Choose a recipe', close:'← Back', cook:'Cook', edit:'Edit', save:'Save', del:'Delete', delQ:'Delete this?', checked:'Ticked off', empty:'Nothing left to buy.', now:'now needed', extra:'extra', staple:'staple', aisles:'Aisles', fav:'Favourite', veg:'Vegetarian', all:'All', name:'Name', type:'Type', servings:'Servings', time:'Time', source:'Source', notes:'Notes', ingredients:'Ingredients (one per line, e.g. 200 g flour)', method:'Method (one step per line)', newRecipe:'New recipe', byName:'By name', byType:'By type', byLast:'Last planned', backup:'Backup', export:'Export', import:'Import', steps:'Steps', need:'Ingredients', none:'No recipes found.', route:'Walking route', newAisle:'New aisle', local:'this device only', ok:'synced', offline:'offline', imported:'Imported', link:'Pairing link for another device', copy:'Copy', minutes:'min', today:'today', sync:'Sync now', intro:{week:'Pick what you eat each day and for how many people.',shop:'Everything for this week, by aisle. Tap to tick off.',recipes:'Search, cook or edit a recipe.',staples:'What is on the list every week, by aisle.'}, prevWeek:'Restore last week', prevWeekQ:'Restore last week’s plan, extras and ticks?', pantry:'Already at home?', plan:'Plan', planned:'Planned', thisWeek:'This week', planHelp:'Tap the days you will eat this. People:', pantryEmpty:'Plan a recipe first. Its ingredients will show up here.', pantryHelp:'Tap what you still have at home.', home:'at home', photo:'Photo', removePhoto:'Remove photo',
    types:['Meal','Soup','Side dish','Snacks','Baking & dessert','Drink','Base recipe'] },
  el: { app:'Πρόγραμμα γευμάτων', week:'Εβδομάδα', shop:'Ψώνια', recipes:'Συνταγές', staples:'Σταθερά', undo:'Αναίρεση', add:'Προσθήκη', addRecipe:'+ Συνταγή', note:'Σημείωση', newWeek:'Νέα εβδομάδα', nextWeek:'Επόμενη εβδομάδα', newWeekQ:'Νέα εβδομάδα; Το πρόγραμμα και τα τσεκ σβήνονται, τα ανοιχτά έξτρα μένουν και της επόμενης εβδομάδας μεταφέρονται.', search:'Αναζήτηση…', showAll:'Εμφάνιση όλων', choose:'Επιλέξτε συνταγή', close:'← Πίσω', cook:'Μαγείρεμα', edit:'Επεξεργασία', save:'Αποθήκευση', del:'Διαγραφή', delQ:'Διαγραφή;', checked:'Τσεκαρισμένα', empty:'Δεν μένει τίποτα.', now:'χρειάζεται τώρα', extra:'έξτρα', staple:'σταθερό', aisles:'Διάδρομοι', fav:'Αγαπημένο', veg:'Χορτοφαγικό', all:'Όλα', name:'Όνομα', type:'Τύπος', servings:'Άτομα', time:'Χρόνος', source:'Πηγή', notes:'Σημειώσεις', ingredients:'Υλικά (ένα ανά γραμμή)', method:'Εκτέλεση (ένα βήμα ανά γραμμή)', newRecipe:'Νέα συνταγή', byName:'Κατά όνομα', byType:'Κατά τύπο', byLast:'Τελευταία χρήση', backup:'Αντίγραφο', export:'Εξαγωγή', import:'Εισαγωγή', steps:'Βήματα', need:'Υλικά', none:'Δεν βρέθηκαν συνταγές.', route:'Διαδρομή', newAisle:'Νέος διάδρομος', local:'μόνο σε αυτή τη συσκευή', ok:'συγχρονίστηκε', offline:'χωρίς σύνδεση', imported:'Έγινε εισαγωγή', link:'Σύνδεσμος για άλλη συσκευή', copy:'Αντιγραφή', minutes:'λεπτά', today:'σήμερα', sync:'Συγχρονισμός τώρα', intro:{week:'Διαλέξτε τι θα φάτε κάθε μέρα και για πόσα άτομα.',shop:'Όλα για την εβδομάδα, ανά διάδρομο.',recipes:'Αναζήτηση, μαγείρεμα ή επεξεργασία.',staples:'Ό,τι υπάρχει στη λίστα κάθε εβδομάδα.'}, prevWeek:'Προηγούμενη εβδομάδα', prevWeekQ:'Επαναφορά προγράμματος, έξτρα και τσεκ της προηγούμενης εβδομάδας;', pantry:'Τι έχουμε ήδη', plan:'Προγραμματισμός', planned:'Προγραμματισμένο', thisWeek:'Αυτή την εβδομάδα', planHelp:'Πατήστε τις ημέρες που θα το φάτε. Άτομα:', pantryEmpty:'Προγραμματίστε πρώτα μια συνταγή.', pantryHelp:'Πατήστε ό,τι υπάρχει στο σπίτι.', home:'στο σπίτι', photo:'Φωτογραφία', removePhoto:'Αφαίρεση φωτογραφίας',
    types:['Κυρίως','Σούπα','Συνοδευτικό','Μεζέδες','Γλυκά','Ποτό','Βασική συνταγή'] }
};

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('mp-' + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem('mp-' + k, JSON.stringify(v)); }
};
// Koppelen: #k=<id van de Apps Script-implementatie>. Het adres staat dus niet in de openbare code.
const paired = location.hash.match(/k=([\w-]+)/);
if (paired && paired[1] !== store.get('key')) { store.set('key', paired[1]); store.set('since', 0); }
const KEY = store.get('key', '');
if (KEY && !paired) history.replaceState(null, '', '#k=' + KEY);

let docs = store.get('docs', {});
let dirty = new Set(store.get('dirty', []));
let lang = store.get('lang', 'nl');
let tab = 'shop';
let history_ = [];
const ui = { q: '', type: 'all', veg: false, fav: false, week: false, sort: 'name', aisleEdit: false, addNext: true, status: '' };
const $ = s => document.querySelector(s);
const t = () => T[lang];
const uid = () => Math.random().toString(36).slice(2, 10);

const val = k => docs[k]?.v ?? null;
const list = prefix => Object.keys(docs).filter(k => k.startsWith(prefix) && docs[k].v !== null).map(k => docs[k].v);
const save = () => { try { store.set('docs', docs); store.set('dirty', [...dirty]); } catch { ui.status = 'opslag vol'; } };
// changes: { sleutel: waarde | null }
function write(changes, undoable = true) {
  const before = {};
  for (const [k, v] of Object.entries(changes)) {
    before[k] = val(k);
    docs[k] = { v, u: Math.max(Date.now(), (docs[k]?.u || 0) + 1) };
    dirty.add(k);
  }
  if (undoable) history_ = [...history_, before].slice(-25);
  save(); render(); schedule(400);
}

let timer, busy = false;
function schedule(ms) { clearTimeout(timer); timer = setTimeout(sync, ms); }
async function sync() {
  if (!KEY) { ui.status = t().local; return paintStatus(); }
  if (busy) return schedule(1000);
  busy = true;
  const sent = [...dirty].map(k => ({ k, v: docs[k].v, u: docs[k].u }));
  try {
    const res = await fetch('https://script.google.com/macros/s/' + KEY + '/exec', { method: 'POST', body: JSON.stringify({ since: store.get('since', 0), changes: sent }) });
    const data = await res.json();
    sent.forEach(c => { if (docs[c.k].u === c.u) dirty.delete(c.k); });
    let changed = false;
    for (const c of data.changes) {
      if (docs[c.k] && docs[c.k].u >= c.u) continue;
      docs[c.k] = { v: c.v, u: c.u }; changed = true;
    }
    store.set('since', data.rev); save();
    ui.status = t().ok;
    if (changed && !typing()) render();
  } catch { ui.status = t().offline; }
  busy = false; paintStatus();
  if (!document.hidden) schedule(tab === 'shop' ? 6000 : 20000);
}
const typing = () => /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.id !== 'lang';
const paintStatus = () => { $('#status').textContent = ui.status; $('#status').className = ui.status === t().offline ? 'err' : ''; };
document.addEventListener('visibilitychange', () => { if (!document.hidden) { sync(); keepAwake(); } });
addEventListener('online', sync);

// Vertalingen van eerder: { tekst in kleine letters: vertaling }
function tx(text) {
  const k = String(text).trim().toLowerCase();
  for (const key in docs) if (key.startsWith('tx:' + lang + ':') && docs[key].v?.[k]) return docs[key].v[k];
  return text;
}
const recipeMap = () => new Map(list('r:').map(r => [r.id, r]));
const day = i => val('d:' + i) || { meals: [], note: '' };
const cfg = () => {
  const c = { aisleOverrides: {} };
  for (const n of ['customAisles','aisleOrder','aisleNames','hiddenAisles']) if (val('cfg:' + n)) c[n] = val('cfg:' + n);
  for (const o of list('ov:')) c.aisleOverrides[o.name] = o.aisle;
  return c;
};
const aisleLabel = a => { const n = val('cfg:aisleNames')?.[a]; return n?.[lang] || (lang === 'nl' ? a : tx(a)); };
const todayIndex = () => (new Date().getDay() + 6) % 7;

// kleine DOM-helper
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) el[k] = v;
    else if (k === 'class') el.className = v;
    else if (v !== false && v != null) { if (k in el && k !== 'list') el[k] = v; else el.setAttribute(k, v); }
  }
  el.append(...kids.flat().filter(k => k !== null && k !== false && k !== undefined));
  return el;
}
const btn = (label, onclick, cls = '') => h('button', { type: 'button', class: cls, onclick }, label);
const stepper = (n, set) => h('span', { class: 'step' }, btn('−', () => set(Math.max(1, n - 1))), h('span', {}, String(n)), btn('+', () => set(n + 1)));

/* ---------- Week ---------- */
function weekView() {
  const recipes = recipeMap();
  const cards = DAYS.map((name, i) => {
    const d = day(i), meals = d.meals.filter(m => recipes.has(m.rid));
    const setDay = patch => write({ ['d:' + i]: { ...d, meals, ...patch } });
    const date = new Intl.DateTimeFormat(lang, { weekday: 'long' }).format(new Date(2024, 0, 1 + i));
    const first = meals[0] && (val('ph:' + meals[0].rid) || 'img/geen.jpg');
    return h('section', { class: 'card' + (i === todayIndex() ? ' today' : '') },
      h('img', { class: first ? 'photo' : 'photo day', src: first || `img/day${lang === 'nl' ? '-nl' : ''}-${i}.jpg`, alt: first ? '' : t().addRecipe, onclick: first ? null : () => openPicker(i) }),
      h('h2', { class: !first && lang === 'nl' ? 'sr' : '' }, date[0].toUpperCase() + date.slice(1), i === todayIndex() ? h('span', { class: 'muted' }, ' · ' + t().today) : null),
      meals.map((m, j) => h('div', { class: 'meal' },
        btn(tx(recipes.get(m.rid).name), () => openCook(m.rid, m.people), 'name'),
        stepper(m.people, n => setDay({ meals: meals.map((x, y) => y === j ? { ...x, people: n } : x) })),
        btn('✕', () => setDay({ meals: meals.filter((_, y) => y !== j) }), 'ghost'))),
      h('div', { class: 'row' }, btn(t().addRecipe, () => openPicker(i)),
        h('input', { class: 'grow', value: d.note, placeholder: t().note, style: 'width:auto', onchange: e => setDay({ note: e.target.value }) })));
  });
  return [h('div', { class: 'row bar' }, btn(t().pantry, openPantry), h('span', { class: 'grow' }), val('prev') ? btn(t().prevWeek, prevWeek) : null, btn(t().newWeek, newWeek)), h('div', { class: 'grid' }, cards)];
}
// Losse boodschappen: x: is deze week, xn: is volgende week.
const keys = prefix => Object.keys(docs).filter(k => k.startsWith(prefix) && docs[k].v !== null);
const lineKey = e => computeList([], new Map(), [], [e])[0].key;
// Zelfde product al aanwezig: aantallen optellen in de eenheid die er al stond.
const merged = (a, b) => a ? { ...a, qty: nice(a.qty + b.qty * unitInfo(b.unit)[1] / unitInfo(a.unit)[1]) } : b;
function moveExtras(names, from, to) {
  const changes = {};
  for (const n of names) {
    const e = val(from + n);
    if (!e) continue;
    changes[to + n] = merged(val(to + n), e);
    changes[from + n] = null;
    if (to === 'x:' && val('c:' + lineKey(e))) changes['c:' + lineKey(e)] = null;
  }
  write(changes);
}
function newWeek() {
  if (!confirm(t().newWeekQ)) return;
  const changes = {};
  const days = DAYS.map((_, i) => day(i));
  const ticks = keys('c:'), next = keys('xn:');
  // Bewaren wat deze knop verandert, voor "Vorige week terug".
  if (days.some(d => d.meals.length) || ticks.length || next.length) {
    const snap = {};
    for (const k of [...keys('x:'), ...next]) { const n = k.slice(k.indexOf(':') + 1); snap['x:' + n] = val('x:' + n); snap['xn:' + n] = val('xn:' + n); }
    for (const k of ticks) snap[k] = val(k);
    changes.prev = days; changes.prevx = snap;
  }
  for (const k of keys('x:')) if (val('c:' + lineKey(val(k)))) changes[k] = null;
  for (const k of next) { const x = 'x:' + k.slice(3); changes[x] = merged(changes[x] === null ? null : val(x), val(k)); changes[k] = null; }
  for (const k of ticks) changes[k] = null;
  DAYS.forEach((_, i) => changes['d:' + i] = { meals: [], note: '' });
  write(changes);
}
function prevWeek() {
  if (!confirm(t().prevWeekQ)) return;
  const snap = val('prevx');
  const changes = Object.fromEntries(val('prev').map((d, i) => ['d:' + i, d]));
  if (snap) { for (const k of keys('c:')) changes[k] = null; Object.assign(changes, snap); }
  write(changes);
}
// Voor het winkelen aangeven wat er nog in huis is; kruiden en olie staan bovenaan.
function openPantry() {
  const c = cfg(), first = a => a === 'Kruiden, sauzen & olie' ? 0 : a === 'Pasta, rijst & conserven' ? 1 : 2;
  const items = computeList(list('s:'), recipeMap(), DAYS.map((_, i) => day(i)), []).filter(i => i.need)
    .sort((a, b) => first(aisleFor(a.name, c)) - first(aisleFor(b.name, c)) || a.name.localeCompare(b.name, 'nl'));
  overlay(h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, t().pantry), btn(t().close, closeOverlay, 'primary')),
    h('p', { class: 'muted' }, items.length ? t().pantryHelp : t().pantryEmpty),
    items.length ? h('section', { class: 'card' }, items.map(it => {
      const done = !!val('c:' + it.key);
      return h('div', { class: 'item' + (done ? ' done' : ''), onclick: () => { write({ ['c:' + it.key]: done ? null : { base: it.base, home: true } }); openPantry(); } },
        h('span', { class: 'box' }, done ? '✓' : ''), h('span', { class: 'what' }, h('strong', {}, [it.qty || '', tx(it.unit)].join(' ').trim()), ' ' + tx(it.name)));
    })) : null);
}
function openPicker(i) {
  let q = '', all = false;
  const results = h('div');
  const fill = () => {
    const found = list('r:').filter(r => (all || q || ['meal','soup'].includes(r.type)) && matches(r, q))
      .sort((a, b) => (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || a.name.localeCompare(b.name, 'nl'));
    results.replaceChildren(...TYPES.flatMap((type, n) => {
      const group = found.filter(r => r.type === type);
      return group.length ? [h('h3', { style: 'margin-top:16px' }, t().types[n]), h('div', { class: 'grid' }, group.map(r => btn((r.fav ? '★ ' : '') + tx(r.name) + (r.lastPlanned ? ' · ' + r.lastPlanned.slice(8) + '/' + r.lastPlanned.slice(5, 7) : ''), () => {
        const d = day(i);
        const people = ['meal','soup','side'].includes(r.type) ? (d.meals.at(-1)?.people || 6) : r.baseServings;
        closeOverlay();
        write({ ['d:' + i]: { ...d, meals: [...d.meals, { rid: r.id, people }] }, ['r:' + r.id]: { ...r, lastPlanned: new Date().toISOString().slice(0, 10) } });
      })))] : [];
    }));
    if (!found.length) results.replaceChildren(h('p', { class: 'muted' }, t().none));
  };
  overlay(h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, t().choose), btn(t().close, closeOverlay)),
    h('div', { class: 'row bar' }, h('input', { class: 'grow', placeholder: t().search, oninput: e => { q = e.target.value; fill(); } }),
      h('button', { type: 'button', onclick: e => { all = !all; e.target.classList.toggle('on', all); fill(); } }, t().showAll)),
    results);
  fill();
}
const isPlanned = id => DAYS.some((_, i) => day(i).meals.some(m => m.rid === id));
// "Gepland: dinsdag, donderdag" op de receptkaart; niets als het recept deze week niet gepland is.
function plannedText(id) {
  const days = DAYS.map((_, i) => i).filter(i => day(i).meals.some(m => m.rid === id))
    .map(i => new Intl.DateTimeFormat(lang, { weekday: 'long' }).format(new Date(2024, 0, 1 + i)));
  return days.length ? h('p', { class: 'planned' }, `✓ ${t().planned}: ${days.join(', ')}`) : null;
}
function openPlan(id, people) {
  const r = recipeMap().get(id);
  if (!r) return;
  const shared = ['meal', 'soup', 'side'].includes(r.type);
  const count = people || (shared ? 6 : r.baseServings);
  const rows = DAYS.map((_, i) => {
    const d = day(i), on = d.meals.some(m => m.rid === id);
    const date = new Intl.DateTimeFormat(lang, { weekday: 'long' }).format(new Date(2024, 0, 1 + i));
    const other = d.meals.filter(m => m.rid !== id && recipeMap().has(m.rid)).map(m => tx(recipeMap().get(m.rid).name)).join(', ');
    const name = date[0].toUpperCase() + date.slice(1);
    const pick = btn([
      h('img', { class: 'photo day', src: `img/day${lang === 'nl' ? '-nl' : ''}-${i}.jpg`, alt: name }),
      h('span', {}, [on ? '✓' : '', lang === 'nl' ? '' : name, other].filter(Boolean).join(' '))
    ], () => {
      const meals = on ? d.meals.filter(m => m.rid !== id) : [...d.meals, { rid: id, people: count }];
      write({ ['d:' + i]: { ...d, meals }, ...(on ? {} : { ['r:' + id]: { ...r, lastPlanned: new Date().toISOString().slice(0, 10) } }) });
      openPlan(id, count);
    }, on ? 'day on' : 'day');
    pick.setAttribute('aria-pressed', on);
    return pick;
  });
  overlay(h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, tx(r.name)), btn(t().close, closeOverlay)),
    h('div', { class: 'row bar' }, h('span', { class: 'grow muted' }, t().planHelp), stepper(count, n => openPlan(id, n))),
    h('div', { class: 'days' }, rows));
}
const matches = (r, q) => !q || norm(r.name + ' ' + tx(r.name) + ' ' + r.ingredients.map(i => i.name).join(' ')).includes(norm(q));

/* ---------- Boodschappen ---------- */
function shopView() {
  const items = computeList(list('s:'), recipeMap(), DAYS.map((_, i) => day(i)), list('x:'));
  const c = cfg();
  const done = [], open = [];
  for (const it of items) if (it.base > 0) (val('c:' + it.key) ? done : open).push(it);
  const groups = new Map(allAisles(c).map(a => [a, []]));
  open.forEach(it => groups.get(aisleFor(it.name, c))?.push(it));

  const line = (it, isDone) => {
    const mark = val('c:' + it.key);
    const more = isDone && it.base > mark.base * 1.01;
    const from = it.from.map(f => f === '@staple' ? t().staple : f === '@extra' ? t().extra : tx(f)).join(' · ');
    return h('div', { class: 'item' + (isDone ? ' done' : ''), onclick: () => write({ ['c:' + it.key]: isDone ? null : { base: it.base } }) },
      h('span', { class: 'box' }, isDone ? '✓' : ''),
      h('span', { class: 'what' }, h('strong', {}, [it.qty || '', tx(it.unit)].join(' ').trim()), ' ' + tx(it.name),
        !more && !mark?.home && it.from.every(f => f === '@staple') ? null : h('div', { class: 'muted' }, more ? `${t().now}: ${it.qty} ${tx(it.unit)}` : mark?.home ? t().home : from)),
      !isDone && it.extra && !ui.aisleEdit ? btn(t().nextWeek + ' →', e => { e.stopPropagation(); ui.showNext = true; moveExtras(keys('x:').filter(k => lineKey(val(k)) === it.key).map(k => k.slice(2)), 'x:', 'xn:'); }, 'ghost move') : null,
      ui.aisleEdit && !isDone ? h('select', { value: aisleFor(it.name, c), style: 'max-width:46%', onclick: e => e.stopPropagation(), onchange: e => write({ ['ov:' + norm(it.name)]: { name: norm(it.name), aisle: e.target.value } }) },
        allAisles(c).map(a => h('option', { value: a, selected: a === aisleFor(it.name, c) }, aisleLabel(a)))) : null);
  };
  const add = e => {
    e.preventDefault();
    const m = parseLine(e.target.elements.namedItem('item').value);
    if (!m) return;
    const key = norm(m.name) + '|' + unitInfo(m.unit)[0];
    e.target.reset(); document.activeElement.blur();
    const item = { name: m.name, qty: m.qty || 1, unit: m.unit, lang };
    if (ui.addNext) { ui.showNext = true; write({ ['xn:' + key]: item }); }
    else write({ ['x:' + key]: item, ['c:' + key]: null });
  };
  const next = keys('xn:').sort((a, b) => val(a).name.localeCompare(val(b).name, 'nl'));
  const later = k => {
    const [it] = computeList([], new Map(), [], [val(k)]);
    return h('div', { class: 'meal' },
      h('span', { class: 'name' }, h('strong', {}, [it.qty || '', tx(it.unit)].join(' ').trim()), ' ' + tx(it.name)),
      btn('← ' + t().thisWeek, () => moveExtras([k.slice(3)], 'xn:', 'x:'), 'ghost move'),
      btn('✕', () => write({ [k]: null }), 'ghost move'));
  };
  return [
    h('form', { class: 'row bar', onsubmit: add }, h('input', { class: 'grow', name: 'item', placeholder: t().add + '… (2 pak melk)', style: 'width:auto', autocomplete: 'off' }), h('button', { class: 'primary' }, '+'),
      h('select', { 'aria-label': t().nextWeek, onchange: e => { ui.addNext = e.target.value === 'next'; e.target.blur(); } },
        h('option', { value: 'this', selected: !ui.addNext }, t().thisWeek), h('option', { value: 'next', selected: !!ui.addNext }, t().nextWeek)),
      btn(t().aisles, () => { ui.aisleEdit = !ui.aisleEdit; render(); }, ui.aisleEdit ? 'on' : '')),
    open.length ? [...groups].filter(([, g]) => g.length).map(([a, g]) => h('section', { class: 'card' }, h('h2', {}, aisleLabel(a), h('span', { class: 'muted' }, ' ' + g.length)), g.sort((x, y) => x.name.localeCompare(y.name, 'nl')).map(it => line(it, false)))) : h('p', { class: 'muted' }, t().empty),
    done.length ? h('details', { class: 'card', open: ui.showDone, ontoggle: e => ui.showDone = e.target.open }, h('summary', {}, `${t().checked} (${done.length})`), done.map(it => line(it, true))) : null,
    next.length ? h('details', { class: 'card', open: ui.showNext, ontoggle: e => ui.showNext = e.target.open }, h('summary', {}, `${t().nextWeek} (${next.length})`), next.map(later)) : null
  ];
}

/* ---------- Recepten ---------- */
const QTY_UNITS = 'st|g|kg|ml|cl|dl|l|el|tl|teen|blik|bos|takje|snuf|pak|pakje|zak|zakje|rol|handvol|krop|snee|pot|fles|doos|pack|pc';
function parseLine(text) {
  const s = text.trim().replace(/^(\d+),(?=\d)/, '$1.'); // alleen een decimale komma in het aantal
  if (!s) return null;
  const m = s.match(new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*(?:(${QTY_UNITS})\\b)?\\s*(.+)$`, 'i'));
  return m ? { qty: Number(m[1]), unit: (m[2] || '').toLowerCase(), name: m[3] } : { qty: 0, unit: '', name: s };
}
function recipesView() {
  const grid = h('div', { class: 'grid' });
  const all = list('r:');
  const fill = () => {
    const found = all.filter(r => matches(r, ui.q) && (ui.type === 'all' || r.type === ui.type) && (!ui.veg || r.veg) && (!ui.fav || r.fav) && (!ui.week || isPlanned(r.id)));
    found.sort((a, b) => (ui.sort === 'type' ? TYPES.indexOf(a.type) - TYPES.indexOf(b.type) : ui.sort === 'last' ? (b.lastPlanned || '').localeCompare(a.lastPlanned || '') : 0) || a.name.localeCompare(b.name, 'nl'));
    grid.replaceChildren(...found.map(r => h('article', { class: 'card' },
      h('img', { class: 'photo', src: val('ph:' + r.id) || 'img/geen.jpg', alt: '', loading: 'lazy' }),
      h('div', { class: 'row' }, h('h2', { class: 'grow' }, tx(r.name)), btn(r.fav ? '★' : '☆', () => write({ ['r:' + r.id]: { ...r, fav: !r.fav } }), 'ghost')),
      h('p', {}, h('span', { class: 'chip' }, t().types[TYPES.indexOf(r.type)]), ' ', r.veg ? h('span', { class: 'chip' }, t().veg) : null, ' ', r.time ? h('span', { class: 'chip' }, r.time) : null),
      plannedText(r.id),
      h('div', { class: 'row' }, btn(t().plan, () => openPlan(r.id)), btn(t().cook, () => openCook(r.id, r.baseServings), 'primary'), btn(t().edit, () => openEdit(r))))));
  };
  const toggle = (label, key) => btn(label, () => { ui[key] = !ui[key]; render(); }, ui[key] ? 'on' : '');
  const chip = (type, label, n) => btn(`${label} ${n}`, () => { ui.type = type; render(); }, ui.type === type ? 'on' : '');
  fill();
  return [
    h('div', { class: 'row bar' }, h('input', { class: 'grow', style: 'width:auto', placeholder: t().search, value: ui.q, oninput: e => { ui.q = e.target.value; fill(); } }),
      h('select', { onchange: e => { ui.sort = e.target.value; fill(); } }, [['name', t().byName], ['type', t().byType], ['last', t().byLast]].map(([v, l]) => h('option', { value: v, selected: ui.sort === v }, l))),
      btn(t().newRecipe, () => openEdit(null), 'primary')),
    h('div', { class: 'row bar' }, chip('all', t().all, all.length), TYPES.map((type, i) => chip(type, t().types[i], all.filter(r => r.type === type).length)), toggle(t().veg, 'veg'), toggle('★ ' + t().fav, 'fav'), toggle(t().thisWeek, 'week')),
    grid
  ];
}
function openEdit(r) {
  const base = r || { id: uid(), name: '', type: 'meal', veg: true, baseServings: 4, ingredients: [], method: '' };
  const field = (label, el) => h('label', {}, label, el);
  const lines = base.ingredients.map(i => [i.qty || '', i.unit, i.name].filter(Boolean).join(' ')).join('\n');
  const submit = e => {
    e.preventDefault();
    const f = e.target.elements;
    const next = { ...base, lang: base.lang || (r ? 'nl' : lang), name: f.name.value.trim(), type: f.type.value, veg: f.veg.checked, baseServings: Number(f.servings.value) || 4, time: f.time.value.trim(), source: f.source.value.trim(), notes: f.notes.value.trim(), ingredients: f.ingredients.value.split('\n').map(parseLine).filter(Boolean), method: f.method.value.trim() };
    if (!next.name) return;
    closeOverlay();
    write(photo === undefined ? { ['r:' + next.id]: next } : { ['r:' + next.id]: next, ['ph:' + next.id]: photo });
  };
  let photo;
  const preview = h('img', { class: 'photo', alt: '', src: val('ph:' + base.id) || '', hidden: !val('ph:' + base.id) });
  const pick = async e => { const f = e.target.files[0]; if (!f) return; photo = await shrink(f); preview.src = photo; preview.hidden = false; };
  overlay(h('form', { onsubmit: submit },
    h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, r ? t().edit : t().newRecipe), btn(t().close, closeOverlay), h('button', { class: 'primary' }, t().save)),
    field(t().name, h('input', { name: 'name', value: base.name, required: true })),
    field(t().type, h('select', { name: 'type' }, TYPES.map((v, i) => h('option', { value: v, selected: base.type === v }, t().types[i])))),
    h('label', {}, h('input', { type: 'checkbox', name: 'veg', checked: base.veg, style: 'width:auto;min-height:0' }), ' ' + t().veg),
    preview,
    field(t().photo, h('input', { type: 'file', accept: 'image/*', onchange: pick })),
    val('ph:' + base.id) ? btn(t().removePhoto, () => { photo = null; preview.hidden = true; }) : null,
    field(t().servings, h('input', { name: 'servings', type: 'number', min: 1, value: base.baseServings })),
    field(t().time, h('input', { name: 'time', value: base.time || '' })),
    field(t().ingredients, h('textarea', { name: 'ingredients', value: lines })),
    field(t().method, h('textarea', { name: 'method', value: base.method || '' })),
    field(t().notes, h('textarea', { name: 'notes', value: base.notes || '' })),
    field(t().source, h('input', { name: 'source', value: base.source || '' })),
    r ? btn(t().del, () => { if (confirm(t().delQ)) { closeOverlay(); write({ ['r:' + r.id]: null }); } }) : null));
}

// Verkleinen zodat een foto in een cel van de Sheet past (max 50.000 tekens).
async function shrink(file) {
  const img = await createImageBitmap(file);
  for (let size = 560; ; size *= 0.8) {
    const k = Math.min(1, size / Math.max(img.width, img.height));
    const c = h('canvas', { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const url = c.toDataURL('image/jpeg', 0.7);
    if (url.length < 40000) return url;
  }
}

/* ---------- Kookstand ---------- */
let wake = null, cooking = false;
// Scherm aan tijdens het koken en op het boodschappentabblad.
let waking = false;
async function keepAwake() {
  if (!cooking && tab !== 'shop') { wake?.release(); wake = null; return; }
  if (waking || !navigator.wakeLock || (wake && !wake.released)) return;
  waking = true;
  try { wake = await navigator.wakeLock.request('screen'); } catch {}
  waking = false;
  if (!cooking && tab !== 'shop') keepAwake();
}
const ticks = new Set();
function openCook(id, people) {
  const r = val('r:' + id);
  if (!r) return;
  cooking = true; keepAwake();
  const factor = people / (r.baseServings || 1);
  const tick = (key, ...kids) => h('div', { class: 'tick' + (ticks.has(key) ? ' done' : ''), onclick: e => { ticks.has(key) ? ticks.delete(key) : ticks.add(key); e.currentTarget.classList.toggle('done'); } }, ...kids);
  const translated = tx(r.method || '').split('\n').filter(s => s.trim());
  overlay(h('div', { class: 'cook' },
    h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, tx(r.name)), stepper(people, n => openCook(id, n)), btn(t().edit, () => openEdit(r)), btn(t().close, closeOverlay, 'primary')),
    val('ph:' + id) ? h('img', { class: 'photo big', src: val('ph:' + id), alt: '' }) : null,
    r.time ? h('p', { class: 'muted' }, r.time) : null,
    r.notes ? h('p', { class: 'card' }, r.notes) : null,
    h('div', { class: 'cols' },
      h('section', {}, h('h3', {}, t().need), r.ingredients.map((i, n) => tick(id + 'i' + n, h('strong', {}, [cookQty(i.qty * factor), tx(i.unit)].join(' ').trim()), ' ' + tx(i.name)))),
      h('section', {}, h('h3', {}, t().steps), translated.map((s, n) => tick(id + 's' + n, s, h('div', {}, timers(s)))))),
    r.source ? h('p', {}, h('a', { href: /^https?:/.test(r.source) ? r.source : '#', target: '_blank', rel: 'noopener' }, t().source)) : null));
}
// Knoppen voor elke tijd die in een stap staat ("40 minuten").
function timers(step) {
  return [...step.matchAll(/(\d+)(?:\s*(?:à|tot|-|–)\s*(\d+))?\s*(min|uur|uren|hours?|λεπτ|ώρ)/gi)].map(m => {
    const total = Number(m[1]) * (/^(uur|uren|hour|ώρ)/i.test(m[3]) ? 3600 : 60);
    let left = total, handle = null;
    const label = () => `⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    const b = btn(label(), e => {
      e.stopPropagation(); audio ||= new AudioContext(); audio.resume();
      if (handle) { clearInterval(handle); handle = null; b.classList.remove('on'); left = total; b.textContent = label(); return; }
      const end = Date.now() + left * 1000; b.classList.add('on');
      handle = setInterval(() => {
        left = Math.max(0, Math.round((end - Date.now()) / 1000)); b.textContent = label();
        if (!left) { clearInterval(handle); beep(); alert(step); }
      }, 500);
    }, 'timer');
    return b;
  });
}
let audio;
function beep() { for (let i = 0; i < 3; i++) { const o = audio.createOscillator(); o.connect(audio.destination); o.frequency.value = 880; o.start(audio.currentTime + i * 0.5); o.stop(audio.currentTime + i * 0.5 + 0.3); } }

function overlay(...kids) { const o = $('#overlay'); const y = o.hidden ? 0 : o.scrollTop; o.replaceChildren(h('div', {}, ...kids)); if (o.hidden) history.pushState({ overlay: true }, ''); o.hidden = false; o.scrollTop = y; document.body.style.overflow = 'hidden'; }
function hideOverlay() { $('#overlay').hidden = true; $('#overlay').replaceChildren(); document.body.style.overflow = ''; cooking = false; keepAwake(); }
// Eén geschiedenisstap per geopend scherm, zodat de terugknop van browser of telefoon het sluit.
function closeOverlay() { hideOverlay(); if (history.state?.overlay) history.back(); }
addEventListener('popstate', () => { if (!$('#overlay').hidden) { hideOverlay(); render(); } });

/* ---------- Vaste boodschappen, looproute, back-up ---------- */
function staplesView() {
  const c = cfg(), aisles = allAisles(c);
  const add = e => {
    e.preventDefault();
    const m = parseLine(e.target.elements.namedItem('item').value);
    if (!m) return;
    const id = 's-' + uid();
    document.activeElement.blur();
    write({ ['s:' + id]: { id, name: m.name, target: m.qty || 1, unit: m.unit, lang } });
  };
  const staples = list('s:').sort((a, b) => a.name.localeCompare(b.name, 'nl'));
  const move = (i, by) => { const next = [...aisles]; [next[i], next[i + by]] = [next[i + by], next[i]]; write({ 'cfg:aisleOrder': next }); };
  return [
    h('form', { class: 'row bar', onsubmit: add }, h('input', { class: 'grow', style: 'width:auto', name: 'item', placeholder: t().add + '… (2 pak melk)', autocomplete: 'off' }), h('button', { class: 'primary' }, '+')),
    h('div', { class: 'grid bar' }, aisles.map(a => {
      const group = staples.filter(s => aisleFor(s.name, c) === a);
      return group.length ? h('section', { class: 'card' }, h('h2', {}, aisleLabel(a)), group.map(s => h('div', { class: 'meal' }, h('span', { class: 'name' }, tx(s.name)),
        stepper(s.target, n => write({ ['s:' + s.id]: { ...s, target: n } })), h('span', { class: 'muted unit' }, tx(s.unit)), btn('✕', () => write({ ['s:' + s.id]: null }), 'ghost')))) : null;
    }).filter(Boolean)),
    h('details', { class: 'card', open: ui.showRoute, ontoggle: e => ui.showRoute = e.target.open }, h('summary', {}, t().route),
      aisles.map((a, i) => h('div', { class: 'meal' }, h('span', { class: 'name' }, aisleLabel(a)), h('button', { onclick: () => move(i, -1), disabled: !i }, '↑'), h('button', { onclick: () => move(i, 1), disabled: i === aisles.length - 1 }, '↓'))),
      btn(t().newAisle, () => { const n = prompt(t().newAisle); if (n?.trim()) write({ 'cfg:customAisles': [...(val('cfg:customAisles') || []), n.trim()] }); }))
  ];
}
function openBackup() {
  overlay(h('div', { class: 'row bar' }, h('h2', { class: 'grow' }, t().backup), btn(t().close, closeOverlay)),
    h('div', { class: 'row bar' }, btn(t().export, exportData),
      h('label', { style: 'margin:0' }, t().import + ' ', h('input', { type: 'file', accept: '.json', onchange: importData }))),
    KEY ? h('div', { class: 'row' }, h('span', { class: 'muted' }, t().link), btn(t().copy, () => navigator.clipboard.writeText(location.href))) : null);
}
function exportData() {
  const data = { docs: Object.fromEntries(Object.entries(docs).filter(([, d]) => d.v !== null).map(([k, d]) => [k, d.v])) };
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' })), download: `maaltijdplanner-${new Date().toISOString().slice(0, 10)}.json` });
  a.click();
}
// Leest een eigen export, of het startbestand met recipes, staples, config en translations.
function toChanges(data) {
  if (data.docs) return data.docs;
  const out = {};
  data.recipes.forEach(r => out['r:' + r.id] = r);
  data.staples.forEach(s => out['s:' + s.id] = s);
  data.days.forEach((d, i) => out['d:' + i] = { meals: d.recipeId ? [{ rid: d.recipeId, people: d.people }] : [], note: d.note || '' });
  (data.extras || []).forEach(e => out['x:' + norm(e.name) + '|' + unitInfo(e.unit)[0]] = { name: e.name, qty: e.qty, unit: e.unit });
  for (const n of ['customAisles','aisleOrder','aisleNames','hiddenAisles']) if (data.config?.[n]) out['cfg:' + n] = data.config[n];
  for (const [name, aisle] of Object.entries(data.config?.aisleOverrides || {})) out['ov:' + norm(name)] = { name: norm(name), aisle };
  // in stukken: een cel in de Sheet kan niet meer dan 50.000 tekens bevatten
  for (const code of ['en','el']) {
    const entries = Object.entries(data.translations?.[code] || {});
    for (let i = 0; i < entries.length; i += 60) out[`tx:${code}:${i / 60}`] = Object.fromEntries(entries.slice(i, i + 60));
  }
  return out;
}
async function importData(e) {
  const file = e.target.files[0];
  if (!file) return;
  write(toChanges(JSON.parse(await file.text())), false);
  alert(t().imported);
}

/* ---------- Opbouw ---------- */
const ICONS = {
  backup: 'M12 4v11M8 11l4 4 4-4M5 20h14',
  week: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  shop: 'M3 9h18l-2 11H5zM8 9l4-6 4 6',
  recipes: 'M12 6c-2-2-5-2-9-1v14c4-1 7-1 9 1 2-2 5-2 9-1V5c-4-1-7-1-9 1zM12 6v14',
  staples: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
  sync: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
  chef: 'M7 14a4 4 0 1 1 1-8 4 4 0 0 1 8 0 4 4 0 1 1 1 8v6H7zM7 17h10'
};
function icon(name) {
  const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'), path = document.createElementNS(ns, 'path');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('class', 'icon'); path.setAttribute('d', ICONS[name]); svg.append(path);
  return svg;
}
const pageHead = () => h('div', { class: 'pagehead' }, h('h1', {}, icon(tab), t()[tab]), h('p', { class: 'muted' }, t().intro[tab]));
const VIEWS = { shop: shopView, staples: staplesView, recipes: recipesView, week: weekView };
function render() {
  document.documentElement.lang = lang;
  $('#logo').replaceChildren(icon('chef'));
  $('#sync').replaceChildren(icon('sync'));
  $('#backup').replaceChildren(icon('backup'));
  $('#backup').title = t().backup;
  $('#backup').setAttribute('aria-label', t().backup);
  $('#sync').title = t().sync;
  $('#title').textContent = t().app;
  $('#undo').replaceChildren('↶ ', h('span', {}, t().undo));
  $('#undo').disabled = !history_.length;
  $('#lang').value = lang;
  $('#nav').replaceChildren(...Object.keys(VIEWS).map(k => h('button', { type: 'button', class: tab === k ? 'on' : '', onclick: () => { tab = k; ui.addNext = true; render(); scrollTo(0, 0); sync(); } }, icon(k), h('span', {}, t()[k]))));
  const y = scrollY;
  document.body.dataset.tab = tab;
  $('#main').replaceChildren(pageHead(), ...VIEWS[tab]().flat().filter(Boolean));
  keepAwake();
  scrollTo(0, y);
  paintStatus();
}
$('#undo').onclick = () => { const prev = history_.pop(); if (prev) write(prev, false); };
$('#backup').onclick = openBackup;
$('#sync').onclick = async () => { $('#sync').classList.add('spin'); await sync(); setTimeout(() => $('#sync').classList.remove('spin'), 600); };
$('#lang').onchange = e => { lang = e.target.value; store.set('lang', lang); render(); };
addEventListener('hashchange', () => location.reload());
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
render();
sync();
