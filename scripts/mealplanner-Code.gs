// Google Apps Script: opslag voor de maaltijdplanner in een eigen Sheet.
// Implementeren als web-app: uitvoeren als mij, toegang Iedereen.
// Elke rij: sleutel | tijdstip wijziging | versienummer | JSON. Per sleutel wint de nieuwste wijziging.
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName('data') || ss.insertSheet('data');
}
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const req = JSON.parse(e.postData.contents);
    const sh = sheet_();
    const n = sh.getLastRow();
    const rows = n ? sh.getRange(1, 1, n, 4).getValues() : [];
    const index = {};
    let rev = 0;
    rows.forEach((r, i) => { index[r[0]] = i; rev = Math.max(rev, Number(r[2])); });
    let dirty = false;
    (req.changes || []).forEach(c => {
      const i = index[c.k];
      if (i !== undefined && Number(rows[i][1]) > c.u) return;
      const row = [c.k, c.u, ++rev, JSON.stringify(c.v)];
      if (i === undefined) { index[c.k] = rows.length; rows.push(row); } else rows[i] = row;
      dirty = true;
    });
    if (rows.length > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length - sh.getMaxRows() + 500);
    if (dirty) sh.getRange(1, 1, rows.length, 4).setNumberFormat('@').setValues(rows);
    const since = Number(req.since) || 0;
    const out = rows.filter(r => Number(r[2]) > since).map(r => ({ k: r[0], u: Number(r[1]), v: JSON.parse(r[3]) }));
    return ContentService.createTextOutput(JSON.stringify({ rev: rev, changes: out })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
