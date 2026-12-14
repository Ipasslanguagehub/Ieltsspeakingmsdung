// WordPick – tap (or drag across) words in any text to save a word or phrase to "My words",
// with its Vietnamese meaning filled in automatically (the student can change it before saving).
// Shared by Roll & Speak and the lesson sites: https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/wordpick.js
// Load wordsync.js first (it finds the meaning and keeps My words the same on every device).
//
//   WordPick.attach(element, {topic: 'Practice test 01 · Sample answer'});
//   Optional: onSave(o) → true | 'exists' | false | 'handled'   (use the page's own save instead of the default;
//             'handled' = the page already showed its own message),
//             has(word) → true if the word is already saved.
// Call attach again after the text inside the element is redrawn.
(function(){
  if (window.WordPick) return;
  const MAX_WORDS = 8;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const parse = (s, d) => { try { return JSON.parse(s) ?? d; } catch (e) { return d; } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s || '').toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' -]/g, '').replace(/\s+/g, ' ').trim();
  const student = () => { const s = parse(get('rs_student'), null); return s && s.name ? s : null; };
  const bankKey = st => 'rs_vocab_' + (st.name + '|' + (st.cls || '')).toLowerCase();

  const css = `.wp-t{cursor:pointer;border-radius:4px;transition:background .1s}
.wp-t:hover{text-decoration:underline dotted;text-underline-offset:3px}
.wp-t.wp-on{background:#2b59c3;color:#fff;text-decoration:none}
.wp-pop{position:absolute;z-index:1000;width:min(320px,calc(100vw - 16px));background:#1d1b2e;color:#fff;border-radius:16px;padding:12px;box-shadow:0 10px 30px rgba(0,0,0,.3);font:15px/1.4 Nunito,system-ui,sans-serif;display:grid;gap:8px}
.wp-pop .wp-ph{font:600 18px/1.3 Fredoka,Nunito,sans-serif}
.wp-pop .wp-tip{font-size:13px;opacity:.75}
.wp-pop input{width:100%;box-sizing:border-box;font:inherit;padding:8px 10px;border-radius:10px;border:0;background:#fff;color:#1d1b2e}
.wp-pop .wp-acts{display:flex;gap:8px}
.wp-pop button{border:0;border-radius:10px;padding:8px 12px;font:700 15px Nunito,sans-serif;cursor:pointer}
.wp-pop .wp-save{flex:1;background:#ffd34d;color:#1d1b2e}
.wp-pop .wp-save.done{background:#6fdc9a}
.wp-pop .wp-x{background:#3d3a63;color:#fff}
.wp-hint{font-size:14px;opacity:.75;margin:6px 0 0}
.wp-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#1d1b2e;color:#fff;padding:10px 18px;border-radius:12px;font:700 15px Nunito,sans-serif;z-index:1001;opacity:0;transition:opacity .25s;pointer-events:none}
.wp-toast.on{opacity:1}`;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  function toast(t){
    let el = document.querySelector('.wp-toast');
    if (!el) { el = document.createElement('div'); el.className = 'wp-toast'; document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 1800);
  }

  // Default saving: the same "My words" bank as Roll & Speak and the lesson sites.
  function hasDefault(word){ const st = student(); return !!st && parse(get(bankKey(st)), []).some(x => norm(x.word) === norm(word)); }
  function saveDefault(o){
    const st = student(); if (!st) return false;
    const b = parse(get(bankKey(st)), []);
    if (b.some(x => norm(x.word) === norm(o.word))) return 'exists';
    b.unshift({id: Date.now().toString(36) + Math.random().toString(36).slice(2,6), word: o.word, vi: o.vi || '', note: '',
      example: o.example || '', topic: o.topic || '', added: Date.now(), box: 1, due: Date.now(), right: 0, wrong: 0});
    if (window.WordSync && st.cls) WordSync.commit(st, b); else set(bankKey(st), JSON.stringify(b));
    return true;
  }

  function findExample(text, w){
    const sents = String(text).replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*/g) || [];
    return (sents.find(s => norm(s).includes(norm(w))) || '').trim();
  }

  // Wrap every word in the element in a tappable span (keeps links, bold, highlights, etc.).
  function tokenize(el){
    const skip = n => n.parentElement && n.parentElement.closest('input,textarea,button,select,script,style,.wp-t,.wp-skip');
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {acceptNode: n => (!/\S/.test(n.nodeValue) || skip(n)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      const frag = document.createDocumentFragment();
      n.nodeValue.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/\S/.test(part)) { const s = document.createElement('span'); s.className = 'wp-t'; s.textContent = part; frag.appendChild(s); }
        else frag.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(frag, n);
    }
  }

  let cur = null;   // {el, opts, toks, a, b, anchor}
  function close(){
    const p = document.querySelector('.wp-pop'); if (p) p.remove();
    if (cur) cur.toks.forEach(t => t.classList.remove('wp-on'));
    cur = null;
  }
  const picked = P => P.toks.slice(P.a, P.b + 1).map(t => t.textContent).join(' ').replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '');

  function show(P){
    P.toks.forEach((t, i) => t.classList.toggle('wp-on', i >= P.a && i <= P.b));
    const ph = picked(P);
    let pop = document.querySelector('.wp-pop');
    if (!pop) { pop = document.createElement('div'); pop.className = 'wp-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Save this word or phrase'); document.body.appendChild(pop); }
    if (!ph) { close(); return; }
    const st = student(), has = P.opts.has || hasDefault, already = st && has(ph);
    pop.innerHTML = `<div class="wp-ph">“${esc(ph)}”</div>`
      + (!st ? '<div>Log in on the home page to save words.</div><div class="wp-acts"><button class="wp-x" type="button">Close</button></div>'
        : already ? '<div>★ Already in My words.</div><div class="wp-acts"><button class="wp-x" type="button">Close</button></div>'
        : `<div class="wp-tip">${P.a === P.b ? 'Tap another word to make a longer phrase.' : 'Tap the first word again to start again.'}</div>
           <input class="wp-vi" maxlength="120" placeholder="🇻🇳 Finding the meaning…" aria-label="Meaning in Vietnamese">
           <div class="wp-acts"><button class="wp-save" type="button">★ Save to My words</button><button class="wp-x" type="button" aria-label="Close">✕</button></div>`);
    // place it under the chosen words, inside the screen
    const r0 = P.toks[P.a].getBoundingClientRect(), r1 = P.toks[P.b].getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    const left = Math.min(Math.max(8, r0.left), document.documentElement.clientWidth - w - 8);
    let top = r1.bottom + 8; if (top + h > window.innerHeight - 8 && r0.top - h - 8 > 8) top = r0.top - h - 8;
    pop.style.left = (left + window.scrollX) + 'px'; pop.style.top = (top + window.scrollY) + 'px';
    pop.querySelector('.wp-x').onclick = close;
    const input = pop.querySelector('.wp-vi'); if (!input) return;
    let typed = false; input.oninput = () => { typed = true; };
    const want = ph;
    if (window.WordSync && WordSync.meaning) {
      WordSync.meaning(ph).then(vi => {
        if (!cur || picked(cur) !== want || !input.isConnected) return;
        if (!typed && vi) input.value = vi;
        input.placeholder = 'Meaning in Vietnamese';
      });
    } else input.placeholder = 'Meaning in Vietnamese';
    const save = () => {
      const o = {word: ph, vi: input.value.trim(), example: findExample(P.el.textContent, ph), topic: P.opts.topic || ''};
      const r = (P.opts.onSave || saveDefault)(o);
      if (r === 'handled') { close(); return; }   // the page showed its own message
      if (r === false) { toast('Log in on the home page to save words.'); return; }
      toast(r === 'exists' ? '★ Already in My words' : '★ Saved: ' + ph);
      close();
    };
    pop.querySelector('.wp-save').onclick = save;
    input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); save(); } };
  }

  function tap(P, i){
    if (!cur || cur.el !== P.el) { close(); cur = P; P.a = P.b = P.anchor = i; }
    else if (P.a === P.b && i === P.anchor) { close(); return; }
    else if (i >= P.a && i <= P.b && P.b > P.a) { P.a = P.b = P.anchor = i; }
    else { P.a = Math.min(P.anchor, i); P.b = Math.max(P.anchor, i); if (P.b - P.a >= MAX_WORDS) { P.a = P.b = P.anchor = i; } }
    show(P);
  }

  function attach(el, opts){
    if (!el) return;
    tokenize(el);
    const P = {el, opts: opts || {}, toks: [], a: -1, b: -1, anchor: -1};
    const refresh = () => { P.toks = [...el.querySelectorAll('.wp-t')]; };
    refresh();
    if (el._wp) { el._wp.opts = P.opts; el._wp.refresh = refresh; refresh(); return; }
    el._wp = P;
    el.addEventListener('click', e => {
      const t = e.target.closest('.wp-t'); if (!t || !el.contains(t)) return;
      const sel = window.getSelection(); if (sel && !sel.isCollapsed && el.contains(sel.anchorNode)) return;
      P.toks = [...el.querySelectorAll('.wp-t')];
      const i = P.toks.indexOf(t); if (i >= 0) tap(P, i);
    });
    // Dragging across words (or a long press on a phone) also works.
    const fromSelection = () => setTimeout(() => {
      const sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return;
      const rg = sel.getRangeAt(0); if (!el.contains(rg.commonAncestorContainer)) return;
      P.toks = [...el.querySelectorAll('.wp-t')];
      const idx = P.toks.map((t, i) => rg.intersectsNode(t) ? i : -1).filter(i => i >= 0);
      if (!idx.length) return;
      sel.removeAllRanges(); close(); cur = P;
      P.a = P.anchor = idx[0]; P.b = Math.min(idx[idx.length - 1], idx[0] + MAX_WORDS - 1); show(P);
    }, 0);
    el.addEventListener('mouseup', fromSelection);
    el.addEventListener('touchend', fromSelection);
  }

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && cur) close(); });
  document.addEventListener('pointerdown', e => { if (cur && !e.target.closest('.wp-pop') && !e.target.closest('.wp-t')) close(); });
  window.addEventListener('resize', () => { if (cur) close(); });

  const hint = '👆 Tap a word, or tap two words to choose a phrase, then save it to My words.';
  window.WordPick = {attach, close, hint};
})();
