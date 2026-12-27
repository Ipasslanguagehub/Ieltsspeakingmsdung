// 📎 Upload your answer: students record on their own phone or computer and send the file instead of speaking in the app.
// Used by index.html and the practice-test pages.
//  - Any recording the browser can open (M4A, MP3, WAV, OGG, WEBM, the sound of a video…) is turned into a small MP3
//    (about 0.24 MB per minute), so it is quick to send and does not fill the teacher's Google Drive.
//  - It goes to the same place as recordings made in the app (Worker /audio), which also writes down the words.
// The MP3 maker is vendor/lamejs-1.2.7.js (LAME, LGPL licence, https://github.com/zhuker/lamejs).
window.UploadAnswer = (function(){
  const MAX_SECS = 300, MAX_MB = 100, RATE = 16000, KBPS = 32;
  const oops = m => Object.assign(new Error(m), {forStudent: true});
  const mmss = s => Math.floor(s/60) + ':' + String(Math.round(s) % 60).padStart(2, '0');
  const pause = ms => new Promise(r => setTimeout(r, ms));

  let lameP = null;
  function loadLame(){
    if(window.lamejs) return Promise.resolve();
    return lameP || (lameP = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'vendor/lamejs-1.2.7.js';
      s.onload = ok; s.onerror = () => { lameP = null; s.remove(); no(oops('Could not load the page fully. Check your internet and choose the file again.')); };
      document.head.appendChild(s);
    }));
  }
  // The length from the file's own information, so a very long file is refused before it is opened. 0 = not known.
  function quickLength(file){
    return new Promise(done => {
      const au = document.createElement('audio'), url = URL.createObjectURL(file);
      const end = v => { clearTimeout(t); au.onloadedmetadata = au.onerror = null; URL.revokeObjectURL(url); done(isFinite(v) ? v : 0); };
      const t = setTimeout(() => end(0), 4000);
      au.preload = 'metadata'; au.onloadedmetadata = () => end(au.duration); au.onerror = () => end(0); au.src = url;
    });
  }
  async function decode(buf){
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    let ctx; try{ ctx = new OAC(1, 1, RATE); }catch(e){ ctx = new OAC(1, 1, 44100); }   // older Safari: 44100 only
    return new Promise((ok, no) => { const p = ctx.decodeAudioData(buf, ok, no); if(p && p.catch) p.catch(no); });
  }
  // file → {blob (MP3), secs}
  async function prepare(file){
    if(file.size > MAX_MB * 1048576) throw oops('This file is too big. Please send a sound recording, not a long video.');
    const long = () => oops('This recording is longer than ' + MAX_SECS/60 + ' minutes. Please choose a shorter one.');
    if(await quickLength(file) > MAX_SECS + 1) throw long();
    await loadLame();
    let au;
    try{ au = await decode(await file.arrayBuffer()); }
    catch(e){ throw oops('This file cannot be opened as a recording. Please choose an M4A, MP3 or WAV file.'); }
    if(au.duration > MAX_SECS + 1) throw long();
    if(au.duration < 1) throw oops('This recording is too short. Please choose another file.');
    // one channel, 16,000 samples a second
    const n = au.length, mono = new Float32Array(n), C = au.numberOfChannels;
    for(let c = 0; c < C; c++){ const d = au.getChannelData(c); for(let i = 0; i < n; i++) mono[i] += d[i] / C; }
    const step = au.sampleRate / RATE, len = Math.floor(n / step), pcm = new Int16Array(len);
    let peak = 0;
    for(let i = 0; i < len; i++){
      const a = Math.floor(i * step), b = Math.max(a + 1, Math.floor((i + 1) * step)); let v = 0;
      for(let k = a; k < b; k++) v += mono[k] || 0;
      v /= b - a; if(Math.abs(v) > peak) peak = Math.abs(v);
      pcm[i] = Math.max(-1, Math.min(1, v)) * 32767;
    }
    if(peak < 0.004) throw oops('There is no sound in this recording. Please choose another file.');
    const enc = new lamejs.Mp3Encoder(1, RATE, KBPS), out = [];
    for(let i = 0, k = 0; i < len; i += 1152){
      const m = enc.encodeBuffer(pcm.subarray(i, i + 1152)); if(m.length) out.push(m);
      if(++k % 150 === 0) await pause(0);   // keep the page moving
    }
    const m = enc.flush(); if(m.length) out.push(m);
    return {blob: new Blob(out, {type: 'audio/mpeg'}), secs: Math.max(1, Math.round(au.duration))};
  }

  const base64 = blob => new Promise((ok, no) => { const fr = new FileReader(); fr.onload = () => ok(String(fr.result).split(',')[1] || ''); fr.onerror = no; fr.readAsDataURL(blob); });
  // Sends the recording. → {sent: the teacher has it, text: the words that were said ('' = could not be written down)}
  async function send(aiUrl, info, blob){
    const body = JSON.stringify({...info, transcribe: true, mime: blob.type, data: await base64(blob)});
    let sent = false;
    for(let i = 0; i < 2; i++){
      if(i) await pause(7000);   // the AI was busy, or the internet dropped: one more try
      try{
        const j = await (await fetch(aiUrl.replace(/\/+$/, '') + '/audio', {method: 'POST', headers: {'Content-Type': 'text/plain'}, body})).json();
        if(j && j.ok) sent = true;
        if(j && j.transcript) return {sent, text: String(j.transcript)};
        if(j && j.preview) break;
      }catch(e){}
    }
    return {sent, text: ''};
  }

  // Draws the upload box in el. opts: limit (seconds for this question), onCancel(), onSend(clip) → may return a problem message.
  function open(el, opts){
    let clip = null, url = '', turn = 0;
    el.innerHTML = `<div class="upbox">
      <p class="uph">📎 Upload your answer</p>
      <p class="upn">Record your answer with the voice recorder on your phone or computer, then choose the file here. Speak for up to ${opts.limit >= 120 ? opts.limit/60 + ' minutes' : opts.limit + ' seconds'}.</p>
      <input type="file" accept="audio/*,video/mp4,video/quicktime,video/webm,.m4a,.mp3,.wav,.aac,.ogg,.opus,.webm,.mp4,.mov" hidden>
      <audio controls hidden></audio>
      <p class="upm" role="status"></p>
      <div class="upr"><button class="btn coral" type="button" data-u="send" hidden>Send this answer</button><button class="btn" type="button" data-u="pick">Choose a recording</button><button class="btn ghost" type="button" data-u="back">Speak here instead</button></div></div>`;
    const q = s => el.querySelector(s), B = k => q('[data-u=' + k + ']'), inp = q('input'), msg = (t, bad) => { q('.upm').textContent = t; q('.upm').classList.toggle('bad', !!bad); };
    const player = q('audio');
    loadLame().catch(() => {});
    B('pick').onclick = () => { inp.value = ''; inp.click(); };
    B('back').onclick = () => { close(el); opts.onCancel(); };
    inp.onchange = async () => {
      const f = inp.files && inp.files[0]; if(!f) return;
      const my = ++turn; clip = null; player.pause(); player.hidden = true; B('send').hidden = true; B('pick').disabled = true; msg('Opening your recording…');
      try{
        const c = await prepare(f); if(my !== turn || !inp.isConnected) return;
        clip = c; if(url) URL.revokeObjectURL(url); url = URL.createObjectURL(c.blob); player.src = url; player.hidden = false; B('send').hidden = false;
        msg(mmss(c.secs) + ' long. ' + (c.secs > opts.limit + 5 ? 'That is longer than the time for this question (' + mmss(opts.limit) + '), and your teacher will see this. ' : '') + 'Listen to check it is the right recording, then send it.');
      }catch(e){ if(my !== turn) return; msg(e && e.forStudent ? e.message : 'Something went wrong with this file. Please choose another one.', true); }
      B('pick').disabled = false; B('pick').textContent = 'Choose another recording'; B('pick').classList.toggle('ghost', !!clip);
    };
    B('send').onclick = async () => {
      if(!clip) return; player.pause();
      ['send', 'pick', 'back'].forEach(k => B(k).disabled = true); msg('Sending your recording and writing down your words…');
      const bad = await opts.onSend(clip);
      if(bad && inp.isConnected){ ['send', 'pick', 'back'].forEach(k => B(k).disabled = false); msg(bad, true); }
    };
    el.hidden = false;
  }
  function close(el){ if(!el) return; const a = el.querySelector('audio'); if(a) a.pause(); el.innerHTML = ''; el.hidden = true; }

  const css = document.createElement('style');
  css.textContent = `.upbox{border:2px dashed var(--line);border-radius:16px;padding:16px;display:grid;gap:10px;margin-top:12px}
.upbox p{margin:0}.uph{font:600 18px Fredoka,sans-serif}.upn,.upm{font-size:15px;color:var(--soft)}.upm:empty{display:none}.upm.bad{color:var(--coral);font-weight:700}
.upbox audio{width:100%}.upr{display:flex;flex-wrap:wrap;gap:10px}`;
  document.head.appendChild(css);
  return {open, close, prepare, send};
})();
