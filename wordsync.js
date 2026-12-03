// WordSync – keeps each student's "My words" bank the same on every phone, browser and computer.
// The bank is saved in this browser (localStorage) AND in the teacher's Google Sheet (tab "Word banks"),
// through the Cloudflare Worker (/words). The student is identified by name + class (same as the sign-in).
// Used by Roll & Speak and by the lesson pages: https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/wordsync.js
(function(){
  if (window.WordSync) return;
  const URL_ = ((window.ROLL_SPEAK_CONFIG && window.ROLL_SPEAK_CONFIG.aiUrl) || 'https://rollandspeak.dothithanhdung.workers.dev').replace(/\/+$/, '') + '/words';
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const norm = s => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  const parse = (s, d) => { try { return JSON.parse(s) ?? d; } catch (e) { return d; } };
  const strip = x => { const { mod, ...rest } = x; return JSON.stringify(rest); };
  const KEEP_DELETED = 90 * 86400000;   // remember deletions for 90 days

  const bankKey = st => 'rs_vocab_' + (st.name + '|' + st.cls).toLowerCase();
  const delKey = st => 'rs_vocab_del_' + (st.name + '|' + st.cls).toLowerCase();
  const student = () => { const s = parse(get('rs_student'), null); return s && s.name && s.cls ? s : null; };

  let timer = null, running = null, again = false;
  const listeners = [];
  let status = '';
  function setStatus(s) { status = s; listeners.forEach(f => { try { f.status && f.status(s); } catch (e) {} }); }

  // Merge two banks: newest change of each word wins; deleted words stay deleted unless saved again later.
  function merge(a, b, deleted) {
    const by = new Map();
    for (const x of [...a, ...b]) {
      if (!x || !x.word) continue;
      const k = norm(x.word), m = x.mod || x.added || 0, old = by.get(k);
      if (!old || m > (old.mod || old.added || 0)) by.set(k, x);
    }
    return [...by.values()].filter(x => !(deleted[norm(x.word)] >= (x.mod || x.added || 0)))
      .sort((p, q) => (q.added || 0) - (p.added || 0));
  }
  function mergeDeleted(a, b) {
    const out = {}, now = Date.now();
    for (const d of [a, b]) for (const k in d || {}) if (now - d[k] < KEEP_DELETED && !(out[k] >= d[k])) out[k] = d[k];
    return out;
  }

  // Call after every change to the bank (add, edit, flashcard result). Returns the bank to keep using.
  // Words are only deleted through remove() – a word missing from an old copy of the bank is never treated as deleted.
  function commit(st, bank) {
    if (!st) return bank;
    const old = parse(get(bankKey(st)), []), now = Date.now();
    const oldById = new Map(old.map(x => [x.id, x]));
    for (const x of bank) { const o = oldById.get(x.id); if (!o || strip(o) !== strip(x)) x.mod = now; }
    const del = parse(get(delKey(st)), {});
    for (const x of bank) { const k = norm(x.word); if (del[k] && del[k] < (x.mod || 0)) delete del[k]; }
    const merged = merge(bank, old, del);
    set(bankKey(st), JSON.stringify(merged)); set(delKey(st), JSON.stringify(del));
    schedule(1500);
    return merged;
  }
  // Call when the student deletes a word (before saving the bank).
  function remove(st, word) {
    if (!st || !word) return;
    const del = parse(get(delKey(st)), {}); del[norm(word)] = Date.now() + 1;
    set(delKey(st), JSON.stringify(del));
  }

  async function call(body) {
    const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!j.ok) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  }

  // Download the bank saved online, merge it with this device's bank, save both.
  async function sync() {
    const st = student(); if (!st) return;
    if (running) { again = true; return running; }
    running = (async () => {
      setStatus('syncing');
      try {
        const remote = await call({ action: 'get', name: st.name, cls: st.cls });
        const rd = parse(remote.data, null) || {};
        const local = parse(get(bankKey(st)), []), ldel = parse(get(delKey(st)), {});
        const del = mergeDeleted(ldel, rd.deleted || {});
        const merged = merge(local, rd.bank || [], del);
        const changedLocal = JSON.stringify(merged) !== JSON.stringify(local);
        set(bankKey(st), JSON.stringify(merged)); set(delKey(st), JSON.stringify(del));
        const payload = JSON.stringify({ bank: merged, deleted: del });
        if (payload !== JSON.stringify({ bank: rd.bank || [], deleted: rd.deleted || {} }))
          await call({ action: 'put', name: st.name, cls: st.cls, data: payload, count: merged.length });
        setStatus('synced');
        if (changedLocal) listeners.forEach(f => { try { f.changed && f.changed(); } catch (e) {} });
      } catch (e) {
        setStatus('offline');
      }
    })();
    try { await running; } finally { running = null; if (again) { again = false; schedule(200); } }
  }
  function schedule(ms) { clearTimeout(timer); timer = setTimeout(sync, ms || 0); }

  // onChanged: called when words arrived from another device (re-read the bank and redraw).
  // onStatus: 'syncing' | 'synced' | 'offline'.
  function watch(onChanged, onStatus) { listeners.push({ changed: onChanged, status: onStatus }); if (status && onStatus) onStatus(status); }

  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') schedule(300); });
  window.addEventListener('online', () => schedule(300));
  window.WordSync = { commit, remove, sync, schedule, watch, bankKey, merge };
  setTimeout(sync, 500);
})();
