// Pure functies: eenheden, gangpaden, boodschappenlijst.
const AISLES = ['Groente & fruit','Brood & bakkerij','Zuivel & eieren','Vlees, vis & vega','Kaas & vleeswaren','Pasta, rijst & conserven','Kruiden, sauzen & olie','Ontbijt, beleg & koffie','Diepvries','Dranken','Snacks & zoet','Persoonlijke verzorging','Huishouden & verzorging','Overig'];
const RULES = [
  ['Diepvries', /diepvries|bevroren|ijsblok|ijsje|\bijs\b|friet|frites|ijstaart/],
  ['Persoonlijke verzorging', /shampoo|douchegel|zeep|tandpasta|tandenborstel|deodorant|scheer|maandverband|tampon|zonnebrand|luiers/],
  ['Kruiden, sauzen & olie', /olie\b|olijfolie|azijn|bouillon|poeder|puree|extract|saus|mosterd/],
  ['Groente & fruit', /\bui\b|uien|lente-ui|knoflook|tomaat|tomaten|paprika|broccoli|bloemkool|wortel|\bsla\b|spinazie|courgette|aubergine|champignon|prei|aardappel|krieltjes|banaan|banan|appel(?!moes)|citroen|limoen|sinaasappel(?!sap)|avocado|komkommer|groente|bladgroen|fruit|peen|sperzie|gember|peterselie|basilicum|munt|dille|tijm|koriander|venkel|snijbiet|pompoen|jalap|selderij/],
  ['Brood & bakkerij', /brood|bagel|croissant|wraps?|tortilla|pita|beschuit|crackers?|deeg/],
  ['Zuivel & eieren', /melk|yoghurt|kwark|room|boter(?!ham)|margarine|\bei\b|eieren|vla|fra[iî]che/],
  ['Vlees, vis & vega', /tofu|tempeh|vega|burger|kip|vis\b/],
  ['Kaas & vleeswaren', /kaas|parmezaan|mozzarella|feta|ricotta|boursin/],
  ['Pasta, rijst & conserven', /pasta|penne|spaghetti|macaroni|noedel|cannelloni|rijst|couscous|quinoa|bonen|kikkererwt|linzen|blik|passata|kokosmelk|meel|bloem\b/],
  ['Kruiden, sauzen & olie', /ketchup|mayo|pesto|kruid|zout|peper|komijn|kerrie|sambal|honing|moes|tahin|oregano|kaneel|nootmuskaat|laurier|vanille|gist|bakpoeder|soda|cacao|kruidnagel/],
  ['Ontbijt, beleg & koffie', /koffie|thee|muesli|granola|havermout|hagelslag|pindakaas|jam|suiker|beleg/],
  ['Dranken', /water|sap|cola|frisdrank|bier|wijn|limonade|drank|raki|tsipouro|kirsch/],
  ['Snacks & zoet', /chips|koek|chocola|snoep|noten|cashew|pecan|walno|pijnboom|dadel|kokos|nougatine|schuim/],
  ['Huishouden & verzorging', /wc-papier|toiletpapier|keukenrol|afwas|wasmiddel|schoonmaak|vuilniszak|folie|bakpapier|spons|batterij|kaars/]
];
const norm = s => String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// familie en factor naar de basiseenheid
const UNITS = { tl:['vol',5], tsp:['vol',5], theelepel:['vol',5], el:['vol',15], tbsp:['vol',15], eetlepel:['vol',15], ml:['vol',1], cl:['vol',10], dl:['vol',100], l:['vol',1000], liter:['vol',1000], g:['g',1], gram:['g',1], kg:['g',1000] };
const SAME = { '':'st', pc:'st', pcs:'st', stuk:'st', stuks:'st', piece:'st', pieces:'st', pack:'pak', packs:'pak', pakje:'pak', packet:'pak', can:'blik', tin:'blik', blikje:'blik', cloves:'teen', clove:'teen', tenen:'teen', bottle:'fles', jar:'pot', bunch:'bos', bosje:'bos', bag:'zak', box:'doos', roll:'rol', slice:'snee' };
function unitInfo(u) { const k = String(u || '').trim().toLowerCase(); return UNITS[k] || [SAME[k] || k || 'st', 1]; }

const up = (n, step) => Math.ceil(n / step - 1e-6) * step;
const nice = n => Math.round(n * 100) / 100;
// Hoeveelheid voor de winkel: naar boven op bruikbare eenheden.
function shopQty(base, fam, spoonsOnly) {
  if (!base) return { qty: 0, unit: '' };
  if (fam === 'g') return base >= 1000 ? { qty: nice(up(base, 100) / 1000), unit: 'kg' } : { qty: up(base, base < 20 ? 1 : 5), unit: 'g' };
  if (fam === 'vol') {
    if (spoonsOnly && base < 15) return { qty: up(base / 5, 0.5), unit: 'tl' };
    if (spoonsOnly) return { qty: up(base / 15, 0.5), unit: 'el' };
    return base >= 1000 ? { qty: nice(up(base, 100) / 1000), unit: 'l' } : { qty: up(base, base < 20 ? 1 : 5), unit: 'ml' };
  }
  return { qty: up(base, 1), unit: fam };
}
// Hoeveelheid in een recept, geschaald, zonder naar boven af te ronden.
function cookQty(q) { if (!q) return ''; if (q >= 20) return String(Math.round(q)); const r = Math.round(q * 4) / 4 || nice(q); const w = Math.floor(r); const f = { 0.25:'¼', 0.5:'½', 0.75:'¾' }[nice(r - w)]; return f ? (w || '') + f : String(r); }

const SKIP = /^(heet |lauw )?water$/;
const PANTRY = /^(zout|zeezout|peper|oregano)$/;
// Zelfde product in twee eenheden: omrekenen naar de eenheid waarin je het koopt (gewicht per blik of stuk).
const CAN = { tomatenblokjes:400, 'gepelde tomaten':400, kidneybonen:400, kikkererwten:400, 'zwarte bonen':400, mais:300 };
const PIECE = { wortel:100, courgette:300, 'butternut pompoen':1000, pruimtomaten:80, aardappelen:150 };
function buyUnit(name, qty, unit) {
  const n = norm(name), [fam, f] = unitInfo(unit);
  if (CAN[n] && (fam === 'g' || fam === 'vol')) return [qty * f / CAN[n], 'blik'];
  if (PIECE[n] && fam === 'st') return [qty * PIECE[n], 'g'];
  return [qty, unit];
}
// recipes: Map id -> recept; days: [{meals:[{rid,people}]}]
function computeList(staples, recipes, days, extras) {
  const items = new Map();
  const add = (name, q, u, kind, from) => {
    const [qty, unit] = buyUnit(name, q, u);
    const [fam, f] = unitInfo(unit), key = norm(name) + '|' + fam;
    let it = items.get(key);
    if (!it) items.set(key, it = { key, name, fam, staple: 0, need: 0, extra: 0, spoons: true, from: [] });
    it[kind] += qty * f;
    if (!['tl','tsp','el','tbsp','theelepel','eetlepel'].includes(String(unit).toLowerCase())) it.spoons = false;
    if (from && !it.from.includes(from)) it.from.push(from);
  };
  for (const s of staples) add(s.name, s.target, s.unit, 'staple', '@staple');
  for (const d of days) for (const m of d.meals || []) {
    const r = recipes.get(m.rid); if (!r) continue;
    const factor = m.people / (r.baseServings || 1);
    for (const i of r.ingredients) {
      if (!i.name.trim() || SKIP.test(norm(i.name)) || (!i.qty && PANTRY.test(norm(i.name)))) continue;
      add(i.name, i.qty * factor, i.unit, 'need', r.name);
    }
  }
  for (const e of extras) add(e.name, e.qty, e.unit, 'extra', '@extra');
  // Vaste boodschap die al door een recept in een andere eenheid gevraagd wordt: een regel is genoeg.
  for (const [key, it] of items) {
    if (it.need || it.extra) continue;
    const other = [...items.values()].find(o => o !== it && o.need && norm(o.name) === norm(it.name));
    if (other) { other.from.push('@staple'); items.delete(key); }
  }
  return [...items.values()].map(it => { const base = Math.max(it.staple, it.need) + it.extra; return { ...it, base, ...shopQty(base, it.fam, it.spoons) }; });
}
function allAisles(cfg) {
  const hidden = new Set(cfg.hiddenAisles || []);
  const base = [...new Set([...AISLES, ...(cfg.customAisles || [])])].filter(a => !hidden.has(a));
  const ranked = (cfg.aisleOrder || []).filter(a => base.includes(a));
  return [...ranked, ...base.filter(a => !ranked.includes(a))];
}
function aisleFor(name, cfg) {
  const av = allAisles(cfg), fb = av.includes('Overig') ? 'Overig' : av[av.length - 1];
  const o = (cfg.aisleOverrides || {})[norm(name)];
  if (o) return av.includes(o) ? o : fb;
  const hit = RULES.find(([, re]) => re.test(norm(name)));
  return hit && av.includes(hit[0]) ? hit[0] : fb;
}
