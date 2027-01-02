// Google Apps Script: opslag voor de maaltijdplanner in een eigen Sheet.
// Implementeren als web-app: uitvoeren als mij, toegang Iedereen.
// Nieuwe of gewijzigde namen en bereidingen worden met Google Translate vertaald (nl, en, el).
// Elke rij: sleutel | tijdstip wijziging | versienummer | JSON. Per sleutel wint de nieuwste wijziging.
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName('data') || ss.insertSheet('data');
}
function doPost(e) {
  const req = JSON.parse(e.postData.contents);
  const all = merge_(req.changes || []);
  const extra = translate_(req.changes || [], all);
  const rows = extra.length ? merge_(extra) : all;
  const since = Number(req.since) || 0;
  const rev = rows.reduce((m, r) => Math.max(m, Number(r[2])), 0);
  const out = rows.filter(r => Number(r[2]) > since).map(r => ({ k: r[0], u: Number(r[1]), v: JSON.parse(r[3]) }));
  return ContentService.createTextOutput(JSON.stringify({ rev: rev, changes: out })).setMimeType(ContentService.MimeType.JSON);
}
// Voegt wijzigingen samen onder een slot, en geeft alle rijen terug.
function merge_(changes) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const n = sh.getLastRow();
    const rows = n ? sh.getRange(1, 1, n, 4).getValues() : [];
    const index = {};
    let rev = 0;
    rows.forEach((r, i) => { index[r[0]] = i; rev = Math.max(rev, Number(r[2])); });
    let dirty = false;
    changes.forEach(c => {
      const i = index[c.k];
      if (i !== undefined && Number(rows[i][1]) > c.u) return;
      const row = [c.k, c.u, ++rev, JSON.stringify(c.v)];
      if (i === undefined) { index[c.k] = rows.length; rows.push(row); } else rows[i] = row;
      dirty = true;
    });
    if (rows.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length - sh.getMaxRows() + 500);
    if (dirty) sh.getRange(1, 1, rows.length, 4).setNumberFormat('@').setValues(rows);
    SpreadsheetApp.flush();
    return rows;
  } finally {
    lock.releaseLock();
  }
}
// Vertaalt alleen teksten die nog nergens een vertaling hebben. Een tekst per rij: tx:<taal>:t:<hash>.
function translate_(changes, rows) {
  const wanted = [];
  changes.forEach(c => {
    if (!c.v || !/^(r|s|x|xn):/.test(c.k)) return;
    const texts = [c.v.name].concat((c.v.ingredients || []).map(i => i.name), c.v.method || []);
    texts.forEach(t => { if (t && String(t).trim()) wanted.push({ text: String(t).trim(), from: c.v.lang || 'nl' }); });
  });
  if (!wanted.length) return [];
  const known = { nl: {}, en: {}, el: {} };
  rows.forEach(r => {
    const m = String(r[0]).match(/^tx:(nl|en|el):/);
    if (m) Object.assign(known[m[1]], JSON.parse(r[3]));
  });
  const out = [];
  const started = Date.now();
  wanted.forEach(w => {
    const key = w.text.toLowerCase();
    ['nl', 'en', 'el'].forEach(to => {
      if (to === w.from || known[to][key] || Date.now() - started > 60000) return;
      try {
        const v = {};
        v[key] = LanguageApp.translate(w.text, w.from, to);
        known[to][key] = v[key];
        const hash = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, key, Utilities.Charset.UTF_8));
        out.push({ k: 'tx:' + to + ':t:' + hash, u: Date.now(), v: v });
      } catch (err) {
        console.error(err);
      }
    });
  });
  return out;
}
