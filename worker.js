// Roll & Speak – AI upgrade service (Cloudflare Worker)
// Keeps your Gemini API key secret. The website sends the question + student answer here,
// this Worker asks Gemini, and sends back the upgraded answer as JSON.
//
// Settings (Cloudflare dashboard → your Worker → Settings → Variables and Secrets):
//   GEMINI_API_KEY  (Secret, required)  – your key from https://aistudio.google.com/apikey
//   ALLOWED_ORIGIN  (Text, optional)    – e.g. https://ipasslanguagehub.github.io  (blocks other websites)
//   MODEL           (Text, optional)    – defaults to gemini-flash-latest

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
    try { body = await request.json(); } catch { return json({ error: "Bad JSON" }, 400, cors); }
    const question = String(body.question || "").slice(0, 400);
    const answer = String(body.answer || "").slice(0, 3000);
    const level = String(body.level || "IELTS Speaking Part 3, target band 6-6.5 (B2)").slice(0, 120);
    const secs = Math.min(Math.max(parseInt(body.secs) || 60, 15), 300);
    if (!question || !answer) return json({ error: "Missing question or answer" }, 400, cors);

    const prompt = `You are a warm, encouraging English speaking teacher for Vietnamese students, level: ${level}.
A student was asked this speaking question and answered out loud in ${secs} seconds. The text is a speech-to-text transcript, so ignore missing punctuation and capital letters.

QUESTION: ${question}
STUDENT'S ANSWER: ${answer}

Write an upgraded version of THEIR answer: keep their own ideas and facts, fix grammar, add better words, linking words and one extra detail or reason. Keep it at a level just above theirs, natural for speaking aloud. Length: ${secs >= 60 ? "about 70-120 words" : "about 40-70 words"} for B1 and above, 30-50 words for A1-A2. For IELTS-style levels, use a clear structure: direct answer, reason, example, short conclusion. Do not invent big new stories.
Return ONLY JSON with this shape:
{"praise":"one short sentence praising something specific they did well",
"upgraded":"the upgraded answer",
"changes":[{"from":"short phrase they said","to":"better phrase","why":"very simple reason, max 10 words"}],
"words":[{"word":"useful new word or phrase from the upgraded answer","vi":"Vietnamese meaning"}],
"tip":"one short speaking tip for next time"}
Give 2-4 changes and 3-5 words. If the answer is off-topic or nearly empty, still be kind and write a simple model answer using any words they said.`;

    const model = (env.MODEL || "gemini-flash-latest").trim();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
      }),
    });
    if (r.status === 429) return json({ error: "Too many requests" }, 429, cors);
    if (!r.ok) return json({ error: "AI error", status: r.status, detail: (await r.text()).slice(0, 300) }, 502, cors);

    const data = await r.json();
    const text = (data.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("");
    try {
      const clean = text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1);
      return json(JSON.parse(clean), 200, cors);
    } catch {
      return json({ error: "Could not read AI answer" }, 502, cors);
    }
  },
};

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });
}
