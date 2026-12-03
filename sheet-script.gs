// Roll & Speak – saves student work into this Google Sheet (one tab per topic).
// Paste this into the sheet: Extensions → Apps Script. See README.md, "Saving student work".

const SECRET = 'CHANGE-ME-to-your-password'; // ← keep YOUR password here (the same one as SHEET_SECRET in Cloudflare)

const HEADERS = ['Date & time', 'Name', 'Class', 'Question group', 'Question', 'Times listened', 'Used hint',
  'Thinking time (s)', 'Speaking time (s)', 'Time limit (s)', 'Words', 'Student answer', 'Upgraded answer', 'ID'];
const COL_ANSWER = 12, COL_UPGRADED = 13, COL_ID = 14;

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad data' }); }
  if (/^CHANGE-ME/.test(SECRET)) return out({ ok: false, error: 'wrong secret', why: 'SECRET in Apps Script was not changed' });
  if (!d || String(d.secret || '').trim() !== SECRET.trim()) return out({ ok: false, error: 'wrong secret' });
  if (d.type === 'gemini') return gemini(d);

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'words_get' || d.type === 'words_put') return words(ss, d);
    const tabName = safe(d.topic || 'Other').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90) || 'Other';
    let sh = ss.getSheetByName(tabName);
    if (!sh) {
      sh = ss.insertSheet(tabName);
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#ffe08a');
      sh.setColumnWidth(5, 320); sh.setColumnWidth(COL_ANSWER, 360); sh.setColumnWidth(COL_UPGRADED, 360);
    }

    if (d.type === 'upgrade') {
      // Find this attempt (search the newest rows first) and add the upgraded answer.
      const last = sh.getLastRow();
      const from = Math.max(2, last - 499);
      if (last >= 2) {
        const ids = sh.getRange(from, COL_ID, last - from + 1, 1).getValues();
        for (let i = ids.length - 1; i >= 0; i--) {
          if (ids[i][0] === d.id) {
            const r = from + i;
            if (d.answer) sh.getRange(r, COL_ANSWER).setValue(safe(d.answer));
            sh.getRange(r, COL_UPGRADED).setValue(safe(d.upgraded));
            return out({ ok: true });
          }
        }
      }
      return out({ ok: false, error: 'attempt not found' });
    }

    sh.appendRow([new Date(), safe(d.name), safe(d.cls), safe(d.group), safe(d.question),
      +d.listens || 0, safe(d.hint), +d.thinkSecs || 0, +d.speakSecs || 0, +d.limitSecs || 0,
      +d.words || 0, safe(d.answer), '', safe(d.id)]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// "My words" banks: one row per student (name + class) in the tab "Word banks".
// The words are stored as text in the Data columns (split into pieces because a cell holds max 50,000 characters).
const WB_TAB = 'Word banks', WB_HEAD = ['Student key', 'Name', 'Class', 'Words', 'Last updated'], WB_PIECE = 45000, WB_PIECES = 9;
function words(ss, d) {
  let sh = ss.getSheetByName(WB_TAB);
  if (!sh) {
    sh = ss.insertSheet(WB_TAB);
    const head = WB_HEAD.concat(Array.from({ length: WB_PIECES }, (_, i) => 'Data ' + (i + 1) + ' (do not edit)'));
    sh.appendRow(head); sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a');
  }
  const key = String(d.key || '').toLowerCase();
  if (!key) return out({ ok: false, error: 'no student' });
  const last = sh.getLastRow();
  let row = -1;
  if (last >= 2) {
    const keys = sh.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < keys.length; i++) if (String(keys[i][0]).toLowerCase() === key) { row = i + 2; break; }
  }
  if (d.type === 'words_get') {
    if (row < 0) return out({ ok: true, data: '' });
    const parts = sh.getRange(row, WB_HEAD.length + 1, 1, WB_PIECES).getValues()[0];
    return out({ ok: true, data: parts.join('') });
  }
  const data = String(d.data || '');
  if (data.length > WB_PIECE * WB_PIECES) return out({ ok: false, error: 'word bank too big' });
  const parts = Array.from({ length: WB_PIECES }, (_, i) => data.slice(i * WB_PIECE, (i + 1) * WB_PIECE));
  const values = [["'" + key, safe(d.name), safe(d.cls), +d.count || 0, new Date()].concat(parts.map(p => p ? "'" + p : ''))];
  if (row < 0) row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, values[0].length).setValues(values);
  return out({ ok: true });
}

// AI relay: Google sometimes refuses Gemini requests that come from Cloudflare ("User location is not supported").
// The Worker then sends the request here, and this script (running on Google's servers) passes it to Gemini.
function gemini(d) {
  const url = String(d.url || '');
  if (!/^https:\/\/generativelanguage\.googleapis\.com\//.test(url)) return out({ ok: false, error: 'bad url' });
  const r = UrlFetchApp.fetch(url, {
    method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-goog-api-key': String(d.key || '') }, payload: String(d.body || ''),
  });
  return out({ ok: true, status: r.getResponseCode(), text: r.getContentText() });
}

// Open the Web app link in a browser to check which version is running.
function doGet() {
  const ready = !/^CHANGE-ME/.test(SECRET);
  return ContentService.createTextOutput('Roll & Speak sheet script is running (version 4 – word banks + AI relay). Password set: ' + (ready ? 'YES' : 'NO - change the SECRET line'));
}

// Stops text that starts with = + - @ from being treated as a formula.
function safe(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
