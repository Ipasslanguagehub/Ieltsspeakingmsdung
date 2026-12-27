// Lists every fixed text that Roll and Speak and the speaking practice tests read aloud (JSON: {"<text>": "gb"}).
// Used by tools/make-say-audio.py. Run: node tools/say-texts.mjs
import fs from 'fs';
import vm from 'vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const w = {}; w.window = w; vm.createContext(w);
for(const f of ['samples.js', 'reviews.js', 'speaking-cards.js', 'dictations.js', 'say.js']) vm.runInContext(read(f), w, {filename: f});
// The questions are written inside the pages: "const NAME = [ … ];" is taken out and run on its own.
const list = (html, name) => { const i = html.indexOf('\nconst ' + name + ' = ['); if(i < 0) throw new Error(name + ' not found');
  const from = html.indexOf('[', i), ends = [html.indexOf('];\n', i), html.indexOf('].map(', i)].filter(x => x > 0); return vm.runInNewContext(html.slice(from, Math.min(...ends) + 1)); };

const out = {};
const add = t => { const k = w.SAY.clean(t); if(k) out[k] = 'gb'; };
const page = read('index.html');
// Part 1 and Part 3 questions (the same rules as parseQs in index.html)
for(const t of [...list(page, 'P1_TOPICS'), ...list(page, 'TOPICS')]) for(const raw of t.text.split('\n')){
  const s = raw.trim(); if(!s || (/^[A-Z][.)]\s+/.test(s) && !/\?\s*$/.test(s))) continue;
  add(s.replace(/^\d+[.)]\s*/, ''));
}
// Part 2: the same words as card.say in index.html
for(const t of list(page, 'P2_TOPICS')) for(const block of t.text.split(/\n\s*\n/)){
  const L = block.split('\n').map(x => x.trim()).filter(x => x && !/^you should say:?$/i.test(x) && !(/^[A-Z][.)]\s+/.test(x) && !/[?.]\s*$/.test(x))); if(!L.length) continue;
  const bullets = L.filter(x => /^[-•*–]\s*/.test(x)).map(x => x.replace(/^[-•*–]\s*/, ''));
  add(L[0].replace(/^\d+[.)]\s*/, '') + ' You should say: ' + bullets.join('. ') + '. ' + (L.find(x => /^and\s/i.test(x)) || ''));
}
for(const s of Object.values(w.SAMPLES)) add(s.a);
const word = x => add(w.SAY.word(x[0]));
for(const r of Object.values(w.REVIEWS)){ (r.ideas || []).forEach(i => i.say && add(i.say)); (r.vocab || []).forEach(word); }
for(const c of Object.values(w.CARD_LESSONS)){ c.points.forEach(p => add(p.say)); c.words.forEach(word);
  if(c.gaps) add(c.gaps.map((g, i) => (i+1) + '. ' + g.replace(/\{([^}]+)\}/, '$1')).join('\n')); }   // "Complete the sentences": the full answer
for(const d of Object.values(w.DICTATIONS)) d.forEach(([, t]) => add(t.replace(/\{([^}|]+)\|[^}]*\}/g, '$1')));   // gap-filling dictations
// Practice tests: the questions and the model answer of "Listen and fill"
for(const f of fs.readdirSync(new URL('../', import.meta.url)).filter(f => /^practice-test-\d+\.html$/.test(f))){
  const html = read(f), blank = list(html, 'BLANK');
  list(html, 'P1').forEach(x => add(Array.isArray(x) ? x[1] : x.q)); list(html, 'P3').forEach(add);
  list(html, 'MODEL').forEach(p => add(p.replace(/\{(\d+)\}/g, (m, n) => blank[n - 1])));
}
add('Why do some people enjoy looking at paintings and sculptures?');   // "Test voice"
console.log(JSON.stringify(out));
