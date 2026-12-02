// Roll & Speak – AI upgrade service (Cloudflare Worker)
// Keeps your Gemini API key secret. The website sends the question + student answer here,
// this Worker asks Gemini, and sends back the upgraded answer as JSON.
//
// Settings (Cloudflare dashboard → your Worker → Settings → Variables and Secrets):
//   GEMINI_API_KEY  (Secret, required)  – your key from https://aistudio.google.com/apikey
//   ALLOWED_ORIGIN  (Text, optional)    – e.g. https://ipasslanguagehub.github.io  (blocks other websites)
//   MODEL           (Text, optional)    – defaults to gemini-flash-latest
//   SHEET_URL       (Secret, optional)  – your Google Apps Script web app link (saves student work to Google Sheets)
//   SHEET_SECRET    (Secret, optional)  – the same password you typed in the Apps Script (SECRET = "...")

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "*").trim();
    const cors = {
      "Access-Control-Allow-Origin": allowed === "*" ? "*" : allowed,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return json({ error: "Use POST" }, 405, cors);
    if (allowed !== "*" && origin !== allowed) return json({ error: "Not allowed" }, 403, cors);
    if (!env.GEMINI_API_KEY) return json({ error: "Missing GEMINI_API_KEY" }, 500, cors);

    let body;
    try { body = JSON.parse(await request.text()); } catch { return json({ error: "Bad JSON" }, 400, cors); }

    // Student work log → Google Sheets (through Apps Script). The sheet link and password stay secret here.
    if (new URL(request.url).pathname === "/log") {
      if (!env.SHEET_URL || !env.SHEET_SECRET) return json({ ok: false, error: "Sheet not connected" }, 200, cors);
      const clip = (v, n) => String(v == null ? "" : v).slice(0, n);
      const row = {
        secret: String(env.SHEET_SECRET).trim(),
        type: body.type === "upgrade" ? "upgrade" : "attempt",
        id: clip(body.id, 40), name: clip(body.name, 60), cls: clip(body.cls, 40),
        topic: clip(body.topic, 60), group: clip(body.group, 80), question: clip(body.question, 400),
        listens: +body.listens || 0, hint: body.hint ? "Yes" : "No",
        thinkSecs: +body.thinkSecs || 0, speakSecs: +body.speakSecs || 0, limitSecs: +body.limitSecs || 0,
        words: +body.words || 0, answer: clip(body.answer, 3000), upgraded: clip(body.upgraded, 3000),
      };
      try {
        const r = await fetch(env.SHEET_URL, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(row) });
        const txt = await r.text();
        let reply; try { reply = JSON.parse(txt); } catch { reply = null; }
        if (reply && typeof reply.ok === "boolean") return json(reply, 200, cors);
        // Not JSON: usually a wrong SHEET_URL, or the Apps Script was not deployed for "Anyone".
        return json({ ok: false, error: "sheet link problem", status: r.status, detail: txt.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 200) }, 200, cors);
      } catch (e) {
        return json({ ok: false, error: e.message }, 200, cors);
      }
    }

    const question = String(body.question || "").slice(0, 900);
    const part = [1, 2, 3].includes(+body.part) ? +body.part : 0;
    const answer = String(body.answer || "").slice(0, 3000);
    const level = String(body.level || "IELTS Speaking, target band 6-6.5 (B2)").slice(0, 120);
    const secs = Math.min(Math.max(parseInt(body.secs) || 60, 15), 300);
    if (!question || !answer) return json({ error: "Missing question or answer" }, 400, cors);

    const partNote = part === 1 ? "\nThis is IELTS Speaking Part 1 (short interview about the student's own life)."
      : part === 2 ? "\nThis is IELTS Speaking Part 2 (long turn). The question is a cue card: the student had 1 minute to prepare and should speak for up to 2 minutes, covering every point on the card."
      : part === 3 ? "\nThis is IELTS Speaking Part 3 (two-way discussion about wider, more abstract ideas)." : "";
    const lengthRule = part === 1 ? "about 35-60 words for B1 and above, 25-40 words for A1-A2"
      : part === 2 ? "about 200-260 words for B1 and above, 120-160 words for A1-A2"
      : secs >= 60 ? "about 70-120 words for B1 and above, 30-50 words for A1-A2" : "about 40-70 words for B1 and above, 30-50 words for A1-A2";
    const structure = part === 1 ? "Use a natural, friendly structure: direct answer, then a reason or a short personal detail. Do not make it sound like an essay."
      : part === 2 ? "Tell it as a story that covers each point on the card in order and ends with the 'explain' point; use past tenses where it fits and a few linking phrases (To begin with, What I remember most is, The reason why...)."
      : "For IELTS-style levels, use a clear structure: direct answer, reason, example, short conclusion.";
    const prompt = `You are a warm, encouraging English speaking teacher for Vietnamese students, level: ${level}.
A student was asked this speaking question and answered out loud in ${secs} seconds.${partNote} The text is a speech-to-text transcript, so ignore missing punctuation and capital letters.

QUESTION: ${question}
STUDENT'S ANSWER: ${answer}

Write an upgraded version of THEIR answer: keep their own ideas and facts, fix grammar, add better words, linking words and one extra detail or reason. Keep it at a level just above theirs, natural for speaking aloud. Length: ${lengthRule}. ${structure} Do not invent big new stories.
Return ONLY JSON with this shape:
{"praise":"one short sentence praising something specific they did well",
"upgraded":"the upgraded answer",
"changes":[{"from":"short phrase they said","to":"better phrase","why":"very simple reason, max 10 words"}],
"words":[{"word":"useful new word or phrase from the upgraded answer","vi":"Vietnamese meaning"}],
"tip":"one short speaking tip for next time"}
Give 2-4 changes and 3-5 words. If the answer is off-topic or nearly empty, still be kind and write a simple model answer using any words they said.`;

    // Try the main model first. If Google says it is busy (503/500) or out of quota (429),
    // wait a moment and retry, then switch to backup models.
    const main = (env.MODEL || "gemini-flash-latest").trim();
    const models = [...new Set([main, "gemini-flash-lite-latest", "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"])];
    const reqBody = JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
    });

    let last = { status: 0, detail: "" };
    let all429 = true;
    for (const model of models) {
      for (let attempt = 0; attempt < 2; attempt++) {
        if (attempt > 0) await sleep(1200);
        let r;
        try {
          r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
            body: reqBody,
          });
        } catch (e) {
          last = { status: 0, detail: `${model}: ${e.message}` }; all429 = false;
          continue;
        }
        if (r.ok) {
          const data = await r.json();
          const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
          try {
            const clean = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
            return json(JSON.parse(clean), 200, cors);
          } catch {
            last = { status: 200, detail: `${model}: could not read AI answer` }; all429 = false;
            continue; // try again / next model
          }
        }
        last = { status: r.status, detail: `${model}: ${(await r.text()).slice(0, 200)}` };
        if (r.status !== 429) all429 = false;
        if (r.status === 404 || r.status === 400) break;           // model name not available → next model
        if (r.status === 401 || r.status === 403) return json({ error: "AI key problem", status: r.status, detail: last.detail }, 502, cors);
        if (r.status === 429) break;                               // quota for this model → next model
        // 500 / 503 (busy): retry once, then next model
      }
    }
    if (all429) return json({ error: "Too many requests" }, 429, cors);
    return json({ error: "AI busy", status: last.status, detail: last.detail }, 503, cors);
  },
};

function sleep(ms) { return new Promise(res => setTimeout(res, ms)); }

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
}
