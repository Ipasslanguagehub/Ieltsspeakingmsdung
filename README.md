[README.md](https://github.com/user-attachments/files/36152634/README.md)
# Roll & Speak

Speaking practice for students: roll the dice to get a question, answer out loud for 60 seconds, then get an AI-u# Roll & Speak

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

## Saving student work to Google Sheets
Students enter their name and class once (the button at the top right). Their device remembers it, so they don't sign in again. On a shared computer, the next student clicks the name button to change it.

Each answer is saved as one row in your Google Sheet, with one tab per topic (tabs are created automatically):
Date & time · Name · Class · Question group · Question · Times listened · Used hint · Thinking time · Speaking time · Time limit · Words · Student answer · Upgraded answer.

Setup (about 5 minutes, free):
1. Open your Google Sheet → **Extensions → Apps Script**. Delete everything, paste in all of `sheet-script.gs` from this repo.
2. On the line `const SECRET = 'CHANGE-ME-to-a-long-password';` replace the text between the quotes with your own long password. Click 💾 **Save**.
3. Click **Deploy → New deployment** → ⚙️ **Select type: Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**, allow access with your Google account, then copy the **Web app URL**.
4. In Cloudflare → your Worker → **Settings → Variables and Secrets**, add two **Secrets**:
   - `SHEET_URL` = the Web app URL from step 3
   - `SHEET_SECRET` = the password from step 2
5. Paste the latest `worker.js` into Cloudflare (Edit code → paste → Deploy).

If you change `sheet-script.gs` later: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy** (the URL stays the same).

## Speaking Parts
- **Part 1** – interview: short personal questions (12 topics, 30 seconds). The question is read aloud; **🔊 Listen again** and **👁 See the question** (opens after two listens) are right under it.
- **Part 2** – long turn: 33 cue cards in 6 topics, no dice. Every card is a small lesson with 3 parts: Explore the ideas (plan), Learn the words (Words, Match, Word Rush, Complete), Practise the test (1 minute to prepare, up to 2 minutes to speak). Lessons are in `speaking-cards.js` (the same file as on the ielts-class and ieltsmsdung082026 sites), one entry for each card title. Link to one card: `#p2/objects/7`.
  Homework item: `rs:2:<topic>:c-<code of the card>:<random>`; each finished part is one result with score 1, 2 or 3 (= which part).
- **Part 3** – discussion: longer answers (12 topics, 60 seconds).

Link straight to a part and topic: `?part=2&topic=people`, `?part=1&topic=hometown`, `?part=3&topic=art`.
In Google Sheets, tabs are named by part: `P1 Hometown`, `P2 People`, `P3 Art`.

Part 2 question format (Teacher settings):
```
Describe a teacher you remember well.
- who this teacher was
- what subject he or she taught
and explain why you remember this teacher.
```

## My words on every device (sync)
Each student's word bank is saved in the browser **and** in the Google Sheet (tab **Word banks**, one row per student), so the same name + class gets the same words on any phone or computer – in Roll & Speak and on the lesson pages (`wordsync.js`, Worker route `/words`).
Setup (once): paste the new `worker.js` into Cloudflare → Deploy; paste the new `sheet-script.gs` into Apps Script, put your own password in the SECRET line, then Deploy → Manage deployments → ✏️ → Version: New version → Deploy (the link stays the same). Opening the Web app link should say "version 3".
If the sheet can't be reached, the pages show "Offline – saved on this device only" and sync later.
Note: anyone who types the same name and class sees that word bank.

## Assignments (lesson site)
The lesson site (repo ieltsmsdung082026) has a teacher page, `teacher.html`, to create assignments with a start time and a deadline and to see reports in the web app.
It uses the Worker route `/class` and the sheet script (version 7), which stores the tabs **Assignments** and **Results** (version 7 also saves each answer, so the teacher page shows right/wrong per question).
Set `TEACHER_PASSWORD` (line 5 of `sheet-script.gs`) – the teacher page asks for it.

## Lesson topics
- Lesson 2's speaking activity has its own built-in dice game on the lesson page (not this app).
- `?open=words` opens My words straight away (used by the lesson pages).

## Review sessions
Part 1 ideas, sample answers and vocabulary examples are written for a **Grade 11 student at a public high school in a small town in northern Vietnam** (Phu Tho province): morning school, extra classes, a family shop, Zalo class groups, milk tea and karaoke with friends.

Every topic in Parts 1 and 3 has these on the topic page (Part 2 has them in every cue-card lesson instead):
- **Key ideas** – Part 3 shows two sides of each issue ("One view / Another view"); Part 1 has one card per question with 3 detailed ideas and a "You could say" model sentence (🔊 to listen).
- **Up-to-date facts** with their source (UN 2025, ITU 2025, UN Tourism 2026, Reuters Institute 2025, WEF 2025, WHO, Our World in Data).
- **Topic vocabulary** – one list per topic (8–12 words/phrases) with Vietnamese meaning, **synonyms** where natural ones exist, an **example sentence** for every item, and **\*** for less common words. Click any word or synonym to hear it; + Save adds it (with its example and synonyms) to My words. Edit in `reviews/vocab.js`.
- **Sentence structures** – simple and more advanced, with examples.
- **Links** to read, watch or listen (BBC Learning English, British Council, IELTS.org, UN, WHO…), opening in a new tab.

**Pronunciation:** click any word (review, sample vocabulary, My words, flashcards) to hear it – a real recording from the free Dictionary API (dictionaryapi.dev) when available, otherwise the browser voice. IPA is shown only for B2-level / long / less common words (3+ syllables or 9+ letters, plus a short list of rare short words), not for everyday words. Results are cached on each device.

Edit the content in `reviews/` and rebuild `reviews.js` by joining the files (see the top of `reviews.js`).

## Sample answers (no AI needed)
Every built-in question (Part 1, 2 and 3 – 195 in total) has a ready-made sample answer in `samples.js`, with highlighted vocabulary and Vietnamese meanings. After answering, students press **💡 Sample answer** to see it, listen to it, save words (with the example sentence) to **My words**, or **Try again using these words**. This works even when the AI limit is used up.

All sample answers, the vocabulary example sentences, the Part 1 "You could say" sentences, the Part 3 key ideas and the sentence-structure examples are written at **Band 7** (natural, less common vocabulary and idioms, a range of complex sentences, clear linking). Part 1 and Part 2 samples follow the same student: a Grade 11 student in a small town in Phu Tho.

To edit samples, change the files in `samples/` (one line per question: `S("question", "answer", "phrase=meaning; phrase=meaning", "Step: key words | Step: key words")`), then rebuild `samples.js` by joining them (see the top of `samples.js`). Teacher-made questions don't have samples, so the button doesn't appear for them.

## 📚 Vocabulary homework
In the homework form each task is **Part → Topic → Task**. The task **📚 Vocabulary (all 3 activities)** means 🧩 match the meanings + 🎮 Word Rush + ✍️ complete the sample answers. Students see it as one task ("1 of 3", with Continue opening the next activity), and it is only done when all three are finished. In "Who has done it?" it is one column with the score of each activity. (Homework given before this change keeps its separate vocabulary tasks; if you edit it, they become one 📚 Vocabulary task.)

## 🎯 Homework with questions you choose
On the teacher page → 📚 Homework → Task: **🎯 Speaking: questions I choose**. Pick the part and topic, then tick the exact questions (or cue cards). Each ticked question becomes its own task: the student's **Start** button opens that question directly (no dice), and it is ticked off when they finish answering it. "Who has done it?" shows one column per question. If you later change a question's wording in the app, homework that used the old wording asks students to answer any question on that topic instead.

## 📖 Topic overview (teacher page)
On the teacher page, the **📖 Topic overview** tab lists, for every topic in Parts 1, 2 and 3: all the questions (Part 2: the cue cards with their points), the topic words from "Learn the words" (Vietnamese, synonyms, Band 7 example) and the key phrases from the sample answers (with the question number). Filter by part or topic, search for a word, print it / save it as a PDF, or download it as a CSV file for Excel. It updates itself whenever the questions, `reviews/` or `samples/` change.

## 📝 Answer outline (optional aid)
While thinking and speaking, students can press **📝 Outline** next to Start. It shows the key points of a Band 7 answer as short key words (for Part 2, one step for each point on the cue card, then "Why"), so students build their own sentences instead of reading a model. The outline is the 4th part of each `S(...)` line in `samples/`. Teacher-made questions get a general plan for the part (Part 1: answer → reason → detail → extra; Part 3: opinion → reason → example → other side → conclusion). Pressing it is saved in the sheet: the **Used hint** column says `Outline` or `Yes + outline`, and the teacher page shows "used outline" (needs the latest `worker.js` in Cloudflare).

## My answers
The **My answers** button (top right) shows every answer the student has given: the question, what they said and the upgraded answer side by side, with date, part, topic and speaking time. Students can filter by Part, search, listen to the upgraded answer, and delete entries. Students don't have to upgrade straight away: after answering they can press **Next question (upgrade later)**, then upgrade answers one by one or press **✨ Upgrade all waiting answers** in My answers (upgrades also go to the Google Sheet). Saved on the student's device (the last 300 answers). The newest day is at the top; inside a day the answers go from the first question to the last.

## 📎 Upload your answer
Next to Start speaking (and on every question of the practice tests) students can press **📎 Upload your answer** to send a recording made on their own phone or computer: M4A, MP3, WAV, OGG or the sound of a video, up to 5 minutes. The app (`upload-answer.js`) makes a small MP3 of it (about 0.24 MB per minute) and sends it to the same Drive folder as other recordings; the Worker writes down the words, so the upgrade, homework and band score work as usual. The row in the sheet and on the teacher page says `📎 uploaded`. In a practice test the 15-minute clock keeps running. No change is needed in Cloudflare or Apps Script.

## Estimated band score
After a student answers 5 different questions in one topic (Part 1, 2 or 3), the **📊 See my band score** button unlocks above the dice. The AI acts as an IELTS examiner and uses the IELTS Speaking band descriptors to estimate Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy (whole bands), plus an overall band, with reasons, strengths and next steps. Pronunciation is not scored because the AI only sees the text. The estimate is also saved in the topic's tab in Google Sheets (Question group: BAND SCORE ESTIMATE). Needs the latest `worker.js` in Cloudflare.

## Practice tests (practice-test.html, practice-test-01.html …)
The 🎯 Practice test button (next to My homework) opens a list of tests from `practice-test.html`. Each test is its own page, for example `practice-test-01.html`. To add one, copy a test page, rename it, and add one line to the `TESTS` list in `practice-test.html`.

Test 01: a 15-minute speaking test. Part 1: 6 questions from 3 random topics (Computers / Tablets, Collecting things, Being polite, Shoes), rolled on the dice, 30 seconds each; the 2 questions of a topic come one after another. Part 2: the cue card "Describe a place you often go to but don't like", 1 minute to prepare and up to 2 minutes to speak. Part 3: 5 questions rolled on the dice from 6, 50 seconds each. Students must be logged in. The band score is estimated after the test and needs the latest `worker.js`. The Worker takes at least `SCORE_MIN` answers (default 10) and reads at most `SCORE_MAX` (default 16); set these as Text variables in Cloudflare to change them, no code change needed.

## My words (vocabulary bank)
After an upgrade, students press **+ Save** next to any new word or better phrase. The **My words** button (top right) opens their bank:
- **My words** – list with meaning, example sentence from their answer, listen button; they can add their own words and edit meanings.
- **Flashcards** – spaced repetition: "I knew it" moves a word up a level (review after 1, 2, 4, 7 days); level 5 = learned. "Say a sentence with it" checks they use the word (Chrome/Edge).
- **Quiz** – see the Vietnamese meaning, choose the English word (needs 4+ words with meanings).

Words are saved on the student's device, separately for each name + class.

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

## Daily AI limit per student

The free Gemini key gives the whole class **one shared daily quota** for Flash-Lite (about 500 requests a day on a free key – Google no longer prints the number, so check yours at aistudio.google.com/rate-limit). Without a limit, a few students could use it all up before the others start.

The Worker now shares it out equally: **free daily requests ÷ number of students in accounts.js**. With 500 requests and 25 students, each student gets **20 AI uses a day**. "Upgrade my answer" and "See my band score" use the same allowance. Only answers that really come back count, so a busy or failed try is free. Students see "✨ AI uses left today: 17 of 20" under the buttons. The counts reset when Google's quota does: midnight Pacific time = **3 pm in Vietnam** (2 pm from March to early November).

**Turn it on (one time, 3 minutes):**
1. Paste the new **worker.js** into Cloudflare (your Worker → Edit code → paste → Deploy).
2. Cloudflare → **Storage & Databases → KV → Create** → name it `rollandspeak-usage`.
3. Your Worker → **Settings → Bindings → Add → KV namespace**. Variable name: `USAGE`, namespace: `rollandspeak-usage` → Deploy.
4. Optional (Settings → Variables and Secrets, Text):
   - `FREE_DAILY_REQUESTS` – if AI Studio shows a number other than 500 for your Flash-Lite model.
   - `STUDENT_DAILY_LIMIT` – to choose the number yourself (e.g. a lower one, so you keep some for testing).

When you add a new class to accounts.js, the limit goes down automatically (e.g. 50 students → 10 each). Without step 2–3 the limit still works, but only roughly (Cloudflare can't share the counts between its servers).

## If the upgrade doesn't work
- "AI upgrade is not connected yet": `config.js` is still empty (step 3).
- "Something went wrong": open the Worker link in a browser. If it says `Use POST`, the Worker is running, so check that `GEMINI_API_KEY` is set correctly.
- **"Location not supported … the Google Sheet relay failed"** (students see "The AI is not set up correctly"): Gemini refuses requests from some Cloudflare locations, so the Worker sends them through your Google Sheet script. The script needs permission to connect to Gemini: open the sheet → Extensions → Apps Script → paste the newest `sheet-script.gs` (keep your two passwords on lines 4–5) → choose **authorizeAI** in the function list at the top → press **▶ Run** → Allow. Then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. Opening the Web app link should say "version 10".
- **The app only uses Flash-Lite** (`gemini-flash-lite-latest`), the Gemini model with the biggest free limit, for both the upgraded answer and the band score. The Worker no longer falls back to Flash (its free limit is tiny, so it wasted requests). At most 2 requests per click, and the second one only when Google is busy (error 503). To use another model, set `MODEL` (and optionally `BACKUP_MODEL`) in the Worker's Variables.
- "Lots of students are using the AI right now. You are in the queue…": the whole class clicked at the same moment and Google's **per-minute** limit was reached. The app now waits (10–60 seconds, with a countdown) and tries again by itself, up to 4 times – students don't need to do anything. "Upgrade all waiting answers" waits too.
- "The free AI limit is used up": only shown when Google says the **daily** limit is used. It resets at 3 pm Vietnam time. Check usage at aistudio.google.com.
- **After changing `worker.js` in this repo, you must paste it into Cloudflare again** (Worker → Edit code → paste → Deploy). GitHub does not update the Worker by itself.

---

## Student accounts (log-in)

Only students listed in `accounts.js` can use the app. They log in once with a username and password and stay logged in on that device (the **Log out** button is in the name box at the top right).

- Username = full name without accents, all joined, lower case (e.g. Nguyễn Văn An → `nguyenvanan`).
- The sheet log shows each student's full name and class (`cls`) from `accounts.js`.
- Passwords are not written in the file. Each line keeps only a fingerprint: SHA-256 of `username:password`.
- To add a class or a student, ask Claude, or make the fingerprint yourself (any online SHA-256 tool, text `username:password`) and add a line like the others.

Class **msha2026**: 25 students.

### Students choose their own password

After logging in with the class password, a student is asked to choose their own password ("Not now" skips it). They can also change it any time: tap their name at the top right → **Change password**. The new password works on every device.

- The new password is saved in your Google Sheet, tab **Accounts**, as a fingerprint only (you cannot read it, and neither can anyone else).
- **Forgot password?** Open the teacher page → **🔑 Passwords** tab, choose the class and the student, and press **Reset this student's password**. Their password goes back to the class password. (You can also delete that student's row in the **Accounts** tab by hand, which does the same thing.)
- Setup for this button: paste the new `sheet-script.gs` into Apps Script (keep your own SECRET and TEACHER_PASSWORD lines) and deploy a new version **before** pasting the new `worker.js` into Cloudflare. Until both are updated, the button says the teacher page is not switched on yet.
- Log-ins are checked by the Worker (route `/account`), which reads the class list from `accounts.js` on the website.

Setup (once): paste the new `worker.js` into Cloudflare → **Deploy**; paste the new `sheet-script.gs` into Apps Script (put your own passwords back in the SECRET and TEACHER_PASSWORD lines), then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Opening the Web app link should say "version 9" (see "Teacher page" below – one update switches on both). Until then, students log in with the class password and "Change password" says it is not switched on yet.

---

## Teacher page: listen to students' answers

Open **https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/teacher.html** (also linked in "Teacher settings" at the bottom of the app) and type your teacher password (TEACHER_PASSWORD in Apps Script).

- Choose a class and how many days back, type a student's name, or tick "Only with recordings".
- Answers go from the first question to the last: inside each homework, and inside each day for other practice (newest day first).
- Click a student to see each question, how long they spoke, their words (speech-to-text) and the upgraded answer, then press **▶ Play recording**.
- Recordings are saved in your Google Drive, folder **Roll & Speak recordings** (about 0.12 MB per minute). Only you can open them. Each recording is also listed in the sheet tab **Recordings**, and linked in the answer's row (column **Recording**).
- Recording works on computers (Chrome or Edge). On phones and tablets the app only does speech-to-text, because recording and speech-to-text at the same time can break the microphone there; you still see their words.
- Recordings older than 30 days are moved to the Drive trash automatically (Google empties the trash 30 days later). Change `KEEP_DAYS` in `sheet-script.gs` to keep them longer or shorter. A class of 25 doing about 15 answers a week each uses roughly 350–400 MB at most.
- You can also delete files in the folder yourself; the page will say "deleted" for those.

Setup (once):
1. Cloudflare: paste the new `worker.js` → **Deploy**.
2. Apps Script: paste the new `sheet-script.gs`, put your own passwords back in the SECRET and TEACHER_PASSWORD lines → 💾 Save → **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Google will ask you to allow access to **Google Drive** (for the recordings folder): click **Allow**.
3. Open the Web app link: it should say "version 9".

---

## Homework

**Teacher:** open the teacher page → **📚 Homework**. Give it a title and a class (e.g. `msha2026`), choose when students see it and the deadline, and add tasks: a part, a topic and how many answers (e.g. *Part 3 · Art – 3 answers*). Click **Give this homework**.
- **Who has done it?** shows every student in the class (from `accounts.js`) with their progress for each task. Click a name to read and listen to their answers.
- **Edit** keeps students' progress for tasks you did not change. **Delete** hides the homework from students; their answers stay in the sheet.

**Students:** the **📚 My homework** button (with the number still to do) and the homework cards at the top of the app. On phones the cards are in one column; on computers and iPads they are in one row (scroll sideways if there are many). **Start** opens the right part and topic. Every answer they give on that topic counts, until the task is done.

Homework is kept in the sheet tabs **Assignments** and **Results** (sheet script version 9 – nothing new to set up).

---

## Topic page: 3 columns

When a student chooses a topic they see **1 · Learn the words**, **2 · Explore the ideas** and **3 · Roll the dice** side by side on a computer (screens 1100 px wide or more). On phones and iPads the three are tabs at the top.

**🎧 Listen and write the key words:** a topic listed in `listen-notes.js` (now Part 1 Fashion) has 2 steps: a listening activity like IELTS Listening Part 4 (question, recording, notes with numbered gaps), then Roll the dice. The recording is the question's sample answer from `samples/`. A Part 1 topic can hold a group of Part 3 questions: name the group in `long:` and those questions get 60 seconds.

**✍️ Gap-filling dictation:** a topic listed in `dictations.js` (now Part 1 Hometown) has 4 steps: **3 · Do the gap-filling dictation** comes before **4 · Roll the dice**. Students listen to each sample answer (normal or slower), write the missing words, check, and can save the phrases to My words. The work is kept on the student's device only. To add one, copy the Hometown block in `dictations.js`; GitHub records the answers by itself.

Learn the words (all from the topic's word list in `reviews.js` and the sample answers in `samples.js`, so they work for every topic with no AI):
- **📖 Words** – the topic words with meaning, synonyms, example, pronunciation and + Save.
- **🧩 Match** – drag each Vietnamese meaning to its word (or tap the meaning, then the word). 12-word topics are played in two rounds.
- **🎮 Word Rush** – a 60-second game: hear the word, read its meaning, or fill the gap in a sentence; pick the right word from 4. Points, streak bonus and a personal best for each topic.
- **✍️ Complete** – the topic's sample answers with the key phrases taken out; students drag them back into the gaps, check, and listen to the full answer.

**Homework:** on the teacher page each task now has a type: 🎲 Speaking (number of questions), 🧩 Match, 🎮 Word Rush, ✍️ Complete, or 💡 Explore the ideas (students press "✅ I've read these ideas"). Students' **Start** button opens the right column and activity. The report shows ✅ and the score (right the first time / total) for activities. Nothing new to set up in the sheet or Worker.
pgraded version of your answer, with the changes, new words in Vietnamese and a speaking tip.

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

## Saving student work to Google Sheets
Students enter their name and class once (the button at the top right). Their device remembers it, so they don't sign in again. On a shared computer, the next student clicks the name button to change it.

Each answer is saved as one row in your Google Sheet, with one tab per topic (tabs are created automatically):
Date & time · Name · Class · Question group · Question · Times listened · Used hint · Thinking time · Speaking time · Time limit · Words · Student answer · Upgraded answer.

Setup (about 5 minutes, free):
1. Open your Google Sheet → **Extensions → Apps Script**. Delete everything, paste in all of `sheet-script.gs` from this repo.
2. On the line `const SECRET = 'CHANGE-ME-to-a-long-password';` replace the text between the quotes with your own long password. Click 💾 **Save**.
3. Click **Deploy → New deployment** → ⚙️ **Select type: Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy**, allow access with your Google account, then copy the **Web app URL**.
4. In Cloudflare → your Worker → **Settings → Variables and Secrets**, add two **Secrets**:
   - `SHEET_URL` = the Web app URL from step 3
   - `SHEET_SECRET` = the password from step 2
5. Paste the latest `worker.js` into Cloudflare (Edit code → paste → Deploy).

If you change `sheet-script.gs` later: **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy** (the URL stays the same).

## Speaking Parts
- **Part 1** – interview: short personal questions (12 topics, 30 seconds). The question is read aloud; **🔊 Listen again** and **👁 See the question** (opens after two listens) are right under it.
- **Part 2** – long turn: 33 cue cards in 6 topics, no dice. Every card is a small lesson with 3 parts: Explore the ideas (plan), Learn the words (Words, Match, Word Rush, Complete), Practise the test (1 minute to prepare, up to 2 minutes to speak). Lessons are in `speaking-cards.js` (the same file as on the ielts-class and ieltsmsdung082026 sites), one entry for each card title. Link to one card: `#p2/objects/7`.
  Homework item: `rs:2:<topic>:c-<code of the card>:<random>`; each finished part is one result with score 1, 2 or 3 (= which part).
- **Part 3** – discussion: longer answers (12 topics, 60 seconds).

Link straight to a part and topic: `?part=2&topic=people`, `?part=1&topic=hometown`, `?part=3&topic=art`.
In Google Sheets, tabs are named by part: `P1 Hometown`, `P2 People`, `P3 Art`.

Part 2 question format (Teacher settings):
```
Describe a teacher you remember well.
- who this teacher was
- what subject he or she taught
and explain why you remember this teacher.
```

## My words on every device (sync)
Each student's word bank is saved in the browser **and** in the Google Sheet (tab **Word banks**, one row per student), so the same name + class gets the same words on any phone or computer – in Roll & Speak and on the lesson pages (`wordsync.js`, Worker route `/words`).
Setup (once): paste the new `worker.js` into Cloudflare → Deploy; paste the new `sheet-script.gs` into Apps Script, put your own password in the SECRET line, then Deploy → Manage deployments → ✏️ → Version: New version → Deploy (the link stays the same). Opening the Web app link should say "version 3".
If the sheet can't be reached, the pages show "Offline – saved on this device only" and sync later.
Note: anyone who types the same name and class sees that word bank.

## Assignments (lesson site)
The lesson site (repo ieltsmsdung082026) has a teacher page, `teacher.html`, to create assignments with a start time and a deadline and to see reports in the web app.
It uses the Worker route `/class` and the sheet script (version 7), which stores the tabs **Assignments** and **Results** (version 7 also saves each answer, so the teacher page shows right/wrong per question).
Set `TEACHER_PASSWORD` (line 5 of `sheet-script.gs`) – the teacher page asks for it.

## Lesson topics
- Lesson 2's speaking activity has its own built-in dice game on the lesson page (not this app).
- `?open=words` opens My words straight away (used by the lesson pages).

## Review sessions
Part 1 ideas, sample answers and vocabulary examples are written for a **Grade 11 student at a public high school in a small town in northern Vietnam** (Phu Tho province): morning school, extra classes, a family shop, Zalo class groups, milk tea and karaoke with friends.

Every topic in Parts 1 and 3 has these on the topic page (Part 2 has them in every cue-card lesson instead):
- **Key ideas** – Part 3 shows two sides of each issue ("One view / Another view"); Part 1 has one card per question with 3 detailed ideas and a "You could say" model sentence (🔊 to listen).
- **Up-to-date facts** with their source (UN 2025, ITU 2025, UN Tourism 2026, Reuters Institute 2025, WEF 2025, WHO, Our World in Data).
- **Topic vocabulary** – one list per topic (8–12 words/phrases) with Vietnamese meaning, **synonyms** where natural ones exist, an **example sentence** for every item, and **\*** for less common words. Click any word or synonym to hear it; + Save adds it (with its example and synonyms) to My words. Edit in `reviews/vocab.js`.
- **Sentence structures** – simple and more advanced, with examples.
- **Links** to read, watch or listen (BBC Learning English, British Council, IELTS.org, UN, WHO…), opening in a new tab.

**Pronunciation:** click any word (review, sample vocabulary, My words, flashcards) to hear it – a real recording from the free Dictionary API (dictionaryapi.dev) when available, otherwise the browser voice. IPA is shown only for B2-level / long / less common words (3+ syllables or 9+ letters, plus a short list of rare short words), not for everyday words. Results are cached on each device.

Edit the content in `reviews/` and rebuild `reviews.js` by joining the files (see the top of `reviews.js`).

## Sample answers (no AI needed)
Every built-in question (Part 1, 2 and 3 – 195 in total) has a ready-made sample answer in `samples.js`, with highlighted vocabulary and Vietnamese meanings. After answering, students press **💡 Sample answer** to see it, listen to it, save words (with the example sentence) to **My words**, or **Try again using these words**. This works even when the AI limit is used up.

All sample answers, the vocabulary example sentences, the Part 1 "You could say" sentences, the Part 3 key ideas and the sentence-structure examples are written at **Band 7** (natural, less common vocabulary and idioms, a range of complex sentences, clear linking). Part 1 and Part 2 samples follow the same student: a Grade 11 student in a small town in Phu Tho.

To edit samples, change the files in `samples/` (one line per question: `S("question", "answer", "phrase=meaning; phrase=meaning", "Step: key words | Step: key words")`), then rebuild `samples.js` by joining them (see the top of `samples.js`). Teacher-made questions don't have samples, so the button doesn't appear for them.

## 📚 Vocabulary homework
In the homework form each task is **Part → Topic → Task**. The task **📚 Vocabulary (all 3 activities)** means 🧩 match the meanings + 🎮 Word Rush + ✍️ complete the sample answers. Students see it as one task ("1 of 3", with Continue opening the next activity), and it is only done when all three are finished. In "Who has done it?" it is one column with the score of each activity. (Homework given before this change keeps its separate vocabulary tasks; if you edit it, they become one 📚 Vocabulary task.)

## 🎯 Homework with questions you choose
On the teacher page → 📚 Homework → Task: **🎯 Speaking: questions I choose**. Pick the part and topic, then tick the exact questions (or cue cards). Each ticked question becomes its own task: the student's **Start** button opens that question directly (no dice), and it is ticked off when they finish answering it. "Who has done it?" shows one column per question. If you later change a question's wording in the app, homework that used the old wording asks students to answer any question on that topic instead.

## 📖 Topic overview (teacher page)
On the teacher page, the **📖 Topic overview** tab lists, for every topic in Parts 1, 2 and 3: all the questions (Part 2: the cue cards with their points), the topic words from "Learn the words" (Vietnamese, synonyms, Band 7 example) and the key phrases from the sample answers (with the question number). Filter by part or topic, search for a word, print it / save it as a PDF, or download it as a CSV file for Excel. It updates itself whenever the questions, `reviews/` or `samples/` change.

## 📝 Answer outline (optional aid)
While thinking and speaking, students can press **📝 Outline** next to Start. It shows the key points of a Band 7 answer as short key words (for Part 2, one step for each point on the cue card, then "Why"), so students build their own sentences instead of reading a model. The outline is the 4th part of each `S(...)` line in `samples/`. Teacher-made questions get a general plan for the part (Part 1: answer → reason → detail → extra; Part 3: opinion → reason → example → other side → conclusion). Pressing it is saved in the sheet: the **Used hint** column says `Outline` or `Yes + outline`, and the teacher page shows "used outline" (needs the latest `worker.js` in Cloudflare).

## My answers
The **My answers** button (top right) shows every answer the student has given: the question, what they said and the upgraded answer side by side, with date, part, topic and speaking time. Students can filter by Part, search, listen to the upgraded answer, and delete entries. Students don't have to upgrade straight away: after answering they can press **Next question (upgrade later)**, then upgrade answers one by one or press **✨ Upgrade all waiting answers** in My answers (upgrades also go to the Google Sheet). Saved on the student's device (the last 300 answers).

## Estimated band score
After a student answers 5 different questions in one topic (Part 1, 2 or 3), the **📊 See my band score** button unlocks above the dice. The AI acts as an IELTS examiner and uses the IELTS Speaking band descriptors to estimate Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy (whole bands), plus an overall band, with reasons, strengths and next steps. Pronunciation is not scored because the AI only sees the text. The estimate is also saved in the topic's tab in Google Sheets (Question group: BAND SCORE ESTIMATE). Needs the latest `worker.js` in Cloudflare.

## My words (vocabulary bank)
After an upgrade, students press **+ Save** next to any new word or better phrase. The **My words** button (top right) opens their bank:
- **My words** – list with meaning, example sentence from their answer, listen button; they can add their own words and edit meanings.
- **Flashcards** – spaced repetition: "I knew it" moves a word up a level (review after 1, 2, 4, 7 days); level 5 = learned. "Say a sentence with it" checks they use the word (Chrome/Edge).
- **Quiz** – see the Vietnamese meaning, choose the English word (needs 4+ words with meanings).

Words are saved on the student's device, separately for each name + class.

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

## Daily AI limit per student

The free Gemini key gives the whole class **one shared daily quota** for Flash-Lite (about 500 requests a day on a free key – Google no longer prints the number, so check yours at aistudio.google.com/rate-limit). Without a limit, a few students could use it all up before the others start.

The Worker now shares it out equally: **free daily requests ÷ number of students in accounts.js**. With 500 requests and 25 students, each student gets **20 AI uses a day**. "Upgrade my answer" and "See my band score" use the same allowance. Only answers that really come back count, so a busy or failed try is free. Students see "✨ AI uses left today: 17 of 20" under the buttons. The counts reset when Google's quota does: midnight Pacific time = **3 pm in Vietnam** (2 pm from March to early November).

**Turn it on (one time, 3 minutes):**
1. Paste the new **worker.js** into Cloudflare (your Worker → Edit code → paste → Deploy).
2. Cloudflare → **Storage & Databases → KV → Create** → name it `rollandspeak-usage`.
3. Your Worker → **Settings → Bindings → Add → KV namespace**. Variable name: `USAGE`, namespace: `rollandspeak-usage` → Deploy.
4. Optional (Settings → Variables and Secrets, Text):
   - `FREE_DAILY_REQUESTS` – if AI Studio shows a number other than 500 for your Flash-Lite model.
   - `STUDENT_DAILY_LIMIT` – to choose the number yourself (e.g. a lower one, so you keep some for testing).

When you add a new class to accounts.js, the limit goes down automatically (e.g. 50 students → 10 each). Without step 2–3 the limit still works, but only roughly (Cloudflare can't share the counts between its servers).

## If the upgrade doesn't work
- "AI upgrade is not connected yet": `config.js` is still empty (step 3).
- "Something went wrong": open the Worker link in a browser. If it says `Use POST`, the Worker is running, so check that `GEMINI_API_KEY` is set correctly.
- **"Location not supported … the Google Sheet relay failed"** (students see "The AI is not set up correctly"): Gemini refuses requests from some Cloudflare locations, so the Worker sends them through your Google Sheet script. The script needs permission to connect to Gemini: open the sheet → Extensions → Apps Script → paste the newest `sheet-script.gs` (keep your two passwords on lines 4–5) → choose **authorizeAI** in the function list at the top → press **▶ Run** → Allow. Then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. Opening the Web app link should say "version 10".
- **The app only uses Flash-Lite** (`gemini-flash-lite-latest`), the Gemini model with the biggest free limit, for both the upgraded answer and the band score. The Worker no longer falls back to Flash (its free limit is tiny, so it wasted requests). At most 2 requests per click, and the second one only when Google is busy (error 503). To use another model, set `MODEL` (and optionally `BACKUP_MODEL`) in the Worker's Variables.
- "Lots of students are using the AI right now. You are in the queue…": the whole class clicked at the same moment and Google's **per-minute** limit was reached. The app now waits (10–60 seconds, with a countdown) and tries again by itself, up to 4 times – students don't need to do anything. "Upgrade all waiting answers" waits too.
- "The free AI limit is used up": only shown when Google says the **daily** limit is used. It resets at 3 pm Vietnam time. Check usage at aistudio.google.com.
- **After changing `worker.js` in this repo, you must paste it into Cloudflare again** (Worker → Edit code → paste → Deploy). GitHub does not update the Worker by itself.

---

## Student accounts (log-in)

Only students listed in `accounts.js` can use the app. They log in once with a username and password and stay logged in on that device (the **Log out** button is in the name box at the top right).

- Username = full name without accents, all joined, lower case (e.g. Nguyễn Văn An → `nguyenvanan`).
- The sheet log shows each student's full name and class (`cls`) from `accounts.js`.
- Passwords are not written in the file. Each line keeps only a fingerprint: SHA-256 of `username:password`.
- To add a class or a student, ask Claude, or make the fingerprint yourself (any online SHA-256 tool, text `username:password`) and add a line like the others.

Class **msha2026**: 25 students.

### Students choose their own password

After logging in with the class password, a student is asked to choose their own password ("Not now" skips it). They can also change it any time: tap their name at the top right → **Change password**. The new password works on every device.

- The new password is saved in your Google Sheet, tab **Accounts**, as a fingerprint only (you cannot read it, and neither can anyone else).
- **Forgot password?** Delete that student's row in the **Accounts** tab. Their password goes back to the class password.
- Log-ins are checked by the Worker (route `/account`), which reads the class list from `accounts.js` on the website.

Setup (once): paste the new `worker.js` into Cloudflare → **Deploy**; paste the new `sheet-script.gs` into Apps Script (put your own passwords back in the SECRET and TEACHER_PASSWORD lines), then **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Opening the Web app link should say "version 9" (see "Teacher page" below – one update switches on both). Until then, students log in with the class password and "Change password" says it is not switched on yet.

---

## Teacher page: listen to students' answers

Open **https://ipasslanguagehub.github.io/Ieltsspeakingmsdung/teacher.html** (also linked in "Teacher settings" at the bottom of the app) and type your teacher password (TEACHER_PASSWORD in Apps Script).

- Choose a class and how many days back, type a student's name, or tick "Only with recordings".
- Click a student to see each question, how long they spoke, their words (speech-to-text) and the upgraded answer, then press **▶ Play recording**.
- Recordings are saved in your Google Drive, folder **Roll & Speak recordings** (about 0.12 MB per minute). Only you can open them. Each recording is also listed in the sheet tab **Recordings**, and linked in the answer's row (column **Recording**).
- Recording works on computers (Chrome or Edge). On phones and tablets the app only does speech-to-text, because recording and speech-to-text at the same time can break the microphone there; you still see their words.
- Recordings older than 30 days are moved to the Drive trash automatically (Google empties the trash 30 days later). Change `KEEP_DAYS` in `sheet-script.gs` to keep them longer or shorter. A class of 25 doing about 15 answers a week each uses roughly 350–400 MB at most.
- You can also delete files in the folder yourself; the page will say "deleted" for those.

Setup (once):
1. Cloudflare: paste the new `worker.js` → **Deploy**.
2. Apps Script: paste the new `sheet-script.gs`, put your own passwords back in the SECRET and TEACHER_PASSWORD lines → 💾 Save → **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**. Google will ask you to allow access to **Google Drive** (for the recordings folder): click **Allow**.
3. Open the Web app link: it should say "version 9".

---

## Homework

**Teacher:** open the teacher page → **📚 Homework**. Give it a title and a class (e.g. `msha2026`), choose when students see it and the deadline, and add tasks: a part, a topic and how many answers (e.g. *Part 3 · Art – 3 answers*). Click **Give this homework**.
- **Who has done it?** shows every student in the class (from `accounts.js`) with their progress for each task. Click a name to read and listen to their answers.
- **Edit** keeps students' progress for tasks you did not change. **Delete** hides the homework from students; their answers stay in the sheet.

**Students:** the **📚 My homework** button (with the number still to do) and the homework cards at the top of the app. On phones the cards are in one column; on computers and iPads they are in one row (scroll sideways if there are many). **Start** opens the right part and topic. Every answer they give on that topic counts, until the task is done.

Homework is kept in the sheet tabs **Assignments** and **Results** (sheet script version 9 – nothing new to set up).

---

## Topic page: 3 columns

When a student chooses a topic they see **1 · Learn the words**, **2 · Explore the ideas** and **3 · Roll the dice** side by side on a computer (screens 1100 px wide or more). On phones and iPads the three are tabs at the top.

Learn the words (all from the topic's word list in `reviews.js` and the sample answers in `samples.js`, so they work for every topic with no AI):
- **📖 Words** – the topic words with meaning, synonyms, example, pronunciation and + Save.
- **🧩 Match** – drag each Vietnamese meaning to its word (or tap the meaning, then the word). 12-word topics are played in two rounds.
- **🎮 Word Rush** – a 60-second game: hear the word, read its meaning, or fill the gap in a sentence; pick the right word from 4. Points, streak bonus and a personal best for each topic.
- **✍️ Complete** – the topic's sample answers with the key phrases taken out; students drag them back into the gaps, check, and listen to the full answer.

**Homework:** on the teacher page each task now has a type: 🎲 Speaking (number of questions), 🧩 Match, 🎮 Word Rush, ✍️ Complete, or 💡 Explore the ideas (students press "✅ I've read these ideas"). Students' **Start** button opens the right column and activity. The report shows ✅ and the score (right the first time / total) for activities. Nothing new to set up in the sheet or Worker.
