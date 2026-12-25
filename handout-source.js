// Where listening-print.html gets a test from (Roll and Speak): id = c15t1 … c21t4, data in listening/<id>.json.
// HANDOUT.load(id) → {title, parts}; HANDOUT.pic(url) → our own copy of a map (listening/pics). See listening-print.html for the shape of a part.
window.HANDOUT = {
  pic: url => 'listening/pics/' + url.split('/').pop(),
  async load(id){
    const m = /^c(\d+)t(\d)$/.exec(id);
    if(!m) throw new Error('unknown test');
    const r = await fetch('listening/' + id + '.json');
    if(!r.ok) throw new Error('HTTP ' + r.status);
    const T = await r.json(), same = s => s.replace(/\d+: ___/g, '').replace(/[\s\u00a0]+/g, ' ').replace(/^ ?\d+[.\s]*/, '').trim().toLowerCase();
    return {title: `Cambridge ${m[1]} · Test ${m[2]}`, parts: T.parts.map((P, i) => {
      const doc = new DOMParser().parseFromString(P.html, 'text/html'), body = doc.body, blocks = [], nos = new Set();
      body.querySelectorAll('.mark,.explain,textarea').forEach(e => e.remove());
      // some tests have a bold or italic tag left open over many lines: take it away, so only the right words are bold
      body.querySelectorAll('b,i,span').forEach(e => { if(e.querySelector('p,h2,h3,h4,ul,table,.q,.mrows')) e.replaceWith(...e.childNodes); });
      // matching: the questions are printed once, as a list with lines (the test page also has them as text above)
      body.querySelectorAll('.mrows').forEach(rows => {
        const qs = [...rows.querySelectorAll('.q')], stems = qs.map(q => same(q.querySelector('.stem').textContent));
        const chips = qs.every(q => body.querySelector(`table [data-chip="${q.dataset.qbox}"]`));
        if(chips){ qs.forEach(q => nos.add(+q.dataset.qbox)); rows.remove(); return; }   // a flow chart with the gaps inside: no list needed
        for(let p = rows.previousElementSibling; p && !p.matches('.q,.mrows') && !/^\s*Questions?\s+\d/i.test(p.textContent);){
          const up = p.previousElementSibling;
          if(p.matches('p,h2,h3,h4') && stems.includes(same(p.textContent))) p.remove();
          p = up;
        }
      });
      const gap = (n, bare) => { nos.add(+n); const s = doc.createElement('span'); s.innerHTML = `${bare ? '' : `<b>${+n}</b>`}<span class="gap"></span> `; return s; };
      body.querySelectorAll('.gw').forEach(g => g.replaceWith(gap(g.querySelector('input').dataset.q)));
      body.querySelectorAll('[data-chip]').forEach(c => { const n = c.dataset.chip, box = c.closest('td,p,h3,h4') || body;   // is the number already printed in front?
        c.replaceWith(gap(n, new RegExp('(^|\\D)' + n + '(\\D|$)').test(box.textContent.replace(n + ': ___', '')))); });
      body.querySelectorAll('img').forEach(im => { im.setAttribute('src', this.pic(im.getAttribute('src'))); im.alt = 'Map for the questions'; });
      const read = q => { const nums = (q.querySelector('.abc').dataset.nums || q.dataset.qbox).split(','); nums.forEach(n => nos.add(+n));
        return {n: nums.join('–'), q: q.querySelector('.stem').textContent.trim(), opts: [...q.querySelectorAll('.abc label')].map(l => (l.querySelector('span') || {textContent: ''}).textContent.trim())}; };
      const add = (kind, x) => { const last = blocks[blocks.length - 1]; if(last && last[kind]) last[kind] = last[kind].concat(x); else blocks.push({[kind]: x}); };
      [...body.childNodes].forEach(e => {
        if(e.nodeType === 3 ? !e.data.trim() : e.nodeType !== 1) return;
        if(e.nodeType === 3) return add('html', `<p>${e.data.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>`);
        if(e.matches('.mrows')) return add('list', [...e.querySelectorAll('.q')].map(read));
        if(e.matches('.q')) return add('questions', [read(e)]);
        if(e.matches('p,h2,h3,h4') && !e.textContent.trim() && !e.querySelector('img,.gap')) return;
        add('html', e.outerHTML);
      });
      return {n: i + 1, count: nos.size, blocks};
    })};
  }
};
