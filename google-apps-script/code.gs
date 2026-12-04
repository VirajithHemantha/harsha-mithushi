/**
 * Harsha & Mithushi — RSVP receiver (Google Apps Script web app)
 *
 * Writes RSVPs from the wedding website into:
 * https://docs.google.com/spreadsheets/d/1dq9X0PCOWCZME68V497VEtwYTx_lYFHcnlqh5TvXOEk/edit
 *
 * Deploy: Extensions → Apps Script (from the spreadsheet) → paste this file →
 *         Deploy → New deployment → Web app → Execute as: Me, Who has access: Anyone.
 *         Copy the /exec URL into VITE_GOOGLE_SCRIPT_URL.
 */

const SPREADSHEET_ID = '1dq9X0PCOWCZME68V497VEtwYTx_lYFHcnlqh5TvXOEk';
const SHEET_NAME = 'RSVP';
const HEADERS = ['Timestamp', 'Name', 'Status', 'Invited As (link name)', 'Updates', 'Submitted At (ISO)'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000); // avoid two guests writing the same row at once

    const params = (e && e.parameter) || {};
    if (String(params.sheet || '').toLowerCase() !== 'rsvp') {
      return jsonResponse({ ok: false, error: 'Invalid sheet name. Use rsvp.' });
    }

    const payload = JSON.parse(params.payload || '{}');
    const name = clean(payload.name, 100);
    const status = clean(payload.status, 20);
    const invitedAs = clean(payload.invitedAs, 100);
    const submittedAt = clean(payload.submittedAt, 40);

    if (!name) return jsonResponse({ ok: false, error: 'Name is required.' });
    if (status !== 'Accepts' && status !== 'Declines') {
      return jsonResponse({ ok: false, error: 'Status must be Accepts or Declines.' });
    }

    const sheet = getSheet();
    const existingRow = findRowByName(sheet, name);

    if (existingRow) {
      // Same guest answered again: update their answer instead of adding a duplicate row
      const updates = Number(sheet.getRange(existingRow, 5).getValue() || 0) + 1;
      sheet.getRange(existingRow, 1, 1, HEADERS.length)
        .setValues([[new Date(), name, status, invitedAs, updates, submittedAt]]);
      colourStatus(sheet, existingRow, status);
      return jsonResponse({ ok: true, updated: true });
    }

    sheet.appendRow([new Date(), name, status, invitedAs, 0, submittedAt]);
    colourStatus(sheet, sheet.getLastRow(), status);
    return jsonResponse({ ok: true, updated: false });
  } catch (error) {
    return jsonResponse({ ok: false, error: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'harsha-mithushi-rsvp', timestamp: new Date().toISOString() });
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#F5F0E6')
      .setFontColor('#4A3E30');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 180);
  }
  return sheet;
}

function findRowByName(sheet, name) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  const names = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  const target = name.toLowerCase();
  for (let i = 0; i < names.length; i++) {
    if (String(names[i][0]).trim().toLowerCase() === target) return i + 2;
  }
  return 0;
}

function colourStatus(sheet, row, status) {
  sheet.getRange(row, 3)
    .setBackground(status === 'Accepts' ? '#E6F4EA' : '#FCE8E6')
    .setFontColor(status === 'Accepts' ? '#1E6B34' : '#A50E0E');
}

/** Trim, limit length, and stop text being run as a spreadsheet formula. */
function clean(value, maxLength) {
  if (value === null || value === undefined) return '';
  let s = String(value).replace(/\s+/g, ' ').trim().slice(0, maxLength);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
