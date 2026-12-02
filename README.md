# Roll & Speak

Speaking practice for students: roll the dice to get a question, answer out loud for 60 seconds, then get an AI-upgraded version of your answer, with the changes, new words in Vietnamese and a speaking tip.

- `index.html`: the app
- `config.js`: where you paste your AI link (one line)
- `worker.js`: the small AI service that runs on Cloudflare and keeps your Gemini key secret

Students should use **Google Chrome** (on a computer or Android). Voice-to-text uses Chrome's built-in speech recognition. In other browsers, students type their answer instead.

---

## Teacher setup (about 10 minutes, free)

### 1. Get a free Gemini API key
1. Go to https://aistudio.google.com/apikey and sign in with a Google account.
2. Click **Create API key** and copy it. Keep it private and never put it in this GitHub repo.

### 2. Create the Cloudflare Worker
1. Sign up free at https://dash.cloudflare.com.
2. Go to **Workers & Pages → Create → Create Worker**, name it `roll-and-speak`, then click **Deploy**.
3. Click **Edit code**, delete everything, paste in all of `worker.js` from this repo, then click **Deploy**.
4. Go back to the Worker, then **Settings → Variables and Secrets → Add**:
   - Type **Secret**, name `GEMINI_API_KEY`, value: your key from step 1.
   - (Recommended) Type **Text**, name `ALLOWED_ORIGIN`, value `https://ipasslanguagehub.github.io`. Only your website can use the Worker after that.
5. Copy the Worker link shown at the top, for example `https://roll-and-speak.yourname.workers.dev`.

### 3. Connect the app
1. In this GitHub repo, open `config.js`, click the ✏️ pencil icon, and paste the Worker link between the quotes:
   ```js
   aiUrl: "https://roll-and-speak.yourname.workers.dev"
   ```
2. Click **Commit changes**.

### 4. Turn on GitHub Pages
**Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
After about 1 minute the app is live at `https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/`.

---

## Topics
Students choose a topic first (1 Art, 2 Education, 3 Technology, 4 Environment, 5 Work and careers, 6 Health, 7 Family, 8 Travel and tourism, 9 Media and news, 10 Shopping, 11 Cities and housing, 12 Sport), then roll the dice for a question from that topic.

To send students straight to one topic, add `?topic=` to the link, for example:
`https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/?topic=environment`
(topic codes: art, education, technology, environment, work, health, family, travel, media, shopping, cities, sport)

## Changing the questions
On the website, choose a topic, open **Teacher settings** at the bottom of the page, paste the questions and click **Save**. Each topic keeps its own list. This saves them **on that computer only**.

To change the questions for **all students**, edit the `TOPICS` list near the top of the script in `index.html`. To add a topic, copy one `{id:..., name:..., text:...}` block. Use this format for the questions:

```
A. Topic name
1. First question?
2. Second question?
B. Another topic
3. ...
```

## If the upgrade doesn't work
- "AI upgrade is not connected yet": `config.js` is still empty (step 3).
- "Something went wrong": open the Worker link in a browser. If it says `Use POST`, the Worker is running, so check that `GEMINI_API_KEY` is set correctly.
- "Too many tries": the free Gemini plan has a per-minute limit. Wait a minute.
- "The AI is very busy": Google's Gemini servers were overloaded (error 503). The app already retries 3 times, and the Worker switches to backup models (`gemini-2.5-flash`, `gemini-flash-lite-latest`, `gemini-2.5-flash-lite`). If it still fails, wait a minute and try again.
- **After changing `worker.js` in this repo, you must paste it into Cloudflare again** (Worker → Edit code → paste → Deploy). GitHub does not update the Worker by itself.
