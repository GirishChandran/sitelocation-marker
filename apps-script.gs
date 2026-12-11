/**
 * Google Sheets sync for Route Surveyor.
 * 1. Create a Google Sheet → Extensions → Apps Script → paste this file → Save.
 * 2. Deploy → New deployment → type "Web app" → Execute as: Me, Who has access: Anyone → Deploy.
 * 3. Copy the web-app URL (ends in /exec) into the app: Save / export → Settings.
 * Each sync upserts rows by SN, so syncing again updates rows instead of duplicating them.
 */
function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sites')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Sites');
  if (sheet.getLastRow() === 0) sheet.appendRow(data.columns);
  const existing = sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
  data.rows.forEach(row => {
    const i = existing.indexOf(String(row[0]));
    if (i >= 0) sheet.getRange(i + 2, 1, 1, row.length).setValues([row]);
    else { sheet.appendRow(row); existing.push(String(row[0])); }
  });
  return ContentService.createTextOutput(JSON.stringify({ ok: true, rows: data.rows.length }))
    .setMimeType(ContentService.MimeType.JSON);
}
