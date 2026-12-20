// Roll & Speak – saves student work into this Google Sheet (one tab per topic).
// Paste this into the sheet: Extensions → Apps Script. See README.md, "Saving student work".

const SECRET = 'CHANGE-ME-to-your-password'; // ← keep YOUR password here (the same one as SHEET_SECRET in Cloudflare)
const TEACHER_PASSWORD = 'CHANGE-ME-teacher'; // ← the password YOU type on the teacher page (assignments + reports). Keep it secret.

const HEADERS = ['Date & time', 'Name', 'Class', 'Question group', 'Question', 'Times listened', 'Used hint',
  'Thinking time (s)', 'Speaking time (s)', 'Time limit (s)', 'Words', 'Student answer', 'Upgraded answer', 'ID', 'Recording'];
const COL_ANSWER = 12, COL_UPGRADED = 13, COL_ID = 14, COL_REC = 15;

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad data' }); }
  // which sheet answered (helps the teacher find a wrong SHEET_URL); never says anything about the password itself
  const sheetName = (() => { try { return SpreadsheetApp.getActiveSpreadsheet().getName(); } catch (err) { return '?'; } })();
  if (/^CHANGE-ME/.test(SECRET)) return out({ ok: false, error: 'wrong secret', why: 'line 4 (SECRET) in Apps Script still says CHANGE-ME', sheet: sheetName, version: 10 });
  if (!d || String(d.secret || '').trim() !== SECRET.trim()) return out({ ok: false, error: 'wrong secret', why: 'SECRET (line 4) is not the same as SHEET_SECRET in Cloudflare', sheet: sheetName, version: 10 });
  if (d.type === 'gemini') return gemini(d);
  if (/^(asg_|res_)/.test(d.type || '')) return classroom(d);
  if (d.type === 'acc_get' || d.type === 'acc_set') return accounts(d);
  if (d.type === 'acc_reset') return accReset(d);
  if (/^roster_/.test(d.type || '')) return roster(d);
  if (d.type === 'audio') return audio(d);
  if (d.type === 'rs_list' || d.type === 'rs_audio') return rsTeacher(d);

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

    sh.appendRow([new Date(), safe(d.name), txt(d.cls), safe(d.group), safe(d.question),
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
  const values = [["'" + key, txt(d.name), txt(d.cls), +d.count || 0, new Date()].concat(parts.map(p => p ? "'" + p : ''))];
  if (row < 0) row = sh.getLastRow() + 1;
  sh.getRange(row, 1, 1, values[0].length).setValues(values);
  return out({ ok: true });
}

// ================= Recorded answers =================
// Each recording is saved as an audio file in the Drive folder "Roll & Speak recordings" (only you can open it),
// listed in the tab "Recordings", and linked in the answer's row (column "Recording").
const REC_HEAD = ['Date & time', 'Name', 'Class', 'Topic', 'Question', 'Recording', 'ID'];
const KEEP_DAYS = 30; // ← recordings older than this are moved to the Drive trash (Google empties the trash after 30 more days)
// Runs at most twice a day, when a new recording arrives.
function cleanOldRecordings(folder) {
  const props = PropertiesService.getScriptProperties(), now = Date.now();
  if (now - (+props.getProperty('REC_CLEANED') || 0) < 12 * 3600000) return;
  props.setProperty('REC_CLEANED', String(now));
  const cutoff = now - KEEP_DAYS * 86400000, files = folder.getFiles();
  while (files.hasNext()) { const f = files.next(); if (f.getDateCreated().getTime() < cutoff) f.setTrashed(true); }
}
function recFolder() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('REC_FOLDER');
  if (id) { try { const f = DriveApp.getFolderById(id); if (!f.isTrashed()) return f; } catch (e) {} }
  const f = DriveApp.createFolder('Roll & Speak recordings');
  props.setProperty('REC_FOLDER', f.getId());
  return f;
}
const tabNameOf = t => safe(t || 'Other').replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90) || 'Other';
function audio(d) {
  const mime = String(d.mime || 'audio/webm').split(';')[0];
  const ext = /mp4|m4a|aac/.test(mime) ? '.m4a' : /ogg/.test(mime) ? '.ogg' : '.webm';
  const when = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH.mm');
  const fname = (when + ' ' + String(d.name || '?') + ' (' + String(d.cls || '?') + ') ' + String(d.topic || '')).replace(/[\/\\:*?"<>|]/g, ' ').slice(0, 150) + ext;
  const folder = recFolder();
  try { cleanOldRecordings(folder); } catch (e) {}
  const file = folder.createFile(Utilities.newBlob(Utilities.base64Decode(String(d.data || '')), mime, fname));
  const url = file.getUrl();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    tab(ss, 'Recordings', REC_HEAD).appendRow([new Date(), txt(d.name), txt(d.cls), txt(d.topic), safe(d.question), url, txt(d.id)]);
    const sh = ss.getSheetByName(tabNameOf(d.topic));
    if (sh && sh.getLastRow() >= 2) {
      if (!sh.getRange(1, COL_REC).getValue()) sh.getRange(1, COL_REC).setValue('Recording').setFontWeight('bold').setBackground('#ffe08a');
      const last = sh.getLastRow(), from = Math.max(2, last - 499);
      const ids = sh.getRange(from, COL_ID, last - from + 1, 1).getValues();
      for (let i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(d.id)) {
        const row = from + i;
        sh.getRange(row, COL_REC).setValue(url);
        // No text came from the browser: fill in the words written down from the recording (only if the answer is still empty).
        const transcript = String(d.transcript || '').trim();
        if (transcript && !String(sh.getRange(row, COL_ANSWER).getValue()).trim()) {
          sh.getRange(row, COL_ANSWER).setValue(safe(transcript));
          sh.getRange(row, 11).setValue(transcript.split(/\s+/).filter(Boolean).length);   // column 11 = Words
        }
        break;
      }
    }
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}
const fileIdOf = u => (String(u || '').match(/[-\w]{25,}/) || [''])[0];
function rsTeacher(d) {
  if (/^CHANGE-ME/.test(TEACHER_PASSWORD) || String(d.tpass || '') !== TEACHER_PASSWORD)
    return out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
  if (d.type === 'rs_audio') {
    const folder = recFolder(), id = fileIdOf(d.file);
    let file; try { file = DriveApp.getFileById(id); } catch (e) { return out({ ok: false, error: 'recording not found' }); }
    const parents = file.getParents(); let inFolder = false;
    while (parents.hasNext()) if (parents.next().getId() === folder.getId()) inFolder = true;
    if (!inFolder || file.isTrashed()) return out({ ok: false, error: 'recording not found' });
    const blob = file.getBlob();
    return out({ ok: true, mime: blob.getContentType(), data: Utilities.base64Encode(blob.getBytes()) });
  }
  // rs_list: answers of the last N days (optionally one class), newest first, with their recordings
  const ss = SpreadsheetApp.getActiveSpreadsheet(), since = Date.now() - (+d.days || 14) * 86400000, want = normCls(d.cls);
  const recs = {};
  const rt = ss.getSheetByName('Recordings');
  if (rt) rows(rt).forEach(r => { if (r[6]) recs[String(r[6]).replace(/^'/, '')] = fileIdOf(r[5]); });
  const list = [], classes = {};
  ss.getSheets().forEach(sh => {
    if (sh.getLastRow() < 2 || sh.getLastColumn() < COL_ID) return;
    const head = sh.getRange(1, 1, 1, COL_ID).getValues()[0];
    if (head[0] !== HEADERS[0] || head[COL_ID - 1] !== 'ID') return;
    sh.getRange(2, 1, sh.getLastRow() - 1, COL_REC).getValues().forEach(r => {
      const t = r[0] instanceof Date ? r[0].getTime() : 0;
      if (t < since || String(r[1]).indexOf('TEST') === 0) return;
      const cls = typeof r[2] === 'number' ? String(r[2]).padStart(6, '0') : String(r[2]).replace(/^'/, '');
      classes[cls] = (classes[cls] || 0) + 1;
      if (want && normCls(cls) !== want) return;
      const id = String(r[COL_ID - 1]);
      list.push({ t: new Date(t).toISOString(), name: String(r[1]).replace(/^'/, ''), cls, topic: sh.getName(), group: String(r[3]), question: String(r[4]),
        listens: +r[5] || 0, hint: String(r[6]), think: +r[7] || 0, speak: +r[8] || 0, limit: +r[9] || 0, words: +r[10] || 0,
        answer: String(r[11]), upgraded: String(r[12]), id, rec: fileIdOf(r[COL_REC - 1]) || recs[id] || '' });
    });
  });
  list.sort((a, b) => a.t < b.t ? 1 : -1);
  return out({ ok: true, version: 10, answers: list.slice(0, 3000), more: list.length > 3000, classes });
}

// Student passwords: one row per student who changed the class password (tab "Accounts").
// Only a fingerprint of the password is kept. To reset a student to the class password, delete their row.
const ACC_HEAD = ['Username', 'Full name', 'Class', 'Password fingerprint (do not edit)', 'Changed on'];
function accounts(d) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = tab(SpreadsheetApp.getActiveSpreadsheet(), 'Accounts', ACC_HEAD);
    const user = String(d.user || '').trim().toLowerCase();
    if (!user) return out({ ok: false, error: 'no user' });
    const list = rows(sh), i = list.findIndex(r => String(r[0]).replace(/^'/, '').toLowerCase() === user);
    if (d.type === 'acc_get') return out({ ok: true, hash: i >= 0 ? String(list[i][3]).replace(/^'/, '') : '' });
    if (!/^[0-9a-f]{64}$/.test(String(d.hash || ''))) return out({ ok: false, error: 'bad password' });
    const row = [txt(user), txt(d.name), txt(d.cls), txt(d.hash), new Date()];
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}

const teacherOk = d => !/^CHANGE-ME/.test(TEACHER_PASSWORD) && String(d.tpass || '') === TEACHER_PASSWORD;
const teacherErr = () => out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
const clean = v => String(v == null ? '' : v).replace(/^'/, '');
// Teacher page: reset a forgotten password = delete the student's row in "Accounts" (they go back to the class password).
function accReset(d) {
  if (!teacherOk(d)) return teacherErr();
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = tab(SpreadsheetApp.getActiveSpreadsheet(), 'Accounts', ACC_HEAD);
    const user = String(d.user || '').trim().toLowerCase(), list = rows(sh);
    const i = list.findIndex(r => clean(r[0]).toLowerCase() === user);
    if (i >= 0) sh.deleteRow(i + 2);
    return out({ ok: true, reset: i >= 0 });
  } finally { lock.releaseLock(); }
}

// Students added or removed on the teacher page (tab "Students"). The first list is in accounts.js on the website;
// this tab adds students to it (Status "active") or takes students out of it (Status "removed").
const STU_HEAD = ['Username', 'Full name', 'Class', 'Class password fingerprint (do not edit)', 'Status', 'Changed on'];
function roster(d) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (d.type === 'roster_get') {
    const sh = ss.getSheetByName('Students');
    const list = sh ? rows(sh).filter(r => r[0]).map(r => ({ user: clean(r[0]).toLowerCase(), name: clean(r[1]), cls: clean(r[2]), hash: clean(r[3]), status: clean(r[4]) })) : [];
    return out({ ok: true, list });
  }
  if (!teacherOk(d)) return teacherErr();
  const user = String(d.user || '').trim().toLowerCase();
  if (!/^[a-z0-9]{2,40}$/.test(user)) return out({ ok: false, error: 'bad username' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const sh = tab(ss, 'Students', STU_HEAD), list = rows(sh);
    const i = list.findIndex(r => clean(r[0]).toLowerCase() === user);
    let row;
    if (d.type === 'roster_add') {
      if (!/^[0-9a-f]{64}$/.test(String(d.hash || ''))) return out({ ok: false, error: 'bad password' });
      if (!String(d.name || '').trim() || !String(d.cls || '').trim()) return out({ ok: false, error: 'missing name or class' });
      row = [txt(user), txt(String(d.name).trim()), txt(String(d.cls).trim()), txt(d.hash), 'active', new Date()];
      // a new (or re-added) student starts with the class password
      const acc = ss.getSheetByName('Accounts');
      if (acc) { const a = rows(acc).findIndex(r => clean(r[0]).toLowerCase() === user); if (a >= 0) acc.deleteRow(a + 2); }
    } else if (d.type === 'roster_remove') {
      row = [txt(user), txt(d.name || ''), txt(d.cls || ''), i >= 0 ? list[i][3] : '', 'removed', new Date()];
    } else return out({ ok: false, error: 'bad type' });
    if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]); else sh.appendRow(row);
    return out({ ok: true });
  } finally { lock.releaseLock(); }
}

// AI relay: Google sometimes refuses Gemini requests that come from Cloudflare ("User location is not supported").
// The Worker then sends the request here, and this script (running on Google's servers) passes it to Gemini.
function gemini(d) {
  const url = String(d.url || '');
  if (!/^https:\/\/generativelanguage\.googleapis\.com\//.test(url)) return out({ ok: false, error: 'bad url' });
  try {
    const r = UrlFetchApp.fetch(url, {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { 'x-goog-api-key': String(d.key || '') }, payload: String(d.body || ''),
    });
    return out({ ok: true, status: r.getResponseCode(), text: r.getContentText() });
  } catch (err) {
    // Usually: the script has not been allowed to "connect to an external service" yet. Run authorizeAI once (see below).
    return out({ ok: false, error: 'relay failed', why: String(err && err.message || err).slice(0, 300), fix: 'In Apps Script choose the function authorizeAI, press Run and allow access. Then Deploy > Manage deployments > Edit > Version: New version > Deploy.', version: 10 });
  }
}

// Run this ONCE in the Apps Script editor (choose "authorizeAI" at the top, press ▶ Run, then Allow).
// It gives the script permission to pass AI requests to Gemini. After that, make a new deployment version.
function authorizeAI() {
  const r = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/', { muteHttpExceptions: true });
  Logger.log('AI relay is allowed. Google answered with code ' + r.getResponseCode() + '. Now: Deploy > Manage deployments > Edit > New version > Deploy.');
}

// ================= Assignments & results (teacher page + students) =================
// Tabs: "Assignments" (one row per assignment) and "Results" (one row per student result).
const ASG_HEAD = ['ID', 'Title', 'Class', 'Items (do not edit)', 'Start', 'Deadline', 'Note', 'Created'];
const RES_HEAD = ['Date & time', 'Name', 'Class', 'Exercise ID', 'Exercise', 'Score', 'Out of', 'Answers (for the teacher page)'];
function tab(ss, name, head) {
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setBackground('#ffe08a'); }
  else if (sh.getLastColumn() < head.length) sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#ffe08a');   // older tab: add new headings
  return sh;
}
function rows(sh) { const n = sh.getLastRow(); return n < 2 ? [] : sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues(); }
const iso = v => v instanceof Date ? v.toISOString() : String(v || '');
const normCls = c => String(c == null ? '' : c).trim().toLowerCase().replace(/^0+(?=\d)/, '');
const key = (n, c) => String(n || '').trim().toLowerCase().replace(/\s+/g, ' ') + '|' + normCls(c);
// Write as plain text, so Google Sheets doesn't turn "082026" into 82026 or "04.12.2026" into a date.
const txt = v => "'" + String(v == null ? '' : v);
function readAsg(ss) {
  return rows(tab(ss, 'Assignments', ASG_HEAD)).filter(r => r[0]).map(r => ({
    id: String(r[0]), title: r[1] instanceof Date ? Utilities.formatDate(r[1], Session.getScriptTimeZone(), 'dd.MM.yyyy') : String(r[1]),
    cls: typeof r[2] === 'number' ? String(r[2]).padStart(6, '0') : String(r[2]), items: (() => { try { return JSON.parse(r[3]); } catch (e) { return []; } })(),
    start: iso(r[4]), due: iso(r[5]), note: String(r[6] || ''), created: iso(r[7]) }));
}
function classroom(d) {
  const teacher = ['asg_save', 'asg_delete', 'asg_report', 'asg_all'].includes(d.type);
  if (teacher && (/^CHANGE-ME/.test(TEACHER_PASSWORD) || String(d.tpass || '') !== TEACHER_PASSWORD))
    return out({ ok: false, error: /^CHANGE-ME/.test(TEACHER_PASSWORD) ? 'Set TEACHER_PASSWORD in Apps Script first' : 'wrong teacher password' });
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (d.type === 'asg_all') return out({ ok: true, assignments: readAsg(ss) });
    if (d.type === 'asg_save') {
      const a = d.assignment || {}, sh = tab(ss, 'Assignments', ASG_HEAD);
      const id = a.id || ('A' + Date.now().toString(36));
      const row = [id, txt(a.title), txt(a.cls), txt(JSON.stringify(a.items || [])), a.start ? new Date(a.start) : new Date(), a.due ? new Date(a.due) : '', txt(a.note), new Date()];
      const list = rows(sh); const i = list.findIndex(r => String(r[0]) === id);
      if (i >= 0) { row[7] = list[i][7]; sh.getRange(i + 2, 1, 1, row.length).setValues([row]); } else sh.appendRow(row);
      return out({ ok: true, id });
    }
    if (d.type === 'asg_delete') {
      const sh = tab(ss, 'Assignments', ASG_HEAD), list = rows(sh), i = list.findIndex(r => String(r[0]) === String(d.id));
      if (i >= 0) sh.deleteRow(i + 2);
      return out({ ok: true });
    }
    if (d.type === 'asg_list') {   // student: current assignments of the class + this student's results
      const now = Date.now(), cls = normCls(d.cls);
      const list = readAsg(ss).filter(a => normCls(a.cls) === cls && new Date(a.start).getTime() <= now);
      const ids = new Set(list.flatMap(a => a.items)), me = key(d.name, d.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => key(r[1], r[2]) === me && ids.has(String(r[3])))
        .map(r => ({ t: iso(r[0]), item: String(r[3]), score: +r[5], total: +r[6] }));
      return out({ ok: true, assignments: list, results: res, now: new Date().toISOString() });
    }
    if (d.type === 'res_add') {
      const ans = Array.isArray(d.answers) ? JSON.stringify(d.answers).slice(0, 45000) : '';
      tab(ss, 'Results', RES_HEAD).appendRow([new Date(), txt(d.name), txt(d.cls), txt(d.item), txt(d.label), +d.score || 0, +d.total || 0, ans ? txt(ans) : '']);
      return out({ ok: true });
    }
    if (d.type === 'asg_report') {   // teacher: everything needed for one assignment's report
      const a = readAsg(ss).find(x => x.id === String(d.id)); if (!a) return out({ ok: false, error: 'not found' });
      const items = new Set(a.items), cls = normCls(a.cls);
      const res = rows(tab(ss, 'Results', RES_HEAD)).filter(r => items.has(String(r[3])) && normCls(r[2]) === cls)
        .map(r => ({ t: iso(r[0]), name: String(r[1]), item: String(r[3]), score: +r[5], total: +r[6], answers: (() => { try { return r[7] ? JSON.parse(String(r[7]).replace(/^'/, '')) : null; } catch (e) { return null; } })() }));
      // known students of this class (from word banks and all results), so students who did nothing also appear
      const names = {};
      const wb = ss.getSheetByName(WB_TAB); if (wb) rows(wb).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      rows(tab(ss, 'Results', RES_HEAD)).forEach(r => { if (normCls(r[2]) === cls) names[key(r[1], r[2])] = String(r[1]); });
      return out({ ok: true, version: 10, assignment: a, results: res, students: Object.values(names) });
    }
    return out({ ok: false, error: 'unknown type' });
  } finally { lock.releaseLock(); }
}

// Open the Web app link in a browser to check which version is running.
function doGet() {
  const ready = !/^CHANGE-ME/.test(SECRET);
  const tReady = !/^CHANGE-ME/.test(TEACHER_PASSWORD);
  return ContentService.createTextOutput('Roll & Speak sheet script is running (version 11 – word banks + AI relay + assignments + answers + student passwords + recordings + student list). Password set: ' + (ready ? 'YES' : 'NO - change the SECRET line') + '. Teacher password set: ' + (tReady ? 'YES' : 'NO - change the TEACHER_PASSWORD line'));
}

// Stops text that starts with = + - @ from being treated as a formula.
function safe(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
