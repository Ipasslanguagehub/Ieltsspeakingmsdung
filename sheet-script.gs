// Roll & Speak – saves student work into this Google Sheet (one tab per topic).
// Paste this into the sheet: Extensions → Apps Script. See README.md, "Saving student work".

const SECRET = 'CHANGE-ME-to-a-long-password'; // type the same password into Cloudflare as SHEET_SECRET

const HEADERS = ['Date & time', 'Name', 'Class', 'Question group', 'Question', 'Times listened', 'Used hint',
  'Thinking time (s)', 'Speaking time (s)', 'Time limit (s)', 'Words', 'Student answer', 'Upgraded answer', 'ID'];
const COL_ANSWER = 12, COL_UPGRADED = 13, COL_ID = 14;

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad data' }); }
  if (/^CHANGE-ME/.test(SECRET)) return out({ ok: false, error: 'wrong secret', why: 'SECRET in Apps Script was not changed' });
  if (!d || String(d.secret || '').trim() !== SECRET.trim()) return out({ ok: false, error: 'wrong secret' });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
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

// Open the Web app link in a browser to check which version is running.
function doGet() {
  const ready = !/^CHANGE-ME/.test(SECRET);
  return ContentService.createTextOutput('Roll & Speak sheet script is running (version 2). Password set: ' + (ready ? 'YES' : 'NO - change the SECRET line'));
}

// Stops text that starts with = + - @ from being treated as a formula.
function safe(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
