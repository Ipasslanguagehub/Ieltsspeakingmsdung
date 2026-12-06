// Review sessions for every topic (Part 1, 2, 3). Generated from reviews/*.js
window.REVIEWS = {};
(function(){
function R(part, id, data){ window.REVIEWS[part + ":" + id] = data; }
function V(key, list){ const r = window.REVIEWS[key]; if(r) r.vocab = list; }
// Part 1 review sessions. Part 1 is about you, so the ideas follow the 5 questions of each topic.
// Background for ideas and examples: a Grade 11 student at a public high school in a small town in northern Vietnam.
// Ideas format for Part 1: {q: question, pts: [detailed ideas], say: "a model sentence"}

const P1_LINKS = [
  ["takeielts (British Council): Speaking Part 1 – topics and model answers", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_familiarisation_and_lexical_resource.pdf", "Worksheet"],
  ["British Council LearnEnglish: B1 speaking practice", "https://learnenglish.britishcouncil.org/free-resources/speaking/b1", "Practise"],
];
const P1_NOTE = " The ideas are written for a Grade 11 student in a small town in northern Vietnam – swap in details from your own life.";
const P1_S6 = [["I usually / I often + verb ...", "I usually do my homework after dinner."], ["... because ...", "I like my English class because the teacher is really fun."]];

R(1, 'work-study', {
  intro: "You're a student, so talk about your school, your subjects, what's easy or hard, and your plans after Grade 12. Add a reason or a small example to every answer." + P1_NOTE,
  ideas: [
    {q: "Do you work or are you a student?", pts: [
      "Say your grade and type of school: \"I'm in Grade 11 at a public high school in my town.\"",
      "Add how school works: lessons in the morning, extra classes in the afternoon or evening, sometimes school on Saturday.",
      "Mention a goal for this year: preparing for IELTS, doing well in the end-of-term exams, or getting ready for the graduation exam next year."],
      say: "I'm a Grade 11 student at a public high school in my hometown, so I spend most of my day studying."},
    {q: "What do you like most about your studies?", pts: [
      "A favourite subject and why: English (songs, films, foreign friends), Geography (learning about other countries), IT (making things on the computer).",
      "A good teacher: makes lessons fun, uses games, explains patiently, cares about students.",
      "Your class: friendly classmates, class trips, school events like Teachers' Day on 20 November or the school sports festival."],
      say: "What I like most is my English lessons, because our teacher uses lots of games and videos, so the time flies."},
    {q: "Is there anything you find difficult about it?", pts: [
      "Too many subjects and a heavy timetable: school in the morning, extra classes in the afternoon, homework until late.",
      "A difficult subject: Maths or Physics with hard formulas, or Literature essays that take a long time to write.",
      "Pressure: tests every week, parents' expectations, and the graduation exam getting closer."],
      say: "The hardest part is the workload. After school I go to extra classes, so I often do my homework until eleven at night."},
    {q: "Why did you choose this subject?", pts: [
      "In Grade 10 you chose your elective subjects – explain why you chose your group (you're good at it, you enjoy it, it suits the university major you want).",
      "Why you focus on English: an IELTS certificate can help with university admission, and English opens doors for jobs and travel.",
      "Family influence: parents advised you, or an older cousin studied the same thing."],
      say: "I chose to focus on English because many universities accept an IELTS certificate, so it could really help me get in."},
    {q: "What would you like to do in the future?", pts: [
      "University plans: which city (most students from northern towns go to Hanoi), which major (business, IT, English, medicine…).",
      "A dream job and why: tour guide, teacher, software engineer, working for a foreign company.",
      "It's fine to be unsure – say what you're considering and what you'll do to decide."],
      say: "I'm hoping to study International Business at a university in Hanoi, and maybe work for a foreign company after that."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["What I enjoy most is ...", "What I enjoy most is English, because I can use it outside the classroom too."], ["I'm hoping to ... once ...", "I'm hoping to move to Hanoi once I finish high school."]],
  links: [P1_LINKS[0], ["World Economic Forum: Skills employers want (Future of Jobs 2025)", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce", "Read"]],
});

R(1, 'hometown', {
  intro: "Describe where your town is, what it's known for, what young people do there, how it has changed and whether you'd come back after university." + P1_NOTE,
  ideas: [
    {q: "Where is your hometown?", pts: [
      "Name the town and province, and say how far it is from Hanoi: \"about two hours by bus\".",
      "Size and feel: a small town with one main street, a market, a few schools, rice fields around it.",
      "What it's known for: a temple or festival (Hung Kings Temple in Phu Tho), a local food (Nam Dinh pho, Thai Nguyen tea, Bac Giang lychees), or folk songs (Bac Ninh quan ho)."],
      say: "I come from a small town in Phu Tho province, about two hours from Hanoi. It's best known for the Hung Kings Temple."},
    {q: "What do you like most about your hometown?", pts: [
      "Peaceful and safe: little traffic, you can cycle everywhere, the air is cleaner than in Hanoi.",
      "People: everyone knows each other, neighbours help each other, the market sellers know your family.",
      "Food and places: cheap street food, a lake or park where people walk in the evening, a local festival."],
      say: "What I love most is how friendly it is. Everyone knows everyone, so you always see someone to say hello to."},
    {q: "Is your hometown a good place for young people? Why?", pts: [
      "Good: safe, cheap, close to family, lots of milk tea shops and badminton courts.",
      "Not so good: no cinema or big shopping mall, few English centres, few good jobs.",
      "So most young people leave for Hanoi or industrial zones after school, and only come back at Tet."],
      say: "It's great for children and teenagers because it's safe, but after school most young people move to Hanoi for university or work."},
    {q: "How has your hometown changed in recent years?", pts: [
      "New things: wider roads, new houses, convenience stores, a supermarket, more cars.",
      "Fewer rice fields as new houses and factories are built; some people work in nearby industrial parks instead of farming.",
      "Good and bad: life is more convenient, but it's noisier and some green space has gone."],
      say: "It has changed a lot. A few years ago there were rice fields behind my house, but now there's a new road and lots of new houses."},
    {q: "Would you like to live there in the future?", pts: [
      "Not right now: you want to study and work in a big city, try new things, earn more.",
      "Maybe later: to be close to your parents and grandparents, have a calmer life, lower living costs.",
      "Some people work online now, so living in a small town is easier than before."],
      say: "Not straight away, because I want to experience city life first. But I might settle down there later to be close to my parents."},
  ],
  facts: [["Cities are home to 45% of the world's people in 2025, up from 20% in 1950 – many young people leave smaller towns for cities.", "United Nations, World Urbanization Prospects 2025", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/"]],
  s6: P1_S6,
  s7: [["It used to be ..., but now ...", "It used to be surrounded by rice fields, but now there are new houses everywhere."], ["If I had the choice, I'd ...", "If I had the choice, I'd live in Hanoi during the week and come home at weekends."]],
  links: [["UN: Cities are home to 45% of the global population", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/", "Read"], P1_LINKS[0]],
});

R(1, 'home', {
  intro: "Talk about your house, your room, the people you live with and what you'd change. Describe one or two real details so the examiner can picture it." + P1_NOTE,
  ideas: [
    {q: "Do you live in a house or an apartment?", pts: [
      "A tube house is very common in northern towns: narrow, long, three or four floors, sometimes a shop on the ground floor.",
      "Or a house with a yard in a village: a garden, chickens, an altar room, grandparents' house next door.",
      "Location: on the main road (busy, noisy, good for business) or in a quiet alley."],
      say: "I live in a typical tube house – it's narrow but has three floors, and my parents run a small grocery shop on the ground floor."},
    {q: "Which room do you spend the most time in? Why?", pts: [
      "Your bedroom: you study, sleep and relax there; describe your desk, a window, posters, a fan or air conditioner.",
      "If you share a room with a brother or sister: what's good and bad about it.",
      "The living room: the family eats and watches TV together there in the evening."],
      say: "Definitely my bedroom on the top floor. My desk is by the window, so I study there every evening."},
    {q: "What would you like to change about your home?", pts: [
      "More space: your own room, a bigger kitchen, somewhere to park the motorbikes.",
      "Less noise: the main road, karaoke from neighbours, the shop downstairs.",
      "Something nice: a rooftop garden, more plants, air conditioning for the hot summer."],
      say: "I'd love a small rooftop garden, because our house is right on the main road and there's no green space at all."},
    {q: "Who do you live with?", pts: [
      "Many families in the north live with three generations: parents, grandparents, children.",
      "Say who and one detail about each: your dad works…, your grandmother cooks…, your little brother is in Grade 6.",
      "Good and bad: always someone to talk to, but it can be noisy and you need to share."],
      say: "I live with my parents, my grandmother and my younger brother, so there are three generations under one roof."},
    {q: "Do you plan to live in the same place for a long time?", pts: [
      "Until you finish Grade 12, yes; then you'll probably rent a room or live in a dormitory in Hanoi.",
      "You'll miss home: your mum's cooking, the quiet, your family.",
      "Later you might come back, or bring your parents to live with you."],
      say: "Only until I finish high school. After that I'll probably live in a university dormitory in Hanoi, but I'll come home every holiday."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["The thing I like most about ... is ...", "The thing I like most about my room is the view of the rice fields."], ["I wish + past simple", "I wish we had a yard where I could play badminton."]],
  links: P1_LINKS,
});

R(1, 'daily-routine', {
  intro: "Describe a normal school day from morning to night, the busiest part, how weekends are different and what you'd change. Time words make you sound organised." + P1_NOTE,
  ideas: [
    {q: "What is your daily routine like?", pts: [
      "Morning: get up early, a quick breakfast like sticky rice or banh mi, cycle or ride an e-bike to school, flag-raising on Monday.",
      "Midday: classes finish around 11:30, lunch at home, a short nap.",
      "Afternoon and evening: extra classes or club activities, dinner with family, homework until late."],
      say: "On school days I get up at about half past five, have some sticky rice and ride my e-bike to school before seven."},
    {q: "Are you a morning person or a night person?", pts: [
      "School starts early, so you have to be a morning person – even if you'd prefer not to be.",
      "When you study best: early morning (fresh mind, quiet house) or late at night (no one disturbs you).",
      "Give an example: you remember vocabulary better at 6 a.m., or you finish essays at midnight."],
      say: "I'm naturally a night owl, but school starts at seven, so I have no choice but to get up early."},
    {q: "What is the busiest part of your day?", pts: [
      "Early morning: everyone in the house getting ready at the same time.",
      "Late afternoon: rushing from school to extra classes with no time to rest.",
      "Before tests: studying for several subjects in one evening."],
      say: "The late afternoon is the most hectic, because I go straight from school to my English class and only get home at seven."},
    {q: "Is your routine on weekends different from weekdays?", pts: [
      "Saturday: maybe school in the morning or extra classes.",
      "Sunday: sleep in, help your parents with housework or in the family shop, visit grandparents.",
      "Fun: badminton, milk tea with friends, a trip to the city."],
      say: "Yes – on Sundays I sleep in until about eight, then I help my mum in the shop and meet my friends in the afternoon."},
    {q: "Would you like to change anything about your routine?", pts: [
      "More sleep: most students sleep only six hours on school nights.",
      "More exercise and less phone time before bed.",
      "Better planning: a timetable for homework so you don't stay up so late."],
      say: "I'd like to fit in more exercise. At the moment I sit at a desk all day, and my only exercise is riding to school."},
  ],
  facts: [["31% of adults and 80% of adolescents don't get enough physical activity – a good reason to add exercise to your routine.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  s6: P1_S6,
  s7: [["By the time ..., I've already ...", "By the time I get to school, I've already revised my vocabulary for the test."], ["I tend to ...", "I tend to study better late at night, when the house is quiet."]],
  links: [["BBC 6 Minute English: Why you need a good night's sleep", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241031", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'food', {
  intro: "Talk about the food you eat every day, snacks after school, what you can cook and famous dishes. Describe the taste and add a memory to make it personal." + P1_NOTE,
  ideas: [
    {q: "What kind of food do you like to eat?", pts: [
      "Family meals: rice with fried fish, boiled morning glory, soup – simple but tasty.",
      "Snacks after school: banh mi, fried nem chua, sweet soup (che), lemon tea or milk tea.",
      "Something you love: noodle dishes like pho or bun cha, or Korean food like tteokbokki."],
      say: "I'm a big fan of street snacks, especially fried nem chua, which my friends and I buy outside school almost every day."},
    {q: "Do you prefer eating at home or eating out?", pts: [
      "Home: healthier, cheaper, your mum's cooking, the whole family eats together in the evening.",
      "Out: breakfast at a stall, snacks with friends, birthdays at a hotpot or grilled-meat restaurant.",
      "In a small town there aren't many restaurants, so eating out is a special treat."],
      say: "Mostly at home, because my mum is a great cook. We only eat out on birthdays, usually at a hotpot restaurant."},
    {q: "Can you cook? What can you make?", pts: [
      "Simple things: cook rice, fry eggs, make instant noodles, stir-fry morning glory with garlic.",
      "Who taught you: your mum or grandmother; you help on special days like Tet (wrapping banh chung).",
      "What you'd like to learn and why: to cook for yourself when you live away from home."],
      say: "Only simple dishes, like fried eggs and morning glory with garlic. I really need to learn more before I go to university."},
    {q: "Is there any food you didn't like as a child but like now?", pts: [
      "Bitter or strong food: bitter melon soup, fermented shrimp paste (mam tom), green tea.",
      "Why you changed: your taste changed, you tried it again with friends, you know it's healthy.",
      "Or the opposite: something you loved as a child but don't eat now (sweets, fizzy drinks)."],
      say: "When I was little, I couldn't stand bitter melon soup, but now I actually like it, especially the way my grandmother makes it."},
    {q: "What is a popular dish in your country?", pts: [
      "Pho: noodle soup from the north, with beef or chicken, eaten for breakfast.",
      "Banh chung: square sticky rice cake that every family wraps or buys for Tet.",
      "Local specialities: Nam Dinh pho, Hanoi bun cha, Phu Tho grapefruit, Thai Nguyen tea."],
      say: "Without a doubt, pho. It actually comes from the north, and in my town people eat it for breakfast all year round."},
  ],
  facts: [["WHO says a healthy diet is based on a variety of minimally processed foods, with less salt, sugar and unhealthy fats.", "WHO, Healthy diet fact sheet", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"]],
  s6: P1_S6,
  s7: [["I'm a big fan of ...", "I'm a big fan of my grandmother's crab noodle soup."], ["... used to ..., but these days ...", "I used to drink fizzy drinks every day, but these days I prefer lemon tea."]],
  links: [["WHO: Healthy diet – key facts", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet", "Read"], P1_LINKS[0]],
});

R(1, 'music', {
  intro: "Talk about the music you listen to, when you listen, instruments and karaoke with friends. Name a singer or a song and say how it makes you feel." + P1_NOTE,
  ideas: [
    {q: "What kind of music do you like?", pts: [
      "V-pop or K-pop: catchy songs, dance, music videos, a favourite singer or group.",
      "Chill songs or lo-fi for studying; English songs to learn English.",
      "What you like about it: the melody, meaningful lyrics, it helps you relax."],
      say: "I mostly listen to V-pop and some K-pop. I love songs with a catchy chorus that I can sing along to."},
    {q: "When do you usually listen to music?", pts: [
      "While doing homework (quiet music only), before bed, on the bus.",
      "When you feel stressed before an exam, or happy at weekends.",
      "Where: on YouTube, TikTok or Spotify on your phone."],
      say: "Mostly in the evening while I'm doing easy homework, like copying notes. It makes boring tasks more enjoyable."},
    {q: "Have you ever learned to play a musical instrument?", pts: [
      "Music lessons at school: singing, maybe the recorder or the keyboard.",
      "Lessons at a centre: organ, guitar or piano for a year or two – are you rusty now?",
      "If not: an instrument you'd like to learn and why (guitar to play with friends)."],
      say: "I learned the keyboard at a music centre when I was in primary school, but I stopped in Grade 6 and I'm quite rusty now."},
    {q: "Do you prefer listening to music alone or with friends?", pts: [
      "Alone: you choose what you like, listen with headphones, focus on the lyrics.",
      "With friends: karaoke after exams or on birthdays, singing in the class at school events.",
      "Both: alone on normal days, together on special days."],
      say: "It depends. I usually listen alone, but going to karaoke with my classmates after exams is one of the best things about school."},
    {q: "Has your taste in music changed since you were a child?", pts: [
      "As a child: children's songs, music from cartoons, songs your parents played (bolero, old love songs).",
      "Now: pop, rap, songs from TikTok.",
      "Surprise: you've started to like some of your parents' old songs."],
      say: "Yes, a lot. I used to listen to children's songs, but now I like pop and rap – although I secretly enjoy my dad's old bolero songs too!"},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["Whenever I ..., I ...", "Whenever I feel stressed before a test, I listen to some chill music."], ["It depends on my mood: if ..., ...", "It depends on my mood: if I'm tired, I choose slow songs."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'reading', {
  intro: "Be honest: many students mainly read textbooks and things on their phones. Talk about what you read, comics as a child, paper vs. screens and why people read less." + P1_NOTE,
  ideas: [
    {q: "Do you like reading?", pts: [
      "Honest answer: you like it but have little time because of homework and extra classes.",
      "What you read most now: textbooks, news on your phone, stories online.",
      "When you read for fun: summer holidays, before bed, on Sunday."],
      say: "I do, but to be honest I don't have much time for it. Most of what I read now is textbooks and things on my phone."},
    {q: "What kind of books do you usually read?", pts: [
      "Comics or manga (Doraemon, Detective Conan), teen novels, self-help books.",
      "Books for school: Literature texts, English graded readers.",
      "Where you get them: the school library, borrowing from friends, buying online."],
      say: "I mostly read Japanese manga and teen novels, which I usually borrow from my friends."},
    {q: "Do you prefer paper books or e-books? Why?", pts: [
      "Paper: easier on the eyes, no notifications, you can write notes, it feels real.",
      "E-books or reading on the phone: free or cheap, always with you, you can look up words quickly.",
      "Your choice and one reason."],
      say: "I prefer paper books because when I read on my phone, I keep checking messages and lose concentration."},
    {q: "Did you read a lot when you were a child?", pts: [
      "Fairy tales and Vietnamese folk stories your grandparents told or read to you.",
      "Comics you collected and swapped with friends at primary school.",
      "Fewer books once you got a phone or as school got busier."],
      say: "Yes, I was a real bookworm. I collected every Doraemon comic and swapped them with my friends at primary school."},
    {q: "Do you think people read less now than in the past?", pts: [
      "Fewer books: TikTok and short videos are easier and more fun.",
      "But people read a lot of short texts online every day: posts, messages, news.",
      "The problem: shorter attention span; the good side: audiobooks and online libraries."],
      say: "People read fewer books, but they read a lot online. The problem is that short videos make it hard to focus on a long book."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["Not as much as I'd like to.", "Do you read a lot? – Not as much as I'd like to."], ["Although ..., I still ...", "Although reading on my phone is convenient, I still prefer paper books."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'weather', {
  intro: "The north of Vietnam has four seasons, so you have lots to say: cold, damp winters, hot summers and summer storms. Describe the weather and how it changes your plans and mood." + P1_NOTE,
  ideas: [
    {q: "What is the weather usually like in your hometown?", pts: [
      "Four seasons: a hot, humid summer (up to 38°C), a cool autumn, a cold winter (around 10°C) and a damp, drizzly spring.",
      "In spring there are humid days when the walls and floor get wet (nồm) – clothes won't dry.",
      "Storms and floods in summer: Typhoon Yagi in 2024 caused serious flooding across the north."],
      say: "We have four seasons. Summers are hot and humid, but winters are cold and damp, and there's no heating in most houses."},
    {q: "What is your favourite kind of weather? Why?", pts: [
      "Autumn: cool, dry and sunny – perfect for cycling or sitting outside with friends.",
      "Or winter: you can wear warm clothes and eat hot food like hotpot.",
      "What you don't like: the summer heat or the cold drizzle."],
      say: "I love autumn weather. It's cool and sunny, so it's lovely for cycling around town after school."},
    {q: "Does the weather affect your mood?", pts: [
      "Grey drizzle for days makes you feel sleepy and lazy.",
      "Very hot weather makes you tired and hard to concentrate in class without air conditioning.",
      "Sunny, cool days make you feel energetic and want to go out."],
      say: "Yes, definitely. When it's grey and drizzly for a week, I feel a bit down and it's hard to get out of bed."},
    {q: "What do you usually do on rainy days?", pts: [
      "You still go to school – in a raincoat, getting wet on your bike.",
      "At home: stay in, watch films, eat instant noodles, sleep.",
      "Heavy rain: streets flood, extra classes cancelled."],
      say: "I still have to ride to school in my raincoat, but when I get home I just stay in and watch films with a bowl of noodles."},
    {q: "Would you like to live in a place with a different climate?", pts: [
      "Somewhere warm all year like Da Nang or Ho Chi Minh City – no cold winters.",
      "Somewhere with snow like Japan or Korea – exciting because you've never seen snow.",
      "But you'd miss the four seasons and the special food for each season."],
      say: "I'd like to try somewhere with snow, like Japan, because I've never seen it. But I think I'd miss our autumn too much."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["There's nothing better than ...", "There's nothing better than a cool, sunny autumn afternoon."], ["If it's ..., I tend to ...", "If it's pouring with rain, I tend to stay in and watch films."]],
  links: P1_LINKS,
});

R(1, 'free-time', {
  intro: "Talk about your hobbies, why you have less free time now, alone vs. with friends and a new hobby you'd like to try. Give details: where, how often, with whom." + P1_NOTE,
  ideas: [
    {q: "What do you usually do in your free time?", pts: [
      "Active: badminton, football or volleyball in the schoolyard or a local court, cycling around the lake.",
      "On your phone: TikTok, YouTube, mobile games with friends.",
      "With friends: milk tea, chatting, wandering around the town."],
      say: "I play badminton with my neighbours most evenings, and at weekends I hang out with friends at a milk tea shop."},
    {q: "Do you have more free time now than when you were younger?", pts: [
      "Much less: extra classes, more homework, exams in Grade 11 and 12.",
      "As a child: playing in the fields, flying kites, playing outside until dinner.",
      "Free time now is precious – you plan it carefully."],
      say: "Much less. In primary school I played outside every afternoon, but now I have extra classes almost every day."},
    {q: "Do you prefer spending free time alone or with other people?", pts: [
      "With others: more fun, you relax and laugh, you learn from friends.",
      "Alone: after a long day of school you need quiet time to recharge.",
      "Most people need a bit of both."],
      say: "I need a bit of both. I love being with friends, but after a long day at school I need some time alone to recharge my batteries."},
    {q: "Is there a new hobby you would like to try?", pts: [
      "Swimming: many students in the north never learned to swim.",
      "Guitar, drawing, photography, cooking.",
      "Why you want it and what stops you: time, money, no class in your town."],
      say: "I'd really like to learn to swim. Surprisingly, a lot of my friends can't swim either, so we might take lessons together next summer."},
    {q: "How do you usually spend your weekends?", pts: [
      "Saturday: school or extra classes in the morning, free in the afternoon.",
      "Sunday: sleep in, help your family, visit grandparents in the village.",
      "Fun: a trip to the provincial city, a movie, a birthday party."],
      say: "On Saturdays I still have an English class, but on Sundays I sleep in, help in the family shop and visit my grandparents."},
  ],
  facts: [["Most adolescents worldwide (80%) don't get enough physical activity – an active hobby is a great idea.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  s6: P1_S6,
  s7: [["I've been + -ing ... for/since ...", "I've been playing badminton since I was in Grade 8."], ["I'd love to ... if I had more time.", "I'd love to learn the guitar if I had more time."]],
  links: [["British Council LearnEnglish Teens: speaking practice", "https://learnenglishteens.britishcouncil.org/skills/speaking", "Practise"], P1_LINKS[0]],
});

R(1, 'friends', {
  intro: "Talk about your classmates and close friends, what you do together and how easy it is to make friends in your town. One small story makes the answer come alive." + P1_NOTE,
  ideas: [
    {q: "Do you have many friends?", pts: [
      "A big class (40+ students) so many friends, but only two or three close ones.",
      "How you met: same class since Grade 10, neighbours, friends since primary school.",
      "Online friends from games or English learning groups."],
      say: "There are over forty students in my class, so I have lots of friends, but only two or three really close ones."},
    {q: "How often do you meet your friends?", pts: [
      "Every day at school, plus at extra classes.",
      "Outside school: weekends, birthdays, holidays.",
      "Old friends who moved to other schools: only at Tet or online."],
      say: "I see my classmates every day, and we often have milk tea together after our extra classes."},
    {q: "What do you usually do together?", pts: [
      "Milk tea, snacks, karaoke, badminton, cycling around town.",
      "Study together before exams, share notes, help each other with Maths or English.",
      "Class events: Teachers' Day, the school festival, a class trip."],
      say: "We usually study together before tests, and when exams are over we celebrate with karaoke."},
    {q: "Do you prefer having a few close friends or many friends?", pts: [
      "A few close friends: you can trust them and share your problems.",
      "Many friends: more fun, more help, more connections in the future.",
      "Your choice and an example of a friend who helped you."],
      say: "A few close friends, definitely. When I was ill last term, my best friend copied all her notes for me."},
    {q: "Is it easy to make new friends where you live?", pts: [
      "Yes in a small town: everyone knows each other, neighbours' children grow up together.",
      "But fewer clubs and activities than in big cities, so it's harder to meet people with special interests.",
      "Online groups help: English clubs, game communities."],
      say: "Fairly easy, because it's a small town and everyone knows each other. But there aren't many clubs, so most of my friends are classmates."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["I've known ... since ...", "I've known my best friend since we were in Grade 1."], ["The best thing about ... is that ...", "The best thing about my friends is that they always help me with Maths."]],
  links: [["BBC Real Easy English: Friends", "https://www.bbc.co.uk/learningenglish/english/features/real-easy-english/240517", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'phones', {
  intro: "Talk honestly about your phone habits: school rules, class Zalo groups, games and TikTok, your first phone and whether people use phones too much." + P1_NOTE,
  ideas: [
    {q: "How often do you use your mobile phone?", pts: [
      "Not much at school: most schools don't let students use phones in class.",
      "A lot in the evening and at weekends: several hours of screen time.",
      "Be honest and give a number: \"about four hours a day\"."],
      say: "Not much at school, because phones aren't allowed in class. But in the evening I'm on it for about three or four hours."},
    {q: "What do you mostly use your phone for?", pts: [
      "School: teachers post homework in the class Zalo group, online tests, YouTube lessons, dictionary apps.",
      "Fun: TikTok, mobile games, music.",
      "Family: calling relatives who work far away or abroad."],
      say: "Mainly for school. Our teachers post homework in the class Zalo group, and I watch YouTube lessons when I don't understand something."},
    {q: "Could you live without your phone for a day?", pts: [
      "Yes: you'd read, play sport, talk to your family more.",
      "But you'd miss homework messages from teachers and class news.",
      "Maybe a phone-free Sunday would be a good idea."],
      say: "I could, but I'd be worried about missing homework from my teachers. On the other hand, I'd probably sleep much better."},
    {q: "When did you get your first mobile phone?", pts: [
      "Many students got a phone in 2020–2021, when schools moved online during Covid-19.",
      "Or in Grade 6 when you started secondary school.",
      "What it was: a second-hand phone from a parent or cousin; how you felt."],
      say: "I got my first phone in Grade 6, during the Covid lockdown, because we had to study online. It was my mum's old phone."},
    {q: "Do you think people spend too much time on their phones?", pts: [
      "Yes: families sit together but everyone looks at their phone; students stay up late.",
      "But phones are useful: learning, news, keeping in touch.",
      "It's about balance: set limits, no phones at meals."],
      say: "Yes, me included. At family meals, my dad watches the news and my brother plays games, so we hardly talk."},
  ],
  facts: [["About three-quarters of the world – roughly 6 billion people – use the internet in 2025.", "ITU, Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx"]],
  s6: P1_S6,
  s7: [["I'd find it hard to ... without ...", "I'd find it hard to do my homework without my phone."], ["To be honest, ...", "To be honest, I spend far too much time on TikTok."]],
  links: [["ITU: Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx", "Read"], P1_LINKS[1]],
});

R(1, 'shopping-p1', {
  intro: "As a student you don't have much money, so talk about what you buy, where (the local market, small shops, online apps), who with, and buying things you don't need." + P1_NOTE,
  ideas: [
    {q: "Do you like shopping?", pts: [
      "Fun: clothes, cute stationery, phone cases, snacks.",
      "Not fun: going to the market early with your mum, carrying heavy bags.",
      "Money: you use pocket money or lucky money from Tet, so you think carefully."],
      say: "I like it, but I only have pocket money and lucky money from Tet, so I have to think carefully before I buy anything."},
    {q: "Do you prefer shopping online or in shops?", pts: [
      "Online apps like Shopee or TikTok Shop: cheaper, more choice, delivered to your door – but sometimes the size or quality is wrong.",
      "Shops in your town: few choices, but you can try things on.",
      "Market: fresh food, bargaining, chatting with sellers."],
      say: "Mostly online, because there aren't many clothes shops in my town. The problem is that things sometimes look different in real life."},
    {q: "Who do you usually go shopping with?", pts: [
      "Your mum: to the market, or to buy clothes before Tet – she pays and is good at bargaining.",
      "Friends: to a bookshop or a shopping mall in the city.",
      "Alone: online shopping on your phone."],
      say: "Usually with my mum, especially before Tet. She's really good at bargaining, so we always get a better price."},
    {q: "What was the last thing you bought?", pts: [
      "Something for school: a calculator, notebooks, an English book.",
      "Something for fun: shoes, a T-shirt, a phone case.",
      "Where, how much, and are you happy with it?"],
      say: "The last thing I bought was a pair of trainers on Shopee. They were on sale, but they were a bit too small, so I had to return them."},
    {q: "Do you ever buy things you don't really need?", pts: [
      "Yes: cute pens, stickers, snacks, things you see in TikTok videos.",
      "Big online sale days make you buy on impulse.",
      "What you do now: wait a day, make a list, save for something bigger."],
      say: "Yes, I'm guilty of that. I buy cute pens and notebooks I don't need just because they're cheap on sale days."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["The last thing I bought was ...", "The last thing I bought was a scientific calculator for my Maths class."], ["I'm guilty of + -ing", "I'm guilty of buying stationery I never use."]],
  links: [["takeielts: Part 1 question practice (shopping, sport, holidays…)", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_question_making.pdf", "Worksheet"], P1_LINKS[1]],
});

R(1, 'cellphones', {
  intro: "Lesson 2 – Technology. Questions 1–2 test what you learned in the reading (dates and names), so answer with facts. Questions 3–6 are about you, so give numbers and real examples." + P1_NOTE,
  ideas: [
    {q: "When was the first cell phone invented?", pts: [
      "The first handheld phone call: 3 April 1973, on a street in New York.",
      "The first phone people could buy: the Motorola DynaTAC 8000X in 1983, for $3,995.",
      "Add one detail: it weighed about 1.1 kg and the battery lasted only about 30 minutes."],
      say: "The first handheld cell phone call was made in 1973, but people couldn't buy one until 1983."},
    {q: "Who invented the first cell phone?", pts: [
      "Martin Cooper, an American engineer at Motorola, and his team.",
      "He made the first call himself – to Joel Engel, his rival at Bell Labs.",
      "He's often called \"the father of the cell phone\"."],
      say: "It was Martin Cooper, an engineer at Motorola. He's often called the father of the cell phone."},
    {q: "When did you get your current cell phone?", pts: [
      "When: last year, after an exam, on your birthday, at Tet.",
      "How: a present from your parents, a reward, bought with your lucky money or savings, a hand-me-down from a relative.",
      "One feeling or detail: you were over the moon, it was your first smartphone, the old one had a cracked screen."],
      say: "I got it about a year and a half ago. It was a present from my parents after I passed the Grade 10 entrance exam."},
    {q: "What do you usually use your cell phone for?", pts: [
      "Studying: the class Zalo group, dictionary apps, YouTube lessons, online tests.",
      "Keeping in touch: calls and messages with family and friends.",
      "Entertainment: music, short videos, games, photos."],
      say: "Mainly for school – my teachers post homework in our class Zalo group – but also for music and videos."},
    {q: "How much time do you spend on your phone for studying / for entertainment?", pts: [
      "Give a number: \"about an hour a day\", \"two to three hours\", \"more at weekends\".",
      "Compare the two: most students use their phone more for fun than for study – be honest!",
      "Add a reason or a plan: before tests you study more; you use a screen-time limit to cut down."],
      say: "About an hour a day for studying, but to be honest, two or three hours for entertainment."},
  ],
  facts: [
    ["Martin Cooper of Motorola made the first public handheld cell phone call on 3 April 1973 in New York, to Joel Engel of rival Bell Labs.", "Britannica, Martin Cooper", "https://www.britannica.com/biography/Martin-Cooper"],
    ["The first phone you could buy, the Motorola DynaTAC 8000X (1983), cost $3,995, gave about 30 minutes of talk time and took about 10 hours to charge.", "Wikipedia, DynaTAC", "https://en.wikipedia.org/wiki/DynaTAC"],
  ],
  s6: [["It was invented in + year.", "The first cell phone was invented in 1973."], ["I use it for + -ing / noun.", "I use it for checking homework and listening to music."]],
  s7: [["It wasn't until ... that ...", "It wasn't until 1983 that people could actually buy a cell phone."], ["I'd say about ..., although ...", "I'd say about an hour a day, although it's more before exams."]],
  links: [["Britannica: Martin Cooper, father of the cell phone", "https://www.britannica.com/biography/Martin-Cooper", "Read"], ["Wikipedia: Motorola DynaTAC", "https://en.wikipedia.org/wiki/DynaTAC", "Read"]],
});

R(1, 'sports', {
  intro: "Talk about sport you played as a child, the teams you support and how you watch sport. Most Vietnamese teenagers have a story about football – use it!" + P1_NOTE,
  ideas: [
    {q: "Did you do any sport when you were younger?", pts: [
      "What you played: football with the neighbourhood kids, badminton with your parents, swimming lessons in summer.",
      "Where and how often: in the yard, on the school field, every afternoon after school.",
      "Why: fun, making friends, burning off energy – or why not: too much homework, not sporty."],
      say: "Yes, I used to play football with the kids in my neighbourhood almost every afternoon, just for fun."},
    {q: "Have you ever supported a sports team?", pts: [
      "The national football team: the whole family watches, the town celebrates when Vietnam wins.",
      "A foreign club: Manchester United, Real Madrid – posters, shirts, staying up late.",
      "Your class team at the school sports festival."],
      say: "Like almost everyone in Vietnam, I support the national football team, and I never miss an important match."},
    {q: "Do you enjoy watching sports?", pts: [
      "Big matches with family or at a café with a big screen – the atmosphere.",
      "Sports you don't enjoy watching and why (too slow, hard to understand).",
      "Playing vs watching; watching highlights on YouTube."],
      say: "It depends on the sport. I love big football matches, but to be honest, I prefer playing to watching."},
    {q: "Do you think there is too much sport on television in your country?", pts: [
      "Football everywhere during big tournaments.",
      "Other sports (athletics, volleyball, swimming) hardly get any coverage.",
      "Your opinion: a better balance, or 'it's fine – people love it'."],
      say: "Not too much sport, but definitely too much football. Other sports hardly get any coverage."},
  ],
  facts: [],
  s6: P1_S6,
  s7: [["When I was younger, I used to ...", "When I was younger, I used to play football every afternoon."], ["It depends on ...", "It depends on the sport: I love football, but golf is too slow for me."]],
  links: [P1_LINKS[0], P1_LINKS[1]],
});
// Part 2 review sessions: how to tell a 2-minute story for each type of cue card.

const P2_LINKS = [
  ["IELTS (official): How to use the 1-minute preparation time in Part 2", "https://ielts.org/news-and-insights/how-to-use-the-preparation-time-in-ielts-speaking-part-2", "Read"],
  ["British Council Vietnam: How to extend your Part 2 answer", "https://www.britishcouncil.vn/en/adults/tips/extend-ielts-speaking-part-2-answer", "Read"],
  ["takeielts (British Council): Part 2 sample tasks", "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/speaking/part-2", "Practise"],
];
const P2_S6 = [["I'd like to talk about ...", "I'd like to talk about my aunt, who is a doctor."], ["Past simple for the story", "We met in 2019 when I joined the club."]];
const P2_S7 = [["What I remember most is ...", "What I remember most is how kind she was."], ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me."]];

R(2, 'people', {
  intro: "People cards: a person who influenced you, a teacher, a friend, a famous person, an older person. Plan: who → how you know them → what they're like / did → why they matter.",
  ideas: [["Before you speak (1 minute)", "Choose someone you really know – it's easier to give details.", "Write 3–4 key words for each bullet, not sentences."], ["Make it come alive", "One short story or memory about the person.", "Describe personality with examples, not just adjectives."], ["Finish strongly", "The 'explain why' point is the most important – spend 30 seconds on it.", "Link to how they changed you."]],
  facts: [],
  v6: [["kind", "tốt bụng", "She's kind to everyone."], ["hard-working", "chăm chỉ", "My father is very hard-working."], ["patient", "kiên nhẫn", "He was a patient teacher."], ["admire", "ngưỡng mộ", "I really admire her."], ["help me with", "giúp tôi việc", "She helped me with my English."]],
  v7: [["look up to", "kính trọng", "I've always looked up to my grandfather."], ["a great influence on", "ảnh hưởng lớn đến", "She has been a great influence on me."], ["down-to-earth", "giản dị, thực tế", "Despite his fame, he's very down-to-earth."], ["believe in myself", "tin vào bản thân", "He made me believe in myself."], ["a role model", "tấm gương", "She's a true role model."]],
  s6: P2_S6,
  s7: [["The reason why I admire ... is that ...", "The reason why I admire her is that she never gives up."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'places', {
  intro: "Place cards: a place to relax, a city, a park, a place you want to visit, a building. Plan: where → what it looks like → what you do there → why it's special.",
  ideas: [["Paint a picture", "Use the senses: what you see, hear and smell.", "Give size, colours and one special detail."], ["Add an experience", "Tell about one visit: when, with whom, what happened.", "Use past tenses for the story, present for description."], ["Why it matters", "Feelings: calm, excited, nostalgic.", "Compare it with other places."]],
  facts: [["International tourism reached a record 1.52 billion trips in 2025 – a useful fact if your place is a tourist spot.", "UN Tourism (Jan 2026)", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world"]],
  v6: [["beautiful", "đẹp", "The view is beautiful."], ["crowded", "đông đúc", "It gets crowded at weekends."], ["peaceful", "yên bình", "It's a peaceful place."], ["famous for", "nổi tiếng với", "It's famous for its old houses."], ["visit", "tham quan", "I visited it last summer."]],
  v7: [["breathtaking", "đẹp ngoạn mục", "The view from the top was breathtaking."], ["a hidden gem", "viên ngọc ẩn", "This café is a hidden gem."], ["bustling", "nhộn nhịp", "The market is bustling in the morning."], ["off the beaten track", "ít người biết đến", "It's a little off the beaten track."], ["clear my head", "làm đầu óc thoải mái", "I go there to clear my head."]],
  s6: P2_S6,
  s7: [["It's the kind of place where ...", "It's the kind of place where you can forget about time."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["UN Tourism: International arrivals in 2025", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world", "Read"]],
});

R(2, 'objects', {
  intro: "Object cards: something important to you, a gift, useful technology, a book, something you bought. Plan: what it is → how you got it → how you use it → why it matters.",
  ideas: [["Describe it clearly", "Size, colour, material, brand.", "How old it is."], ["The story behind it", "Who gave it / where you bought it.", "A special moment connected to it."], ["Why it's important", "Practical reasons: useful, saves time.", "Emotional reasons: memories, a person."]],
  facts: [],
  v6: [["useful", "hữu ích", "My laptop is very useful."], ["gift", "món quà", "It was a birthday gift."], ["expensive", "đắt", "It wasn't expensive."], ["use it every day", "dùng hằng ngày", "I use it every day."], ["important to me", "quan trọng với tôi", "It's very important to me."]],
  v7: [["sentimental value", "giá trị tinh thần", "It has great sentimental value."], ["a real bargain", "món hời", "It was a real bargain."], ["I couldn't live without it", "tôi không thể sống thiếu nó", "I couldn't live without my laptop."], ["brand new", "mới tinh", "It still looks brand new."], ["remind me of", "gợi tôi nhớ đến", "It reminds me of my grandmother."]],
  s6: P2_S6,
  s7: [["It's not ... that matters, but ...", "It's not the price that matters, but the memories."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'experiences', {
  intro: "Experience cards: helping someone, a happy childhood event, learning something new, a journey, a busy time, a live sports event. Tell it as a story: set the scene → what happened → how it ended → how you felt.",
  ideas: [["Story shape", "Beginning: when, where, who.", "Middle: the problem or main event. End: result and feelings."], ["Use story language", "Past simple and past continuous: 'I was waiting when…'", "Time linkers: at first, then, suddenly, in the end."], ["Reflect", "What you learned.", "Would you do it again?"]],
  facts: [],
  v6: [["at first", "lúc đầu", "At first, I was nervous."], ["suddenly", "đột nhiên", "Suddenly, it started to rain."], ["in the end", "cuối cùng", "In the end, everything was fine."], ["happy / proud", "vui / tự hào", "I felt really proud."], ["remember", "nhớ", "I still remember that day."]],
  v7: [["It turned out that ...", "hóa ra là ...", "It turned out that she was lost."], ["a sense of achievement", "cảm giác thành tựu", "I felt a real sense of achievement."], ["out of my comfort zone", "ra khỏi vùng an toàn", "It pushed me out of my comfort zone."], ["a memorable experience", "trải nghiệm đáng nhớ", "It was a memorable experience."], ["learn the hard way", "học từ thất bại", "I learned the hard way to plan ahead."]],
  s6: [["I was + -ing when ...", "I was waiting for the bus when I saw her."], P2_S6[1]],
  s7: [["Had I known ..., I would have ...", "Had I known it would rain, I would have brought an umbrella."], P2_S7[1]],
  links: P2_LINKS,
});

R(2, 'activities', {
  intro: "Activity cards: a hobby, a sport, a skill to learn, staying healthy, an outdoor activity. Plan: what → when/how you started → how often/with whom → why you enjoy it.",
  ideas: [["Explain the activity", "Assume the examiner doesn't know it.", "Equipment, place, how it works."], ["Your journey", "How you started.", "How you have improved; a challenge you faced."], ["Benefits", "Health, friends, stress relief.", "Future goals."]],
  facts: [["31% of adults and 80% of adolescents don't meet WHO activity recommendations – a strong point when talking about sport or health.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  v6: [["take part in", "tham gia", "I take part in a running club."], ["practise", "luyện tập", "I practise three times a week."], ["improve", "cải thiện", "My skills have improved a lot."], ["enjoy", "thích thú", "I really enjoy it."], ["healthy", "khỏe mạnh", "It keeps me healthy."]],
  v7: [["take up", "bắt đầu (sở thích)", "I took up badminton two years ago."], ["get the hang of it", "quen tay, nắm được cách", "It took me months to get the hang of it."], ["release stress", "giải tỏa căng thẳng", "Running helps me release stress."], ["a steep learning curve", "quá trình học khó khăn", "Coding has a steep learning curve."], ["keep me motivated", "giữ động lực cho tôi", "My friends keep me motivated."]],
  s6: [["I've been + -ing for ...", "I've been playing the guitar for three years."], P2_S6[0]],
  s7: [["The more I ..., the more I ...", "The more I practise, the more I enjoy it."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["WHO: Physical activity – key facts", "https://www.who.int/news-room/fact-sheets/detail/physical-activity", "Read"]],
});

R(2, 'media', {
  intro: "Media cards: a film, a website or app, a song, good news, a programme or video you learned from. Plan: what it is → when/where → what it's about → why you like it / what you learned.",
  ideas: [["Summarise briefly", "Don't retell the whole story – 2–3 sentences are enough.", "Focus on the main idea."], ["Your reaction", "How it made you feel.", "A favourite moment or feature."], ["Why it matters", "What you learned or how it changed your habits.", "Would you recommend it?"]],
  facts: [["Social video is now a major news source: 65% of people in 48 markets used it for news in 2025, up from 52% in 2020.", "Reuters Institute, Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary"]],
  v6: [["film / movie", "phim", "I watched the film at the cinema."], ["character", "nhân vật", "The main character is very brave."], ["funny / sad", "vui / buồn", "The ending was sad."], ["app", "ứng dụng", "I use the app every day."], ["recommend", "giới thiệu", "I'd recommend it to everyone."]],
  v7: [["It's set in ...", "lấy bối cảnh ở ...", "It's set in Hanoi in the 1990s."], ["the plot", "cốt truyện", "The plot is simple but moving."], ["moving / touching", "cảm động", "The ending was really moving."], ["user-friendly", "dễ sử dụng", "The app is very user-friendly."], ["it struck a chord with me", "nó chạm đến tôi", "The song struck a chord with me."]],
  s6: P2_S6,
  s7: [["What I liked most about it was ...", "What I liked most about it was the music."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["Reuters Institute: Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary", "Read"]],
});
// Part 3 review sessions (1): Art, Education, Technology, Environment, Work and careers, Health
// R(part, topicId, {intro, ideas:[[question, one view, another view]], facts:[[text, source, url]],
//   v6/v7:[[word, Vietnamese, example]], s6/s7:[[pattern, example]], links:[[title, url, type]]})

R(3, 'art', {
  intro: "Part 3 art questions are about why art matters, who it is for, and how it should be taught. Examiners want you to see more than one side.",
  ideas: [
    ["Is art a necessity or a luxury?", "Supporters say art helps people express feelings, reduces stress and keeps a culture's identity alive.", "Others argue that when money is tight, governments should spend on hospitals and schools first, and that art can be funded privately."],
    ["Should art be compulsory at school?", "Art builds creativity and problem-solving, which employers increasingly value, and it gives less academic students a chance to shine.", "Some parents feel it takes time away from exam subjects, and teenagers who are forced to study it may lose interest."],
    ["Is talent born or made?", "Some people clearly have a natural eye for colour or shape.", "Many teachers believe drawing is a trainable skill: with practice and good feedback, most people improve a lot."],
    ["Should museums return objects to their country of origin?", "Many people argue that treasures taken in colonial times should go home.", "Others say big museums protect these objects and let millions of visitors see them for free."],
  ],
  facts: [
    ["Museums face a debate about whether treasures taken in imperial times, such as the Parthenon marbles and the Benin bronzes, should be returned. Criminal networks also steal and trade ancient objects.", "BBC Learning English, 6 Minute English", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250925"],
  ],
  v6: [
    ["express feelings", "bày tỏ cảm xúc", "Painting is a way for children to express feelings they can't put into words."],
    ["creative", "sáng tạo", "Art lessons help students become more creative."],
    ["exhibition", "triển lãm", "I went to a photography exhibition last month."],
    ["traditional art", "nghệ thuật truyền thống", "Water puppetry is a famous form of traditional art in Vietnam."],
    ["talented", "có tài", "Some people are naturally talented at drawing."],
    ["relaxing", "thư giãn", "Many people find visiting a gallery relaxing."],
  ],
  v7: [
    ["open to interpretation", "có nhiều cách hiểu", "Modern art is often open to interpretation."],
    ["aesthetic value", "giá trị thẩm mỹ", "Beyond its aesthetic value, art also records history."],
    ["cultural heritage", "di sản văn hóa", "Museums help to preserve our cultural heritage."],
    ["foster creativity", "nuôi dưỡng sự sáng tạo", "Schools should foster creativity, not just test memory."],
    ["a trainable skill", "kỹ năng có thể rèn luyện", "Drawing is largely a trainable skill."],
    ["thought-provoking", "gợi suy nghĩ", "Some street art is surprisingly thought-provoking."],
  ],
  s6: [
    ["I think + clause + because ...", "I think art is important because it helps people relax."],
    ["Although ..., ...", "Although art is not an exam subject, it teaches useful skills."],
  ],
  s7: [
    ["While some people argue that ..., others believe that ...", "While some people argue that art is a luxury, others believe it is essential for a healthy society."],
    ["What makes art valuable is ...", "What makes art valuable is not its price but the emotions it creates."],
  ],
  links: [
    ["BBC 6 Minute English: criminal networks and stolen artefacts", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250925", "Listen + transcript"],
    ["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"],
  ],
});

R(3, 'education', {
  intro: "Education questions usually compare ways of learning: school vs. university, practical vs. academic, online vs. face-to-face. Use examples from your own country.",
  ideas: [
    ["Is university necessary for success?", "A degree opens doors in fields like medicine, law and engineering, and graduates usually earn more over a lifetime.", "Employers now value skills and experience more, and many successful people learned through vocational training or online courses."],
    ["Practical skills or academic subjects?", "Academic subjects build a strong foundation in thinking and knowledge.", "Many young people leave school without knowing how to manage money or communicate at work, so practical life skills deserve more time."],
    ["Can online learning replace classrooms?", "Online courses are flexible, cheap and available anywhere.", "Face-to-face classes give motivation, discipline and social skills that are hard to get from a screen. Many experts expect a blended model."],
    ["Can we compare education systems?", "International tests such as PISA rank countries in maths, reading and science.", "Critics say rankings miss creativity, well-being and the pressure students are under."],
  ],
  facts: [
    ["The OECD's PISA tests are used to rank countries' school systems, but there is debate about what these rankings really measure.", "BBC Learning English, 6 Minute English (Jan 2025)", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250116"],
    ["Skill gaps are the biggest barrier to business change, according to 63% of employers surveyed for 2025–2030.", "World Economic Forum, Future of Jobs Report 2025", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce"],
  ],
  v6: [
    ["get a degree", "lấy bằng đại học", "Many students want to get a degree to find a better job."],
    ["study abroad", "du học", "More Vietnamese students now choose to study abroad."],
    ["practical skills", "kỹ năng thực tế", "Schools should teach more practical skills."],
    ["exam pressure", "áp lực thi cử", "Exam pressure can make students very stressed."],
    ["online courses", "khóa học trực tuyến", "Online courses are cheaper and more flexible."],
    ["learn by heart", "học thuộc lòng", "We often have to learn long texts by heart."],
  ],
  v7: [
    ["rote learning", "học vẹt", "Rote learning does not encourage critical thinking."],
    ["critical thinking", "tư duy phản biện", "Universities should develop students' critical thinking."],
    ["vocational training", "đào tạo nghề", "Vocational training can lead to well-paid jobs."],
    ["blended learning", "học kết hợp (online + trực tiếp)", "Blended learning combines the best of both worlds."],
    ["a well-rounded education", "nền giáo dục toàn diện", "Sport and art are part of a well-rounded education."],
    ["lifelong learning", "học tập suốt đời", "In a changing job market, lifelong learning is essential."],
  ],
  s6: [
    ["It depends on ...", "It depends on the subject and the student."],
    ["If + present, will ...", "If students learn practical skills, they will find jobs more easily."],
  ],
  s7: [
    ["Not only ... but also ...", "University not only gives you knowledge but also teaches you to be independent."],
    ["It is often argued that ..., but ...", "It is often argued that exams are fair, but they only measure one type of intelligence."],
  ],
  links: [
    ["BBC 6 Minute English: Which country has the best schools?", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-250116", "Listen + transcript"],
    ["World Economic Forum: Future of Jobs Report 2025 (skills employers want)", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce", "Read"],
  ],
});

R(3, 'technology', {
  intro: "Technology questions ask how phones, the internet and AI change communication, work and children's lives. Balance the benefits with the risks.",
  ideas: [
    ["Does technology make us less social?", "People spend hours scrolling instead of talking to the person next to them.", "Technology also keeps families in touch across countries and helps people find communities with the same interests."],
    ["Will AI take our jobs?", "AI can already do many repetitive tasks, so some jobs will disappear.", "New jobs are also being created, and people who learn to work with AI may become more productive."],
    ["Should children's internet use be limited?", "Too much screen time can affect sleep, eyesight and attention, and children may see harmful content.", "The internet is a huge learning tool; teaching digital skills may work better than strict bans."],
    ["Is the digital divide closing?", "Most young people are online and mobile internet is nearly everywhere.", "Billions of people, mostly in poorer and rural areas, are still offline or cannot afford good connections."],
  ],
  facts: [
    ["About 6 billion people – around three-quarters of the world – use the internet in 2025, but 2.2 billion are still offline.", "ITU, Facts and Figures 2025 (Nov 2025)", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx"],
    ["82% of 15–24-year-olds use the internet, compared with 72% of the rest of the population.", "ITU, Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx"],
  ],
  v6: [
    ["screen time", "thời gian dùng màn hình", "Parents should limit children's screen time."],
    ["keep in touch", "giữ liên lạc", "Video calls help me keep in touch with my cousins abroad."],
    ["social media", "mạng xã hội", "Young people spend a lot of time on social media."],
    ["convenient", "tiện lợi", "Online banking is very convenient."],
    ["addicted to", "nghiện", "Some teenagers are addicted to games."],
    ["replace", "thay thế", "Robots may replace some factory workers."],
  ],
  v7: [
    ["rely heavily on", "phụ thuộc nhiều vào", "We rely heavily on our phones for directions."],
    ["the digital divide", "khoảng cách số", "The digital divide between cities and villages is still wide."],
    ["automate repetitive tasks", "tự động hóa công việc lặp lại", "AI can automate repetitive tasks like data entry."],
    ["a double-edged sword", "con dao hai lưỡi", "Social media is a double-edged sword."],
    ["digital literacy", "kỹ năng sử dụng công nghệ số", "Schools should teach digital literacy."],
    ["misinformation", "thông tin sai lệch", "Misinformation spreads quickly online."],
  ],
  s6: [
    ["On the one hand ... On the other hand ...", "On the one hand, phones are useful. On the other hand, they can be addictive."],
    ["... so that ...", "Parents use apps so that they can control screen time."],
  ],
  s7: [
    ["The more ..., the more ...", "The more we rely on technology, the less we remember."],
    ["Unless ..., ...", "Unless children learn digital literacy, they may believe fake news."],
  ],
  links: [
    ["ITU Facts and Figures 2025: who is online?", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx", "Read"],
    ["BBC 6 Minute English: Can AI solve crime?", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/250417", "Listen + transcript"],
  ],
});

R(3, 'environment', {
  intro: "Environment questions ask about causes, effects and solutions – and who is responsible. A strong answer mentions individuals, governments and businesses.",
  ideas: [
    ["Who should protect the environment?", "Individuals can recycle, use less plastic and choose public transport.", "Others argue that the biggest changes need governments and companies: laws, clean energy and better waste collection."],
    ["Should plastic bags be banned?", "Bans quickly reduce litter and change habits.", "Some people say bans hurt small businesses and poor families, and that charging a small fee or improving recycling works better."],
    ["Is plastic pollution mainly about using too much plastic?", "Cutting single-use plastic reduces waste at the source.", "Research suggests that most ocean plastic comes from waste that is not collected or managed properly, so cheap waste management is key."],
    ["Can public transport solve city pollution?", "More buses and metro lines mean fewer motorbikes and less smoke.", "It only works if transport is cheap, reliable and comfortable enough for people to switch."],
  ],
  facts: [
    ["The world produced about 2 million tonnes of plastic in 1950; it now produces over 450 million tonnes a year.", "Our World in Data", "https://ourworldindata.org/plastic-pollution"],
    ["Improving waste management in low- and middle-income countries could cut global plastic pollution by more than 98%.", "Our World in Data (2024 data)", "https://ourworldindata.org/why-cheap-waste-management-is-key-to-stopping-plastic-pollution"],
  ],
  v6: [
    ["air pollution", "ô nhiễm không khí", "Air pollution in Hanoi is serious in winter."],
    ["recycle", "tái chế", "We should recycle paper and plastic bottles."],
    ["climate change", "biến đổi khí hậu", "Climate change is causing more floods."],
    ["protect the environment", "bảo vệ môi trường", "Everyone has a role to play in protecting the environment."],
    ["plastic waste", "rác thải nhựa", "Plastic waste often ends up in rivers."],
    ["public transport", "giao thông công cộng", "Better public transport can reduce traffic."],
  ],
  v7: [
    ["single-use plastic", "nhựa dùng một lần", "Many cafés no longer give out single-use plastic straws."],
    ["carbon footprint", "lượng khí thải carbon", "Flying increases your carbon footprint."],
    ["waste management", "quản lý chất thải", "Poor waste management is a major cause of pollution."],
    ["renewable energy", "năng lượng tái tạo", "Vietnam is investing in renewable energy such as solar power."],
    ["take collective action", "hành động tập thể", "We need to take collective action, not just change our own habits."],
    ["have a knock-on effect", "gây hiệu ứng dây chuyền", "Pollution has a knock-on effect on public health."],
  ],
  s6: [
    ["... is caused by ...", "Air pollution is mainly caused by traffic and factories."],
    ["We should + verb ... instead of ...", "We should use cloth bags instead of plastic ones."],
  ],
  s7: [
    ["If ... had ..., ... would have ...", "If we had acted earlier, the problem would not have become so serious."],
    ["It is not only ... that ...; ... also ...", "It is not only individuals who must change; governments also need stricter laws."],
  ],
  links: [
    ["Our World in Data: Plastic pollution", "https://ourworldindata.org/plastic-pollution", "Read"],
    ["Our World in Data: Why cheap waste management is key", "https://ourworldindata.org/why-cheap-waste-management-is-key-to-stopping-plastic-pollution", "Read"],
  ],
});

R(3, 'work', {
  intro: "Work questions are about choosing jobs, salaries, work-life balance and the future of work. Recent reports give you strong, up-to-date examples.",
  ideas: [
    ["Is salary the most important thing?", "A good salary gives security and lets people support their families.", "Many young people now care just as much about flexibility, purpose, learning and a friendly team."],
    ["Will technology destroy jobs?", "Automation and AI will replace some roles, especially routine office work.", "Forecasts also show many new jobs appearing, so the real challenge is retraining workers."],
    ["Work from home or in the office?", "Remote work saves commuting time and can increase productivity.", "Offices are better for teamwork, training new staff and separating work from home life; many companies choose a hybrid model."],
    ["Should students work part-time?", "Part-time jobs teach responsibility and give real experience for a CV.", "Too many hours can hurt grades and health, so balance is important."],
  ],
  facts: [
    ["Employers expect a net increase of 78 million jobs worldwide by 2030 (14% job growth, 8% decline).", "World Economic Forum, Future of Jobs Report 2025", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce"],
    ["About 22% of today's jobs are expected to change through structural transformation between 2025 and 2030.", "World Economic Forum, Future of Jobs Report 2025", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce"],
  ],
  v6: [
    ["a well-paid job", "công việc lương cao", "Everyone wants a well-paid job."],
    ["work long hours", "làm việc nhiều giờ", "Doctors often work long hours."],
    ["get promoted", "được thăng chức", "She got promoted after two years."],
    ["work from home", "làm việc tại nhà", "My brother works from home three days a week."],
    ["colleagues", "đồng nghiệp", "Friendly colleagues make work more enjoyable."],
    ["experience", "kinh nghiệm", "Employers prefer candidates with experience."],
  ],
  v7: [
    ["job satisfaction", "sự hài lòng trong công việc", "Job satisfaction matters more to me than salary."],
    ["work-life balance", "cân bằng công việc – cuộc sống", "Flexible hours help people keep a healthy work-life balance."],
    ["career prospects", "triển vọng nghề nghiệp", "IT offers excellent career prospects."],
    ["upskill / reskill", "nâng cao / học lại kỹ năng", "Workers will need to reskill as AI spreads."],
    ["a hybrid model", "mô hình làm việc kết hợp", "Many firms now use a hybrid model."],
    ["burnout", "kiệt sức vì công việc", "Long hours can lead to burnout."],
  ],
  s6: [
    ["The main reason is that ...", "The main reason is that young people want more freedom."],
    ["It's better to ... than to ...", "It's better to enjoy your job than to earn a lot and feel unhappy."],
  ],
  s7: [
    ["Whereas ..., ...", "Whereas older generations valued job security, young people value flexibility."],
    ["Should + subject + verb, ... (formal 'if')", "Should AI take over routine tasks, workers will need new skills."],
  ],
  links: [
    ["World Economic Forum: Future of Jobs Report 2025", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce", "Read"],
  ],
});

R(3, 'health', {
  intro: "Health questions cover lifestyle, sleep, stress, food and who is responsible for our health. Mix personal habits with public policy.",
  ideas: [
    ["Who is responsible for our health?", "Individuals make daily choices about food, exercise and sleep.", "Governments and companies shape those choices through food prices, advertising, city design and healthcare."],
    ["Are people healthier than in the past?", "Modern medicine means we live longer and survive more diseases.", "But we move less, eat more processed food and feel more stress, so lifestyle diseases are rising."],
    ["Should unhealthy food be taxed?", "Taxes on sugary drinks can reduce consumption and fund healthcare.", "Critics say such taxes hit poorer families hardest; making healthy food cheaper may be fairer."],
    ["Why is sleep important?", "Sleep helps the body repair itself and the brain process information.", "Many students and workers sacrifice sleep to study or work longer, which can backfire."],
  ],
  facts: [
    ["31% of adults (about 1.8 billion people) and 80% of adolescents do not meet the recommended levels of physical activity.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"],
    ["Unhealthy diets are a major risk factor for disease and disability.", "WHO, Healthy diet fact sheet", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"],
  ],
  v6: [
    ["a balanced diet", "chế độ ăn cân bằng", "A balanced diet includes lots of vegetables."],
    ["stay fit", "giữ dáng, khỏe mạnh", "I go jogging to stay fit."],
    ["junk food", "đồ ăn vặt không lành mạnh", "Junk food is cheap but unhealthy."],
    ["get enough sleep", "ngủ đủ giấc", "Students often don't get enough sleep before exams."],
    ["stressed", "căng thẳng", "Many office workers feel stressed."],
    ["healthcare", "chăm sóc sức khỏe", "Healthcare should be affordable for everyone."],
  ],
  v7: [
    ["a sedentary lifestyle", "lối sống ít vận động", "Office work often leads to a sedentary lifestyle."],
    ["processed food", "thực phẩm chế biến sẵn", "Processed food often contains too much salt."],
    ["prevention is better than cure", "phòng bệnh hơn chữa bệnh", "Prevention is better than cure, so check-ups matter."],
    ["mental well-being", "sức khỏe tinh thần", "Exercise improves mental well-being."],
    ["take a toll on", "gây tổn hại cho", "Stress can take a toll on your health."],
    ["lifestyle diseases", "bệnh do lối sống", "Lifestyle diseases such as diabetes are becoming more common."],
  ],
  s6: [
    ["It's important to ...", "It's important to get enough sleep every night."],
    ["... which means ...", "Many people sit all day, which means they don't move enough."],
  ],
  s7: [
    ["Not until ... do/did ...", "Not until people get ill do they start to take their health seriously."],
    ["There is growing evidence that ...", "There is growing evidence that exercise improves mental well-being."],
  ],
  links: [
    ["WHO: Physical activity – key facts", "https://www.who.int/news-room/fact-sheets/detail/physical-activity", "Read"],
    ["WHO: Healthy diet – key facts", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet", "Read"],
    ["BBC 6 Minute English: Why you need a good night's sleep", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241031", "Listen + transcript"],
  ],
});
// Part 3 review sessions (2): Family, Travel and tourism, Media and news, Shopping, Cities and housing, Sport

R(3, 'family', {
  intro: "Family questions are about how families are changing, relationships between generations, and who should care for children and older people.",
  ideas: [
    ["Are families getting smaller?", "People have fewer children because raising a child in the city is expensive and both parents work.", "In many places, extended families still live together or nearby and support each other."],
    ["Should grandparents help raise children?", "Grandparents bring experience, love and free childcare, and pass on traditions.", "Different parenting styles can cause conflict, and older people also deserve rest."],
    ["Why do generations disagree?", "Young and old grew up in very different worlds, so their values and expectations differ.", "Talking openly and spending time together can reduce the generation gap."],
    ["Who should care for the elderly?", "Many people feel it is a family duty to look after their parents.", "As populations age quickly, governments need to provide care homes, pensions and healthcare too."],
  ],
  facts: [
    ["By the late 2070s, people aged 65 and over are expected to outnumber children under 18 worldwide; people aged 80+ will outnumber babies by the mid-2030s.", "United Nations, World Population Prospects 2024", "https://www.un.org/sustainabledevelopment/blog/2024/07/press-release-wpp2024/"],
  ],
  v6: [
    ["bring up children", "nuôi dạy con cái", "My grandparents helped bring up my brother and me."],
    ["get on well with", "hòa hợp với", "I get on well with my parents."],
    ["close-knit family", "gia đình gắn bó", "I come from a close-knit family."],
    ["look after", "chăm sóc", "Adult children often look after their elderly parents."],
    ["spend time together", "dành thời gian bên nhau", "We spend time together every Sunday."],
    ["respect", "tôn trọng", "Children should respect older people."],
  ],
  v7: [
    ["extended family", "đại gia đình", "In Vietnam, the extended family is still important."],
    ["the generation gap", "khoảng cách thế hệ", "Technology has widened the generation gap."],
    ["an ageing population", "dân số già hóa", "An ageing population puts pressure on healthcare."],
    ["nuclear family", "gia đình hạt nhân (bố mẹ và con)", "Nuclear families are becoming more common in cities."],
    ["pass down traditions", "truyền lại truyền thống", "Grandparents pass down traditions to children."],
    ["filial duty", "đạo hiếu", "Many people see caring for parents as a filial duty."],
  ],
  s6: [
    ["used to + verb", "Families used to be much bigger."],
    ["... more ... than ...", "Young people are more independent than before."],
  ],
  s7: [
    ["Compared with ..., ...", "Compared with my grandparents' generation, we have far more choices."],
    ["The reason why ... is that ...", "The reason why families are shrinking is that living costs are rising."],
  ],
  links: [
    ["UN: World Population Prospects 2024 – population ageing", "https://www.un.org/sustainabledevelopment/blog/2024/07/press-release-wpp2024/", "Read"],
    ["UN: Global issues – Ageing", "https://www.un.org/global-issues/ageing", "Read"],
  ],
});

R(3, 'travel', {
  intro: "Tourism questions ask about the benefits for the economy and the problems for local people and the environment. Overtourism is a hot topic.",
  ideas: [
    ["Is tourism good for a country?", "Tourism creates jobs, brings foreign money and improves roads and airports.", "It can also push up prices, damage nature and turn local culture into a show for visitors."],
    ["Should famous places limit visitors?", "Limits and booking systems protect fragile sites and improve the visitor experience.", "They may make travel more expensive and less fair, and hurt businesses that depend on tourists."],
    ["Travel alone or in a group?", "Solo travel builds confidence and freedom.", "Group travel is safer, cheaper and more social."],
    ["What can tourists learn?", "Travel opens minds and helps people understand other cultures.", "Short package trips may only show tourists a 'postcard' version of a place."],
  ],
  facts: [
    ["An estimated 1.52 billion international tourist trips were recorded in 2025 – a new record, about 4% more than in 2024.", "UN Tourism, World Tourism Barometer (Jan 2026)", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world"],
  ],
  v6: [
    ["tourist attraction", "điểm thu hút du khách", "Ha Long Bay is a famous tourist attraction."],
    ["local culture", "văn hóa địa phương", "Tourists should respect local culture."],
    ["create jobs", "tạo việc làm", "Tourism creates jobs for many people."],
    ["crowded", "đông đúc", "Hoi An is very crowded in summer."],
    ["sightseeing", "tham quan", "We went sightseeing in the old town."],
    ["souvenir", "quà lưu niệm", "I bought some souvenirs for my family."],
  ],
  v7: [
    ["overtourism", "du lịch quá tải", "Overtourism is damaging some beaches."],
    ["broaden your horizons", "mở mang tầm nhìn", "Travelling abroad broadens your horizons."],
    ["boost the local economy", "thúc đẩy kinh tế địa phương", "Homestays boost the local economy."],
    ["eco-tourism", "du lịch sinh thái", "Eco-tourism is growing in the Mekong Delta."],
    ["off the beaten track", "nơi ít người biết đến", "I prefer places off the beaten track."],
    ["a fragile ecosystem", "hệ sinh thái dễ tổn thương", "Coral reefs are a fragile ecosystem."],
  ],
  s6: [
    ["One advantage/disadvantage is that ...", "One disadvantage is that prices go up for local people."],
    ["When + clause, ...", "When too many tourists come, the streets become dirty."],
  ],
  s7: [
    ["Despite + noun/-ing, ...", "Despite bringing in money, tourism can harm local communities."],
    ["Were + subject + to ..., ... would ...", "Were the government to limit visitors, the site would be better protected."],
  ],
  links: [
    ["UN Tourism: International arrivals in 2025", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world", "Read"],
    ["British Council LearnEnglish Teens: Tackling overtourism", "https://learnenglishteens.britishcouncil.org/study-break/video-zone/tackling-overtourism", "Watch + exercises"],
  ],
});

R(3, 'media', {
  intro: "Media questions are about where people get news, trust, advertising and social media influencers. Recent data shows a big move to video and social platforms.",
  ideas: [
    ["Can we trust news on social media?", "Social media is fast and shows many voices, including ordinary people on the scene.", "It also spreads rumours and fake news, so people should check the source and compare reports."],
    ["Should advertising to children be controlled?", "Children cannot always tell ads from real information, so rules protect them.", "Some argue parents, not governments, should teach children to be smart consumers."],
    ["Why are influencers popular?", "They feel more relatable than celebrities and give practical tips.", "Their content is often sponsored, so followers may not get honest opinions."],
    ["Should news focus on good stories?", "Constant bad news makes people anxious, and positive stories can inspire action.", "The media's job is to report problems so that society can solve them."],
  ],
  facts: [
    ["Across 48 markets, the share of people using social video for news rose from 52% in 2020 to 65% in 2025.", "Reuters Institute, Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary"],
    ["In the US, more people now get news from social and video platforms (54%) than from TV (50%).", "Reuters Institute, Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary"],
  ],
  v6: [
    ["fake news", "tin giả", "Fake news spreads very quickly online."],
    ["headline", "tiêu đề", "Many people only read the headlines."],
    ["advertisement", "quảng cáo", "There are too many advertisements on TV."],
    ["influencer", "người có ảnh hưởng trên mạng", "Influencers often promote beauty products."],
    ["reliable", "đáng tin cậy", "I think newspapers are more reliable than social media."],
    ["share", "chia sẻ", "People share news without checking it."],
  ],
  v7: [
    ["misleading", "gây hiểu lầm", "Some adverts are deliberately misleading."],
    ["check the source", "kiểm tra nguồn tin", "Always check the source before you share."],
    ["clickbait", "tiêu đề câu view", "Clickbait headlines make people angry."],
    ["sponsored content", "nội dung được tài trợ", "Not everyone realises a post is sponsored content."],
    ["information overload", "quá tải thông tin", "Information overload makes people avoid the news."],
    ["media literacy", "khả năng hiểu và đánh giá truyền thông", "Media literacy should be taught at school."],
  ],
  s6: [
    ["Most people ... , but ...", "Most people get news from their phones, but not all of it is true."],
    ["too + adjective + to ...", "Some news is too depressing to watch."],
  ],
  s7: [
    ["It is worth + -ing", "It is worth checking several sources before believing a story."],
    ["Given that ..., ...", "Given that most teenagers use TikTok for news, schools should teach media literacy."],
  ],
  links: [
    ["Reuters Institute: Digital News Report 2025 – key findings", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary", "Read"],
    ["World Economic Forum: Where people get their news in 2025", "https://www.weforum.org/stories/2025/07/news-consumption-social-video", "Read"],
  ],
});

R(3, 'shopping', {
  intro: "Shopping questions are about consumerism, online vs. offline shopping, brands and money management. Consider the effect on people, businesses and the planet.",
  ideas: [
    ["Do people buy too much?", "Online sales, ads and influencers make it easy to buy things we don't need.", "Buying also supports jobs and the economy, and for some people shopping is a harmless way to relax."],
    ["Online shops vs. local businesses", "Online shopping is cheaper and more convenient, so small shops struggle.", "Many small businesses now sell online too, reaching customers all over the country."],
    ["Are brands worth the price?", "Brands often mean better quality, design and after-sales service.", "Some people pay mainly for the logo or to show status."],
    ["Fast fashion", "Cheap clothes let more people dress well.", "They are worn only a few times and then thrown away, which harms the environment and garment workers."],
  ],
  facts: [],
  v6: [
    ["on sale", "đang giảm giá", "I bought these shoes on sale."],
    ["shop online", "mua sắm trực tuyến", "I usually shop online because it's faster."],
    ["save money", "tiết kiệm tiền", "Students should learn how to save money."],
    ["brand", "thương hiệu", "Some teenagers only wear famous brands."],
    ["second-hand", "đồ cũ", "Buying second-hand clothes is good for the planet."],
    ["waste money", "lãng phí tiền", "I don't want to waste money on things I don't need."],
  ],
  v7: [
    ["impulse buying", "mua sắm bốc đồng", "Flash sales encourage impulse buying."],
    ["consumerism", "chủ nghĩa tiêu dùng", "Consumerism is growing in Vietnam's cities."],
    ["fast fashion", "thời trang nhanh", "Fast fashion creates huge amounts of waste."],
    ["value for money", "đáng đồng tiền", "Local markets often offer better value for money."],
    ["retail therapy", "mua sắm để giải tỏa tâm trạng", "Some people use retail therapy when they feel down."],
    ["a status symbol", "biểu tượng địa vị", "For some people, an expensive phone is a status symbol."],
  ],
  s6: [
    ["prefer ... to ...", "I prefer shopping online to going to the mall."],
    ["As a result, ...", "Online shops are cheaper. As a result, many small shops have closed."],
  ],
  s7: [
    ["What worries me is that ...", "What worries me is that people buy clothes they hardly ever wear."],
    ["No matter how ..., ...", "No matter how cheap something is, it's a waste if you never use it."],
  ],
  links: [
    ["BBC 6 Minute English: all 2025 episodes (search 'shopping' or 'fashion')", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"],
    ["takeielts: Part 1 question practice (shopping, sport, holidays…)", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_question_making.pdf", "Worksheet"],
  ],
});

R(3, 'cities', {
  intro: "City and housing questions are about urbanisation, traffic, house prices, green space and the future of homes. Recent UN data is very useful here.",
  ideas: [
    ["Why do people move to cities?", "Cities offer more jobs, higher salaries, better schools and hospitals.", "City life brings high living costs, pollution, long commutes and sometimes loneliness."],
    ["Rent or buy?", "Buying a home gives security and is seen as an investment, especially in Vietnam.", "Renting is more flexible and avoids huge loans, which suits young people who move for work."],
    ["How to reduce traffic jams?", "Better public transport, cycle lanes and flexible working hours.", "Some cities charge drivers to enter the centre, though this can be unpopular."],
    ["Do cities need more green space?", "Parks cool the city, clean the air and are good for mental health.", "Land is expensive, so green space competes with housing and offices."],
  ],
  facts: [
    ["In 2025, cities are home to 45% of the world's 8.2 billion people – more than double the 20% share in 1950.", "United Nations, World Urbanization Prospects 2025 (Nov 2025)", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/"],
    ["Two-thirds of the world's population growth until 2050 is expected to happen in cities, but more than 3,000 cities shrank between 2015 and 2025.", "United Nations, World Urbanization Prospects 2025", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/"],
  ],
  v6: [
    ["traffic jam", "tắc đường", "Traffic jams are a daily problem in Ho Chi Minh City."],
    ["the countryside", "nông thôn", "Life in the countryside is quieter."],
    ["rent", "thuê nhà / tiền thuê", "Rent is very high in the city centre."],
    ["neighbourhood", "khu phố", "My neighbourhood is safe and friendly."],
    ["green space", "không gian xanh", "We need more green space for children."],
    ["crowded", "đông đúc", "Big cities are noisy and crowded."],
  ],
  v7: [
    ["urbanisation", "đô thị hóa", "Rapid urbanisation puts pressure on housing."],
    ["the cost of living", "chi phí sinh hoạt", "The cost of living in Hanoi has risen sharply."],
    ["urban sprawl", "đô thị mở rộng tràn lan", "Urban sprawl means longer commutes."],
    ["affordable housing", "nhà ở giá phù hợp", "The government should build more affordable housing."],
    ["commute", "đi làm hằng ngày (quãng đường)", "My commute takes an hour each way."],
    ["infrastructure", "cơ sở hạ tầng", "The city's infrastructure can't keep up with growth."],
  ],
  s6: [
    ["There are more/fewer ... than ...", "There are more opportunities in the city than in the countryside."],
    ["If I could ..., I would ...", "If I could choose, I would live near a park."],
  ],
  s7: [
    ["Not only ... but ... as well", "Cities not only offer jobs but provide better healthcare as well."],
    ["Unless ... , ... will ...", "Unless the city invests in the metro, traffic will keep getting worse."],
  ],
  links: [
    ["UN: Cities are home to 45% of the global population (2025)", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/", "Read"],
    ["UN News: Cities now home to nearly half of humanity", "https://news.un.org/en/story/2025/11/1166395", "Read"],
  ],
});

R(3, 'sport', {
  intro: "Sport questions are about why people watch and play sport, professional athletes, big events, sport on TV and how to get people moving.",
  ideas: [
    ["Are athletes paid too much?", "Top players earn far more than nurses or teachers, which seems unfair.", "Their careers are short, the risks are high, and they bring in huge money from tickets and advertising."],
    ["Should governments host big sports events?", "Events attract tourists, create jobs and make people proud.", "They are very expensive, and new stadiums are sometimes left empty afterwards."],
    ["Team sports or individual sports?", "Team sports teach cooperation and communication.", "Individual sports build self-discipline and let people train on their own schedule."],
    ["How can people be encouraged to exercise?", "Free public facilities, cycle paths and workplace programmes help.", "People also need time and motivation; making exercise social and fun matters as much as facilities."],
    ["Does the crowd affect athletes?", "Cheering makes athletes more confident and gives them extra energy, which is one reason teams often play better at home.", "A demanding crowd can add pressure: some players get nervous and make mistakes."],
    ["Why is football so popular to watch in Vietnam?", "It is easy to follow, and watching big matches in cafés or on the street brings people together.", "Some people feel it gets too much attention, while other sports like athletics or swimming are hardly shown."],
  ],
  facts: [
    ["Nearly a third of adults worldwide (about 1.8 billion people) were not active enough in 2022.", "WHO news release (June 2024)", "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity"],
  ],
  v6: [
    ["keep fit", "giữ gìn sức khỏe", "Playing badminton helps me keep fit."],
    ["team spirit", "tinh thần đồng đội", "Football teaches children team spirit."],
    ["support a team", "cổ vũ một đội", "I support the national football team."],
    ["professional athlete", "vận động viên chuyên nghiệp", "Professional athletes train every day."],
    ["competition", "cuộc thi", "She won a swimming competition."],
    ["role model", "tấm gương", "Famous athletes can be role models for children."],
  ],
  v7: [
    ["physically inactive", "ít vận động thể chất", "Many office workers are physically inactive."],
    ["self-discipline", "tính kỷ luật tự giác", "Running alone requires a lot of self-discipline."],
    ["host a major event", "đăng cai sự kiện lớn", "Hosting a major event can boost tourism."],
    ["sports facilities", "cơ sở vật chất thể thao", "Public sports facilities should be free."],
    ["sportsmanship", "tinh thần thể thao", "Good sportsmanship means respecting your opponent."],
    ["a sense of belonging", "cảm giác thuộc về", "Supporting a team gives people a sense of belonging."],
  ],
  s6: [
    ["Playing/Doing ... is good for ...", "Playing team sports is good for children's confidence."],
    ["I'd say that ...", "I'd say that watching sport brings people together."],
  ],
  s7: [
    ["Even though ..., ... still ...", "Even though athletes earn a lot, they still face huge pressure."],
    ["Had ..., ... would have ...", "Had the city planned better, the stadium would not be empty now."],
  ],
  links: [
    ["WHO: Nearly 1.8 billion adults not active enough", "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity", "Read"],
    ["WHO: Physical activity – key facts", "https://www.who.int/news-room/fact-sheets/detail/physical-activity", "Read"],
  ],
});
// Topic vocabulary for each review. V(key, [[word, Vietnamese, synonyms ('' if none), example, lowerFrequency 0/1]])
// '*' (lowerFrequency = 1) marks words that are less common in everyday speech but natural and useful in IELTS.
// Examples are written like parts of real spoken answers; harder words get 2–3 sentences to show the context.

// ---------- Part 1 ----------
// Examples follow a Grade 11 student in a small town in northern Vietnam.
V('1:work-study', [
  ["extra classes", "lớp học thêm", "private tutoring*", "Like most students in my town, I go to extra classes after school. I have English on Monday and Wednesday and Maths on Friday, so I rarely get home before seven.", 0],
  ["favourite subject", "môn học yêu thích", "", "English is my favourite subject because I can use it outside the classroom, for example when I watch YouTube videos or chat with players in online games.", 0],
  ["timetable", "thời khóa biểu", "schedule", "Our timetable is quite packed this year. We have five lessons every morning and sometimes two more in the afternoon.", 0],
  ["workload", "khối lượng bài vở", "", "The workload in Grade 11 is much heavier than in Grade 10. We have tests almost every week, so I often study until eleven at night.", 0],
  ["get good marks", "đạt điểm cao", "get good grades", "My parents don't put too much pressure on me, but they do expect me to get good marks in the main subjects like Maths and Literature.", 0],
  ["elective subjects", "các môn học lựa chọn", "optional subjects", "In Grade 10 we had to choose our elective subjects. I picked Geography and History because I'm much better at them than at Chemistry.", 1],
  ["the graduation exam", "kỳ thi tốt nghiệp THPT", "the final exam", "Next year we'll take the national graduation exam, so our teachers are already giving us practice tests. Everyone in my class is a bit nervous about it.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "I'm thinking of studying IT at university because the career prospects are excellent. Almost every company needs people with digital skills these days.", 0],
]);
V('1:hometown', [
  ["I'm from ...", "tôi đến từ ...", "I come from ...", "I'm from a small town in Phu Tho province, in the north of Vietnam. It's about two hours from Hanoi by bus.", 0],
  ["be famous for", "nổi tiếng với", "be known for", "My province is famous for the Hung Kings Temple. Every spring, thousands of people come for the festival, and the roads in my town get really busy.", 0],
  ["peaceful", "yên bình", "quiet, calm", "Compared with Hanoi, my town is very peaceful. There's hardly any traffic, so I can ride my bike everywhere without worrying.", 0],
  ["the pace of life", "nhịp sống", "", "The pace of life in my town is quite slow. In the evening, people walk around the lake, and the old men sit and drink tea for hours.", 0],
  ["everyone knows everyone", "ai cũng biết nhau", "", "It's such a small town that everyone knows everyone. If I do something silly in the street, my mum hears about it before I get home!", 0],
  ["change a lot", "thay đổi nhiều", "change dramatically*", "My hometown has changed a lot in the last ten years. There used to be rice fields behind my house, but now there's a new road and rows of houses.", 0],
  ["job opportunities", "cơ hội việc làm", "job openings", "There aren't many job opportunities for young people in my town, so most of my cousins work in Hanoi or in the industrial zones nearby.", 0],
  ["settle down", "ổn định cuộc sống", "", "Right now I want to live in a big city, but I might go back and settle down in my hometown when I'm older, so I can be near my parents.", 0],
]);
V('1:home', [
  ["a tube house", "nhà ống", "", "Like many families in my town, we live in a tube house. It's very narrow, only about four metres wide, but it has three floors, and the shop is on the ground floor.", 0],
  ["cosy", "ấm cúng", "snug*", "My bedroom is small, but it's really cosy. I've got fairy lights above my desk and a soft blanket, so it's the perfect place to relax after school.", 0],
  ["spacious", "rộng rãi", "roomy", "My uncle's house in the village is much more spacious than ours. It has a big yard where the kids can play badminton and the adults can sit and drink tea.", 1],
  ["share a room", "ở chung phòng", "", "I share a room with my younger brother. It's fine most of the time, but he plays games late at night when I'm trying to sleep.", 0],
  ["noisy", "ồn ào", "loud", "Our house is right on the main road, so it can be quite noisy. Trucks go past early in the morning, and I sometimes wake up before my alarm.", 0],
  ["three generations", "ba thế hệ", "", "There are three generations in my house: my grandmother, my parents, and my brother and me. It's very common in my town, and I like always having someone at home.", 0],
  ["peace and quiet", "sự yên tĩnh", "", "With five people and a shop in the house, my bedroom is the only place where I can get some peace and quiet to study.", 0],
  ["neighbourhood", "khu phố", "area", "It's a friendly neighbourhood. The neighbours often bring us fruit from their gardens, and the kids play together in the alley every evening.", 0],
]);
V('1:daily-routine', [
  ["routine", "thói quen hằng ngày", "schedule", "My routine is the same every weekday: school in the morning, extra classes in the afternoon and homework in the evening. There isn't much time for anything else.", 0],
  ["get up", "thức dậy", "wake up", "I usually get up at half past five, because school starts at seven and I like to have breakfast at the sticky rice stall on my way.", 0],
  ["a morning person", "người hoạt động tốt buổi sáng", "an early bird", "My best friend is definitely a morning person. She revises vocabulary at five in the morning, while I'm still fast asleep!", 0],
  ["a night owl", "cú đêm", "", "I'm a real night owl. My brain works best after ten at night, but that's a problem because school starts so early.", 0],
  ["hectic", "bận rộn, hối hả", "busy, chaotic", "Mornings are always hectic in my house. Everyone is getting ready at the same time, my mum is opening the shop, and my brother can never find his school bag.", 1],
  ["sleep in", "ngủ nướng", "lie in", "On weekdays I'm up before six, so on Sundays I love to sleep in until about eight. It's the only day I don't set an alarm.", 0],
  ["fit in", "sắp xếp thời gian cho", "make time for", "My schedule is really busy, but I try to fit in a game of badminton with my neighbours after dinner, even if it's only for twenty minutes.", 0],
  ["unwind", "thư giãn", "relax, wind down", "After a long day of lessons and extra classes, I usually unwind by listening to music or chatting with my friends online.", 0],
]);
V('1:food', [
  ["a family meal", "bữa cơm gia đình", "", "Dinner is the only family meal of the day, because we all have breakfast and lunch at different times. We sit together, eat rice and talk about our day.", 0],
  ["street snacks", "đồ ăn vặt đường phố", "street food", "There are lots of street snacks outside my school gate, like banh mi, fried nem chua and sweet soup. My friends and I buy something almost every afternoon.", 0],
  ["delicious", "ngon", "tasty", "My grandmother's crab noodle soup is absolutely delicious. She makes it every summer, when it's too hot to eat heavy food.", 0],
  ["spicy", "cay", "hot", "I love spicy food, especially Korean tteokbokki. There's a small shop near my school that sells it, and it's always full of students.", 0],
  ["eat out", "ăn ngoài", "go out to eat", "We don't eat out very often because there aren't many restaurants in my town. We usually go to a hotpot restaurant only for birthdays.", 0],
  ["have a sweet tooth", "thích đồ ngọt", "", "I have a real sweet tooth. I can never say no to milk tea or sweet soup, even though I know it's not very healthy.", 0],
  ["can't stand", "không chịu được", "hate", "As a child, I couldn't stand bitter melon. I used to hide it under my rice so my mum wouldn't see it.", 0],
  ["a signature dish", "món tủ", "speciality", "My grandmother's signature dish is caramelised pork with eggs. She always makes it for Tet, and all my cousins fight over the last piece.", 0],
]);
V('1:music', [
  ["genre", "thể loại", "type of music", "Pop is my favourite genre, but recently I've started listening to rap as well, because a lot of Vietnamese rappers write really clever lyrics.", 0],
  ["catchy", "bắt tai", "", "Some K-pop songs are so catchy that I end up singing them all day, even in class, and my friends tell me to stop!", 0],
  ["lyrics", "lời bài hát", "words", "I like English songs with simple lyrics, because I can understand them and learn new expressions at the same time.", 0],
  ["sing along", "hát theo", "", "When my favourite song comes on, I can't help singing along, even when I'm doing my Maths homework.", 0],
  ["karaoke", "hát karaoke", "", "Karaoke is really popular with students in my town. After every big exam, my class books a room and we sing for two or three hours.", 0],
  ["put me in a good mood", "khiến tôi vui", "cheer me up", "Upbeat songs always put me in a good mood, so I listen to them before school when I'm still sleepy.", 0],
  ["taste in music", "gu âm nhạc", "", "My taste in music is very different from my parents'. They love old bolero songs, while I prefer pop and rap, so we argue about what to play in the car.", 0],
  ["a bit rusty", "hơi lụt nghề", "out of practice", "I learned the keyboard in primary school, but I'm a bit rusty now because I haven't practised since Grade 6.", 0],
]);
V('1:reading', [
  ["comics / manga", "truyện tranh", "", "I grew up reading comics like Doraemon and Detective Conan. My friends and I used to swap them at break time.", 0],
  ["textbook", "sách giáo khoa", "coursebook", "To be honest, most of what I read these days is textbooks. With so many subjects, there's not much time left for reading for fun.", 0],
  ["a bookworm", "mọt sách", "", "I was a real bookworm in primary school. I read under my blanket with a torch until my mum caught me and took the book away.", 0],
  ["a page-turner", "cuốn sách hấp dẫn khó rời mắt", "a gripping book*", "The last novel I read was a real page-turner. I started it on Saturday afternoon and couldn't put it down until midnight.", 0],
  ["borrow", "mượn", "", "Our school library is quite small, so I usually borrow books from my friends and lend them mine in return.", 0],
  ["folk tales", "truyện dân gian", "fairy tales", "My grandmother told me lots of Vietnamese folk tales when I was little, like the story of the Hung Kings and the legend of Son Tinh and Thuy Tinh.", 0],
  ["attention span", "khả năng tập trung", "", "I think short videos have shortened my attention span. I find it hard to read more than ten pages without checking my phone.", 0],
  ["easier on the eyes", "đỡ mỏi mắt hơn", "", "Paper books are much easier on the eyes. After reading on my phone for half an hour, my eyes feel really tired.", 0],
]);
V('1:weather', [
  ["four seasons", "bốn mùa", "", "Unlike the south, the north of Vietnam has four seasons, so we need summer clothes, warm jackets and everything in between.", 0],
  ["humid", "ẩm ướt", "muggy*", "Summers in my town are hot and humid. After riding to school, my shirt is already wet, even at seven in the morning.", 0],
  ["drizzle", "mưa phùn", "light rain", "In late winter there's often drizzle for days. It's not heavy rain, but everything feels cold and wet, and the roads get muddy.", 0],
  ["damp", "ẩm thấp", "wet", "In spring the air is so damp that the walls and floor get wet, and clothes take days to dry. My mum hates it because the house always feels sticky.", 0],
  ["pouring with rain", "mưa như trút", "pouring down", "It was pouring with rain on the way home yesterday. My raincoat didn't help at all, and the street near the market was completely flooded.", 0],
  ["a heatwave", "đợt nắng nóng", "", "There was a heatwave last June, and the temperature reached thirty-nine degrees. Our classroom only has ceiling fans, so it was really hard to concentrate.", 0],
  ["chilly", "se lạnh", "cold", "I love early winter mornings when it's a bit chilly. It's the perfect weather for a hot bowl of pho before school.", 0],
  ["feel a bit down", "hơi buồn", "feel low", "The weather definitely affects my mood. When it's grey and drizzly for a whole week, I feel a bit down and don't want to get out of bed.", 0],
]);
V('1:free-time', [
  ["hobby", "sở thích", "pastime*", "My main hobby is badminton. My neighbours and I put a net across the alley and play almost every evening after dinner.", 0],
  ["hang out", "đi chơi", "spend time (with)", "At the weekend I usually hang out with my friends at a milk tea shop near the lake. We chat for hours and sometimes do our homework together.", 0],
  ["mobile games", "trò chơi trên điện thoại", "", "Lots of boys in my class play mobile games together in the evening. They play in a team, so they spend the next day at school talking about it.", 0],
  ["take up", "bắt đầu (một sở thích)", "start", "I'd like to take up swimming next summer. There's a new pool in the city, and I think it's an important skill to have.", 0],
  ["give it a go", "thử xem", "give it a try", "I've never tried drawing seriously, but my friend is really good at it and says she can teach me, so I might give it a go.", 0],
  ["recharge my batteries", "nạp lại năng lượng", "", "I enjoy being with friends, but after a long week of tests I need a quiet Sunday at home to recharge my batteries.", 0],
  ["keep me busy", "khiến tôi bận rộn", "", "School and extra classes keep me busy most of the week, so I have much less free time than when I was in primary school.", 0],
  ["be into", "thích, mê", "be keen on", "I'm really into photography at the moment. I take photos of the rice fields and the sunset with my phone and post them online.", 0],
]);
V('1:friends', [
  ["classmates", "bạn cùng lớp", "", "There are forty-two students in my class, and we've been classmates since Grade 10, so we know each other really well.", 0],
  ["close friend", "bạn thân", "best friend", "I have two close friends, Linh and Nam. We sit near each other in class and go to the same extra classes after school.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with most of my classmates, but I'm closest to the people in my study group, because we spend so much time together.", 0],
  ["have a lot in common", "có nhiều điểm chung", "", "Linh and I have a lot in common. We like the same singers and the same food, and we both want to study in Hanoi.", 0],
  ["keep in touch", "giữ liên lạc", "stay in touch", "Some of my friends from secondary school went to other high schools, but we keep in touch through Messenger and meet up at Tet.", 0],
  ["lose touch with", "mất liên lạc với", "drift apart*", "Sadly, I've lost touch with a few friends from primary school. Their families moved to the city, and we just stopped messaging.", 0],
  ["meet up", "gặp gỡ", "get together", "We usually meet up at a milk tea shop after our extra classes, just for half an hour before we go home for dinner.", 0],
  ["someone I can rely on", "người tôi có thể tin cậy", "someone I can count on", "For me, a good friend is someone I can rely on. When I was ill last term, my best friend brought me her notes every day.", 0],
]);
V('1:sports', [
  ["play for fun", "chơi cho vui", "", "I never joined a club. I used to play for fun with the kids in my neighbourhood, usually on the school field after class.", 0],
  ["keep fit", "giữ sức khỏe", "stay in shape", "I play badminton with my dad on Sunday mornings to keep fit after sitting at my desk all week.", 0],
  ["support the national team", "ủng hộ đội tuyển quốc gia", "cheer for", "Like most people in my town, I support the national team, and I never miss an important match.", 0],
  ["a big fan of", "người hâm mộ lớn của", "", "My brother is a big fan of Manchester United. He even has a poster of the players above his bed.", 0],
  ["live on TV", "trực tiếp trên TV", "", "The final was shown live on TV, so the whole street gathered at a café to watch it on a big screen.", 0],
  ["highlights", "những pha nổi bật", "", "I don't have time to watch whole matches, so I usually watch the highlights on YouTube the next morning.", 0],
  ["coverage", "việc đưa tin, phát sóng", "broadcasting", "Football gets a lot of coverage on Vietnamese TV, but sports like athletics or swimming hardly appear.", 1],
  ["go wild", "vỡ òa, phát cuồng", "", "Whenever Vietnam scores a goal, people in my town go wild: they ride around on motorbikes waving flags.", 0],
]);
V('1:phones', [
  ["screen time", "thời gian dùng màn hình", "", "To be honest, my screen time is about four hours a day, mostly in the evening. My phone even sends me a weekly report, which makes me feel guilty.", 0],
  ["glued to my phone", "dán mắt vào điện thoại", "", "My brother is glued to his phone the moment he gets home. My mum has to call him three times before he comes down for dinner.", 0],
  ["the class group", "nhóm lớp (trên Zalo)", "", "Our form teacher posts everything in the class group on Zalo, like homework, test dates and school notices, so I have to check it every evening.", 0],
  ["notifications", "thông báo", "alerts", "When I'm doing my homework, I turn off all notifications. Otherwise I check my phone every five minutes and never finish anything.", 0],
  ["look up", "tra cứu", "search for", "I use my phone to look up new English words. It's much faster than a paper dictionary, and I can hear the pronunciation as well.", 0],
  ["addicted to", "nghiện", "hooked on", "Some of my classmates are addicted to mobile games. They play until two in the morning and then fall asleep in the first lesson.", 0],
  ["not allowed to", "không được phép", "banned from", "We're not allowed to use our phones in class. The teacher keeps them in a box on her desk until break time.", 0],
  ["a phone-free day", "một ngày không điện thoại", "a digital detox*", "Last summer my family tried a phone-free day at my grandparents' house. At first it was hard, but by the evening we were playing cards and laughing together.", 1],
]);
V('1:shopping-p1', [
  ["pocket money", "tiền tiêu vặt", "allowance", "My parents give me a little pocket money every week. I usually spend it on milk tea and snacks, and save the rest for something bigger.", 0],
  ["lucky money", "tiền lì xì", "", "At Tet I get lucky money from my relatives. Most of it goes into my savings, but I always keep a little to buy something I really want.", 0],
  ["shop online", "mua sắm trực tuyến", "buy online", "I usually shop online because there aren't many clothes shops in my town. Apps like Shopee have much more choice, and the delivery only takes a few days.", 0],
  ["try on", "mặc thử", "", "For shoes, I prefer going to a shop so I can try them on. I once bought a pair online, and they were too small.", 0],
  ["on sale", "đang giảm giá", "discounted, reduced", "Everything on the shopping apps is on sale on special days like the eleventh of November, so my friends and I wait until then to buy clothes.", 0],
  ["bargain", "mặc cả", "haggle*", "My mum is really good at bargaining at the market. She always gets a lower price, while I'm too shy to ask.", 0],
  ["on impulse", "một cách bốc đồng", "", "I'm guilty of buying things on impulse, especially cute pens and stickers. Then I realise I already have dozens at home.", 0],
  ["value for money", "đáng đồng tiền", "good value", "The local market is great value for money. You can get fresh vegetables and fruit for much less than in the supermarket.", 0],
]);

V('1:cellphones', [
  ["invent", "phát minh", "create", "The cell phone was invented by a team at Motorola. Before that, you could only make calls from a phone connected to a wire.", 0],
  ["handheld", "cầm tay", "portable", "Cooper's phone was the first handheld cell phone. Earlier mobile phones were built into cars because they were too big to carry.", 0],
  ["a prototype", "mẫu thử đầu tiên", "a first model", "The phone Cooper used in 1973 was only a prototype. It took another ten years before Motorola could sell a real version to the public.", 1],
  ["a rival", "đối thủ", "a competitor", "Cooper made his first call to Joel Engel, his rival at Bell Labs. Both companies were racing to build the first cell phone.", 0],
  ["battery life", "thời lượng pin", "", "The first phones had terrible battery life. You could only talk for about thirty minutes, and then you had to charge it for ten hours.", 0],
  ["a reward", "phần thưởng", "a prize", "My parents bought me a new phone as a reward for passing the Grade 10 entrance exam, so it means a lot to me.", 0],
  ["screen time", "thời gian dùng màn hình", "", "My screen time is about four hours a day, but only one hour of that is for studying. The rest is music and short videos.", 0],
  ["cut down on", "cắt giảm", "reduce", "I'm trying to cut down on my screen time before bed, because it stops me from falling asleep.", 0],
]);

// ---------- Part 2 ----------
V('2:people', [
  ["look up to", "kính trọng, ngưỡng mộ", "admire, respect", "I've always looked up to my grandfather. He was a teacher for forty years, and even now former students visit him to say thank you.", 0],
  ["have a big influence on", "ảnh hưởng lớn đến", "", "My English teacher in high school had a big influence on me. Before her class I hated English, but she made it so fun that I decided to study it at university.", 0],
  ["role model", "tấm gương", "", "My aunt has been a great role model for me. She grew up in a poor village but worked incredibly hard and became a doctor.", 0],
  ["down-to-earth", "giản dị, gần gũi", "humble, modest", "Despite being famous, he's very down-to-earth. In interviews he talks about his family and never shows off his money.", 0],
  ["hard-working", "chăm chỉ", "diligent*", "My father is the most hard-working person I know. He gets up at five every morning and never complains, even when he's tired.", 0],
  ["patient", "kiên nhẫn", "", "What I remember most about her is how patient she was. She would explain the same thing five times until every student understood.", 0],
  ["supportive", "luôn ủng hộ, hỗ trợ", "encouraging", "My parents have always been very supportive. When I failed my first IELTS test, they told me to try again instead of giving up.", 0],
  ["believe in myself", "tin vào bản thân", "have confidence in myself", "The most important thing he taught me was to believe in myself. Before that, I was too shy to speak in front of the class.", 0],
]);
V('2:places', [
  ["breathtaking", "đẹp ngoạn mục", "stunning, spectacular", "We climbed to the top of the mountain just before sunrise. The view over the valley was absolutely breathtaking – I'll never forget it.", 0],
  ["crowded", "đông đúc", "packed", "The old town is lovely, but it gets really crowded at weekends, so I usually go on a weekday morning.", 0],
  ["peaceful", "yên bình", "calm, quiet", "It's a peaceful place where I can sit by the lake, read a book and forget about my problems for a while.", 0],
  ["bustling", "nhộn nhịp", "busy, lively", "The night market is bustling with people from six o'clock. You can hear music, smell grilled food everywhere and see people bargaining at every stall.", 0],
  ["a hidden gem", "viên ngọc ẩn (nơi tuyệt đẹp ít người biết)", "", "The café I want to talk about is a hidden gem. It's at the end of a tiny alley, so most tourists walk past without noticing it.", 0],
  ["off the beaten track", "ít người biết đến, xa khu du lịch", "", "I prefer places that are a bit off the beaten track. Last year we visited a small fishing village with no hotels at all. It was quiet, cheap and very authentic.", 1],
  ["scenery", "phong cảnh", "landscape, view", "The scenery in Ha Giang is amazing, with rice terraces, high mountains and winding roads.", 0],
  ["clear my head", "làm đầu óc thoải mái", "", "Whenever I feel stressed about exams, I go there to clear my head. After an hour by the river, I always feel calmer.", 0],
]);
V('2:objects', [
  ["sentimental value", "giá trị tinh thần", "", "The watch isn't expensive at all, but it has great sentimental value because it belonged to my grandfather. He gave it to me just before he passed away.", 0],
  ["brand new", "mới tinh", "", "I've had this bike for two years, but I take good care of it, so it still looks brand new.", 0],
  ["second-hand", "đồ cũ", "used", "I bought a second-hand laptop from a friend. It was much cheaper than a new one, and it still works perfectly.", 0],
  ["handy", "tiện lợi", "useful, practical", "It's small and light, so it's really handy for travelling. I can fit it in my backpack and use it anywhere.", 0],
  ["remind me of", "gợi tôi nhớ đến", "", "This bracelet reminds me of my grandmother. Every time I look at it, I think of her stories and her warm smile.", 0],
  ["can't live without", "không thể sống thiếu", "", "I honestly can't live without my laptop. I use it for my studies, my part-time job and even to video-call my family.", 0],
  ["a gift", "món quà", "a present", "It was a gift from my best friend for my eighteenth birthday, and she wrote a short note inside the box.", 0],
  ["worth every penny", "đáng từng đồng", "", "The headphones were quite expensive, but they were worth every penny. I use them every day, and the sound quality is amazing.", 0],
]);
V('2:experiences', [
  ["at first", "lúc đầu", "initially*", "At first, I was really nervous because I had never spoken in front of so many people. But after a few minutes, I started to relax.", 0],
  ["suddenly", "đột nhiên", "all of a sudden", "We were walking back to the hotel when suddenly it started pouring with rain, and we had to run into a small café.", 0],
  ["in the end", "cuối cùng", "eventually, finally", "We got lost twice and the bus broke down, but in the end everything worked out fine and we arrived just in time.", 0],
  ["it turned out that", "hóa ra là", "", "I thought the old woman was waiting for a bus, but it turned out that she was lost. She had come from the countryside and couldn't find her granddaughter's house.", 0],
  ["a sense of achievement", "cảm giác thành tựu", "", "When I finally finished the marathon, I felt a real sense of achievement. Six months earlier, I couldn't even run five kilometres.", 0],
  ["out of my comfort zone", "ra khỏi vùng an toàn", "", "Joining the debate club took me out of my comfort zone. I'm naturally shy, so arguing in front of an audience was really scary at first, but it made me much more confident.", 0],
  ["memorable", "đáng nhớ", "unforgettable", "It was one of the most memorable days of my life, mainly because my whole family was there together for the first time in years.", 0],
  ["learn the hard way", "học được bài học qua trải nghiệm khó khăn", "", "I learned the hard way to always check the weather before a trip. We went hiking without raincoats, got completely soaked, and I caught a cold for a week.", 0],
]);
V('2:activities', [
  ["take up", "bắt đầu (một hoạt động)", "start", "I took up badminton two years ago because my friends played every weekend, and now I play three times a week.", 0],
  ["get the hang of it", "quen tay, nắm được cách làm", "", "Swimming was really difficult at first. I kept swallowing water, but after about a month I finally got the hang of it.", 0],
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I go swimming twice a week to keep fit. Since I started, I've had more energy and I sleep much better.", 0],
  ["relieve stress", "giảm căng thẳng", "unwind", "Running really helps me relieve stress. When I'm worried about exams, a thirty-minute run clears my mind.", 0],
  ["make progress", "tiến bộ", "improve", "I've made a lot of progress since last year. At first I could only play simple songs, but now I can play quite difficult pieces.", 0],
  ["challenging", "đầy thử thách", "difficult, demanding", "Rock climbing is quite challenging, both physically and mentally, but that's exactly why I enjoy it.", 0],
  ["keep me motivated", "giữ động lực cho tôi", "", "Training alone is boring, so I joined a running club. Having friends to train with really keeps me motivated, even on rainy days.", 0],
  ["a steep learning curve", "giai đoạn học khó khăn ban đầu", "", "Learning to code has a steep learning curve. For the first few weeks I understood almost nothing, but once I learned the basics, it became much easier and more fun.", 1],
]);
V('2:media', [
  ["the plot", "cốt truyện", "the storyline", "The plot is quite simple: a young girl moves to a new city and struggles to make friends. But the way the story is told is very moving.", 0],
  ["it's set in", "lấy bối cảnh ở", "it takes place in", "The film is set in Hanoi in the 1990s, so it shows how different the city looked before all the modern buildings appeared.", 0],
  ["the main character", "nhân vật chính", "the protagonist*", "The main character is a young teacher who goes to work in a poor mountain village and changes the lives of her students.", 0],
  ["moving", "cảm động", "touching", "The ending was really moving. Almost everyone in the cinema was crying, including me.", 0],
  ["hilarious", "cực kỳ buồn cười", "very funny", "Some scenes are absolutely hilarious. My brother and I were laughing so hard that we had to pause the film.", 0],
  ["user-friendly", "dễ sử dụng", "easy to use", "What I like most about the app is that it's very user-friendly. Even my grandmother learned to use it in a few minutes.", 0],
  ["highly recommend", "rất muốn giới thiệu", "", "I'd highly recommend it to anyone who's learning English, because the lessons are short, fun and completely free.", 0],
  ["it really stuck with me", "nó đọng lại trong tôi", "", "I watched it years ago, but the message really stuck with me: success means nothing if you don't have people to share it with.", 0],
]);

// ---------- Part 3 ----------
V('3:art', [
  ["express feelings", "bày tỏ cảm xúc", "express emotions", "I think art gives people a way to express their feelings when they can't find the right words. For example, children often draw pictures to show how they feel about their family.", 0],
  ["creative", "sáng tạo", "imaginative", "Art lessons help students become more creative, and that's useful in any job, not just for artists.", 0],
  ["creativity", "sự sáng tạo", "imagination", "Schools should encourage creativity instead of only preparing students for exams. Employers today want people who can come up with new ideas.", 0],
  ["exhibition", "triển lãm", "show", "Last month I went to a photography exhibition about life in the Mekong Delta, and it made me see my own country in a new way.", 0],
  ["gallery", "phòng trưng bày", "", "The new gallery in the city centre is free on Sundays, so it's always full of students and young families.", 0],
  ["talented", "có tài", "gifted", "Some people are naturally talented at drawing, but I believe most people can become good artists with enough practice.", 0],
  ["traditional art", "nghệ thuật truyền thống", "folk art", "Water puppetry is a famous form of traditional art in Vietnam, but fewer young people are learning it nowadays.", 0],
  ["cultural heritage", "di sản văn hóa", "", "Museums play an important role in protecting our cultural heritage. Without them, many old paintings and objects would be lost or forgotten, and future generations wouldn't know where they come from.", 0],
  ["open to interpretation", "có nhiều cách hiểu", "", "A lot of modern art is open to interpretation. Two people can look at the same painting and see completely different things, and I think that's what makes it interesting.", 0],
  ["appreciate", "trân trọng, cảm thụ", "value, enjoy", "You don't need to be an expert to appreciate art. Sometimes you just like the colours or the feeling a picture gives you.", 0],
  ["thought-provoking", "gợi suy nghĩ", "", "Some street art is surprisingly thought-provoking. I once saw a mural about plastic pollution in the ocean, and it made me think about my own habits much more than any news report.", 1],
  ["aesthetic", "(thuộc) thẩm mỹ", "artistic", "Beyond its aesthetic value, art also records history. Old paintings show us how people dressed, worked and lived hundreds of years ago, so they're beautiful and educational at the same time.", 1],
]);
V('3:education', [
  ["get a degree", "lấy bằng đại học", "graduate", "Many young people want to get a degree because they believe it's the only way to find a well-paid job.", 0],
  ["study abroad", "du học", "study overseas", "More and more Vietnamese students choose to study abroad, mainly to improve their English and experience a different culture.", 0],
  ["practical skills", "kỹ năng thực tế", "hands-on skills", "I think schools should teach more practical skills, like how to manage money or communicate at work, because many graduates don't know these things.", 0],
  ["exam pressure", "áp lực thi cử", "academic pressure", "Exam pressure can make students very stressed. In my country, many teenagers study until midnight before the university entrance exam.", 0],
  ["learn by heart", "học thuộc lòng", "memorise", "When I was at school, we had to learn long poems by heart, but I've forgotten most of them now.", 0],
  ["rote learning", "học vẹt", "", "The problem with rote learning is that students can repeat information but can't use it. For example, someone might memorise a grammar rule perfectly and still make mistakes when they speak.", 1],
  ["critical thinking", "tư duy phản biện", "", "Universities should focus more on critical thinking. Students need to learn how to question information and judge whether something is true, especially with so much fake news online.", 0],
  ["vocational training", "đào tạo nghề", "job training", "Not everyone needs to go to university. Vocational training in areas like cooking, IT or mechanics can lead to well-paid jobs, and students start working much sooner.", 1],
  ["online learning", "học trực tuyến", "e-learning", "Online learning became very common during the pandemic, and many people still use it because it's flexible and cheaper.", 0],
  ["face-to-face classes", "lớp học trực tiếp", "in-person classes", "Personally, I prefer face-to-face classes because I can ask questions straight away and I stay more focused.", 0],
  ["well-rounded", "toàn diện", "balanced", "I believe sport and music are part of a well-rounded education. They teach teamwork and creativity, which exams can't measure.", 0],
  ["lifelong learning", "học tập suốt đời", "", "In a fast-changing job market, lifelong learning is essential. My father is fifty, but he's taking an online course in data analysis so he doesn't fall behind.", 0],
]);
V('3:technology', [
  ["screen time", "thời gian dùng màn hình", "", "I think parents should limit their children's screen time, especially before bed, because it affects their sleep.", 0],
  ["social media", "mạng xã hội", "", "Young people spend hours on social media every day, mainly watching short videos and chatting with friends.", 0],
  ["convenient", "tiện lợi", "handy", "Online banking is really convenient. I can pay bills or send money to my parents in a few seconds without going to the bank.", 0],
  ["addicted to", "nghiện", "hooked on", "Some teenagers are so addicted to online games that their grades drop and they stop seeing their friends in real life.", 0],
  ["rely on", "phụ thuộc vào", "depend on", "We rely on our phones for almost everything now – maps, payments, news – so we feel lost when the battery dies.", 0],
  ["replace", "thay thế", "take over from", "In the future, robots may replace some factory workers, but I think jobs that need creativity and empathy will be much harder to automate.", 0],
  ["automation", "tự động hóa", "", "Automation is already changing many jobs. In some factories, one person now controls machines that used to need ten workers.", 0],
  ["artificial intelligence (AI)", "trí tuệ nhân tạo", "", "AI can already write emails, translate texts and even help doctors read X-rays, so I think it will change almost every job in some way.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads very quickly online because people share shocking stories without checking whether they're true.", 0],
  ["the digital divide", "khoảng cách số", "", "The digital divide is still a serious problem. In big cities most students have laptops and fast internet, but in some mountain villages children have to share one old phone, so they fall behind in online learning.", 1],
  ["a double-edged sword", "con dao hai lưỡi", "", "Social media is a double-edged sword. It helps us stay in touch and learn new things, but it can also make people anxious and waste a lot of their time.", 0],
  ["tech-savvy", "thành thạo công nghệ", "good with technology", "Young people are generally more tech-savvy than their parents. I'm always the one who fixes my mum's phone when something goes wrong.", 0],
]);
V('3:environment', [
  ["pollution", "ô nhiễm", "", "Air pollution is a serious problem in Hanoi, especially in winter, when the sky is grey for days and many people wear masks.", 0],
  ["climate change", "biến đổi khí hậu", "global warming", "Climate change is already affecting Vietnam. Floods in the centre are getting worse, and farmers in the Mekong Delta are struggling with salty water.", 0],
  ["recycle", "tái chế", "", "We should recycle paper, glass and plastic, but in many places there aren't enough recycling bins, so people just throw everything away together.", 0],
  ["plastic waste", "rác thải nhựa", "plastic pollution", "A lot of plastic waste ends up in rivers and the sea, where it harms fish and other wildlife.", 0],
  ["single-use plastic", "nhựa dùng một lần", "disposable plastic", "Many cafés have stopped using single-use plastic straws, which is a small but positive step. I'd like to see the same thing with plastic bags in markets.", 0],
  ["public transport", "giao thông công cộng", "", "Better public transport would reduce both traffic and pollution, but only if buses are cheap, clean and on time.", 0],
  ["renewable energy", "năng lượng tái tạo", "clean energy", "Vietnam is investing in renewable energy like solar and wind power, which is great news because coal is still one of the main causes of air pollution.", 0],
  ["carbon footprint", "lượng khí thải carbon", "", "Flying is one of the easiest ways to increase your carbon footprint. If people took the train for shorter trips, it would make a real difference.", 0],
  ["waste management", "quản lý chất thải", "", "In my opinion, poor waste management is the main cause of plastic pollution. If rubbish isn't collected properly, it ends up in rivers, no matter how carefully people use plastic.", 1],
  ["environmentally friendly", "thân thiện với môi trường", "eco-friendly, green", "Cloth bags are more environmentally friendly than plastic ones, and they're stronger too.", 0],
  ["cut down on", "cắt giảm", "reduce", "Individuals can cut down on plastic by bringing their own bottles and bags, but governments also need stricter rules for companies.", 0],
  ["sustainable", "bền vững", "", "Farmers are slowly moving to more sustainable methods. For example, some rice farmers now use fewer chemicals, which protects the soil and water for future generations.", 1],
]);
V('3:work', [
  ["a well-paid job", "công việc lương cao", "a high-paying job", "Of course everyone wants a well-paid job, but I think young people today also care about flexibility and learning opportunities.", 0],
  ["salary", "lương", "pay, income", "Salary isn't the only thing that matters. If you hate your job, even a high salary won't make you happy for long.", 0],
  ["work long hours", "làm việc nhiều giờ", "", "Doctors and nurses often work long hours, sometimes twelve hours a day, which is exhausting.", 0],
  ["get promoted", "được thăng chức", "", "My cousin worked really hard and got promoted to team leader after just two years.", 0],
  ["work from home", "làm việc tại nhà", "work remotely", "My brother works from home three days a week. He saves two hours of commuting every day and says he's more productive.", 0],
  ["colleagues", "đồng nghiệp", "co-workers", "Friendly colleagues make work much more enjoyable. I'd rather earn a bit less and work with people I like.", 0],
  ["job satisfaction", "sự hài lòng trong công việc", "", "For me, job satisfaction matters more than salary. I'd rather do something meaningful, like teaching, than earn a lot in a job I find boring.", 0],
  ["work-life balance", "cân bằng công việc – cuộc sống", "", "More companies now offer flexible hours to help employees keep a healthy work-life balance. That way, parents can pick up their children from school and still finish their work.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "IT offers excellent career prospects, which is why so many students are choosing it at university.", 0],
  ["burnout", "kiệt sức vì công việc", "exhaustion", "Working long hours without proper breaks can lead to burnout. A friend of mine worked twelve hours a day for a year, and in the end she had to quit and rest for months.", 0],
  ["job security", "sự ổn định công việc", "", "Many parents in Vietnam want their children to work for the government because those jobs offer good job security.", 0],
  ["retrain", "đào tạo lại", "reskill*", "As AI spreads, many workers will need to retrain. For example, some office staff whose tasks are automated could learn to manage or check AI systems instead.", 0],
]);
V('3:health', [
  ["a balanced diet", "chế độ ăn cân bằng", "a healthy diet", "A balanced diet includes lots of vegetables, some protein and not too much sugar or salt.", 0],
  ["junk food", "đồ ăn không lành mạnh", "fast food", "Junk food is cheap and quick, which is why so many busy students eat it, but it's really bad for your health in the long run.", 0],
  ["processed food", "thực phẩm chế biến sẵn", "", "Processed food like instant noodles and sausages often contains too much salt and too many chemicals.", 0],
  ["stay fit", "giữ dáng, khỏe mạnh", "keep fit, stay in shape", "I go jogging three times a week to stay fit, and it also helps me sleep better.", 0],
  ["get enough sleep", "ngủ đủ giấc", "", "Students often don't get enough sleep before exams, but that actually makes it harder to remember what they've studied.", 0],
  ["stressed", "căng thẳng", "stressed out, under pressure", "Many office workers feel stressed because of tight deadlines and long working hours.", 0],
  ["mental health", "sức khỏe tinh thần", "well-being", "People are starting to talk more openly about mental health, which is a good thing because many young people struggle with anxiety.", 0],
  ["a sedentary lifestyle", "lối sống ít vận động", "an inactive lifestyle", "Office work often leads to a sedentary lifestyle. People sit at a desk for eight hours, then sit in traffic and sit in front of the TV at home, so they hardly move all day.", 1],
  ["healthcare", "chăm sóc sức khỏe", "medical care", "I believe basic healthcare should be affordable for everyone, not just people who can pay for private hospitals.", 0],
  ["prevention is better than cure", "phòng bệnh hơn chữa bệnh", "", "Prevention is better than cure, so I think the government should spend more on free check-ups and health education. It's much cheaper to stop a disease early than to treat it later.", 0],
  ["take a toll on", "gây tổn hại cho", "harm", "Long-term stress can take a toll on your health. My uncle worked under huge pressure for years, and eventually he developed heart problems.", 1],
  ["check-up", "khám sức khỏe định kỳ", "", "I have a check-up once a year, even when I feel fine, just to make sure everything is OK.", 0],
]);
V('3:family', [
  ["bring up", "nuôi dạy", "raise", "Both my parents worked full-time, so my grandparents helped bring me up.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with my parents because they listen to my opinions, even when they don't agree.", 0],
  ["close-knit", "gắn bó", "close", "I come from a close-knit family. We have dinner together every evening and share everything that happened that day.", 0],
  ["look after", "chăm sóc", "take care of", "In Vietnam, adult children usually look after their parents when they get older. It's seen as a way to say thank you.", 0],
  ["spend quality time", "dành thời gian chất lượng", "", "Parents are busier than ever, so it's important to spend quality time with their children, even if it's just a phone-free dinner together.", 0],
  ["extended family", "đại gia đình", "", "In Vietnam, the extended family is still very important. At Tet, I see my aunts, uncles and cousins, and there are often more than thirty people at one meal.", 0],
  ["the generation gap", "khoảng cách thế hệ", "", "Technology has widened the generation gap. My grandparents don't understand why young people spend so much time online, and young people find it hard to explain.", 0],
  ["an ageing population", "dân số già hóa", "", "Like many countries, Vietnam is facing an ageing population. With fewer young workers and more elderly people, the government will need to spend more on healthcare and pensions.", 0],
  ["the elderly", "người cao tuổi", "older people", "The elderly need more support as they get older, both from their families and from the community.", 0],
  ["pass down", "truyền lại", "hand down", "Grandparents pass down family traditions, like recipes and stories, which helps young people understand where they come from.", 0],
  ["childcare", "việc chăm sóc trẻ", "", "Childcare is very expensive in big cities, so many young couples depend on their parents to look after their kids.", 0],
  ["sibling", "anh chị em ruột", "brother or sister", "I have two siblings, an older sister and a younger brother. Growing up with siblings taught me to share and to compromise.", 1],
]);
V('3:travel', [
  ["tourist attraction", "điểm thu hút du khách", "sight", "Ha Long Bay is one of the most famous tourist attractions in Vietnam, and it's busy all year round.", 0],
  ["go sightseeing", "đi tham quan", "", "On our first day, we went sightseeing in the old town and visited three temples and a museum.", 0],
  ["local culture", "văn hóa địa phương", "local customs", "I think tourists should learn a bit about the local culture before they travel, for example how to dress when visiting a temple.", 0],
  ["broaden your horizons", "mở mang tầm nhìn", "open your mind", "Travelling abroad really broadens your horizons. When you see how people live in other countries, you start to question your own habits and opinions.", 0],
  ["boost the economy", "thúc đẩy nền kinh tế", "", "Tourism can really boost the local economy. In Hoi An, for example, thousands of families earn a living from hotels, restaurants and tailor shops.", 0],
  ["create jobs", "tạo việc làm", "", "Tourism creates jobs not only in hotels and restaurants but also for drivers, tour guides and local craftspeople.", 0],
  ["overcrowded", "quá đông đúc", "packed", "Some beaches are so overcrowded in summer that you can hardly find a place to sit.", 0],
  ["overtourism", "du lịch quá tải", "", "Overtourism is a growing problem in some famous places. When too many visitors arrive at the same time, prices go up for local people, the streets get dirty and the place loses its charm.", 1],
  ["eco-tourism", "du lịch sinh thái", "sustainable tourism", "Eco-tourism is becoming popular in the Mekong Delta. Visitors stay with local families, learn how they farm and help protect the environment instead of damaging it.", 1],
  ["off the beaten track", "ít người biết đến", "", "I prefer places off the beaten track. They're cheaper and quieter, and you get to see how local people really live.", 1],
  ["souvenir", "quà lưu niệm", "", "I always buy a small souvenir for my family, like a postcard or some local snacks.", 0],
  ["accommodation", "chỗ ở", "a place to stay", "Accommodation can be very cheap if you stay in a homestay, and it's a great way to meet local people.", 0],
]);
V('3:media', [
  ["the news", "tin tức", "", "I usually read the news on my phone while I'm having breakfast, mostly on news apps rather than social media.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads quickly on social media because people often share shocking stories before checking them.", 0],
  ["headline", "tiêu đề", "", "Many people only read the headlines and never read the full article, so they often misunderstand the story.", 0],
  ["reliable", "đáng tin cậy", "trustworthy", "I think newspapers are generally more reliable than social media, because journalists have to check their facts.", 0],
  ["biased", "thiên vị", "one-sided", "Some news channels are quite biased, so it's a good idea to compare several sources before forming an opinion.", 0],
  ["check the source", "kiểm tra nguồn tin", "fact-check", "Before you share something online, you should always check the source. If it doesn't come from a trusted website, it might not be true.", 0],
  ["advert / advertisement", "quảng cáo", "ad, commercial", "There are too many adverts on TV these days. Sometimes a one-hour programme has fifteen minutes of ads.", 0],
  ["influencer", "người có ảnh hưởng trên mạng", "content creator", "Influencers often promote beauty products, and many young people buy them just because their favourite influencer uses them.", 0],
  ["sponsored", "được tài trợ", "paid", "Not everyone realises that a post is sponsored. They think the influencer genuinely loves the product, when actually they're being paid.", 0],
  ["clickbait", "tiêu đề câu view", "", "Clickbait headlines like 'You won't believe what happened next' are designed to make people click. Usually the story is much less exciting than the headline promised.", 0],
  ["misleading", "gây hiểu lầm", "", "Some adverts are deliberately misleading. A drink might be called 'healthy' even though it contains a lot of sugar.", 0],
  ["media literacy", "khả năng hiểu và đánh giá thông tin", "", "I think schools should teach media literacy. If students learn how to check facts and spot fake news, they'll be much harder to fool online.", 1],
]);
V('3:shopping', [
  ["shop online", "mua sắm trực tuyến", "buy online", "More people shop online than ever before, mainly because it's convenient and there are discounts almost every day.", 0],
  ["on sale", "đang giảm giá", "discounted", "Many people wait for big sales days to buy electronics, when things are on sale for up to fifty per cent off.", 0],
  ["a bargain", "món hời", "a good deal", "I got a real bargain at the market last week – a leather bag for half the price it costs in the mall.", 0],
  ["brand", "thương hiệu", "label", "Some teenagers only wear famous brands because they want to fit in with their friends.", 0],
  ["second-hand", "đồ cũ", "used", "Buying second-hand clothes is becoming more popular among young people. It's cheaper, and it's better for the planet.", 0],
  ["impulse buying", "mua sắm bốc đồng", "", "Flash sales and 'only one hour left' messages encourage impulse buying. People panic and buy things they never planned to buy.", 0],
  ["value for money", "đáng đồng tiền", "good value", "Local markets are often better value for money than supermarkets, and the food is fresher too.", 0],
  ["fast fashion", "thời trang nhanh", "", "Fast fashion creates huge amounts of waste. Clothes are so cheap that people wear them a few times and then throw them away.", 0],
  ["a status symbol", "biểu tượng địa vị", "", "For some people, an expensive phone or a designer bag is a status symbol. They buy it to show other people that they're successful.", 0],
  ["retail therapy", "mua sắm để giải tỏa tâm trạng", "", "Some people use retail therapy when they feel down. Buying something new makes them happy for a moment, but the feeling doesn't last, and they may end up with debt.", 1],
  ["consumerism", "chủ nghĩa tiêu dùng", "", "Consumerism is growing fast in big cities. Advertising tells us that we need the newest phone and the latest fashion to be happy, so people keep buying more than they need.", 1],
  ["waste money", "lãng phí tiền", "throw money away", "I try not to waste money on things I don't really need, so I wait a day before I buy anything expensive.", 0],
]);
V('3:cities', [
  ["traffic jam", "tắc đường", "congestion*", "Traffic jams are a daily problem in Ho Chi Minh City. During rush hour, a ten-kilometre trip can take more than an hour.", 0],
  ["the countryside", "nông thôn", "rural areas", "Life in the countryside is quieter and cheaper, but there are fewer jobs and hospitals.", 0],
  ["urban", "(thuộc) đô thị", "city", "Urban areas are growing very fast because millions of people move from villages to cities to find work.", 0],
  ["the cost of living", "chi phí sinh hoạt", "living costs", "The cost of living in Hanoi has risen sharply. Rent, food and transport all cost much more than they did five years ago.", 0],
  ["rent", "tiền thuê nhà", "", "Rent is very high in the city centre, so many young workers share a small flat or live far away from their office.", 0],
  ["affordable housing", "nhà ở giá phù hợp", "cheap housing", "Young people need more affordable housing. At the moment, a normal worker would have to save for twenty years to buy a small apartment.", 0],
  ["commute", "đi làm hằng ngày (quãng đường)", "journey to work", "My commute takes an hour each way, so I listen to podcasts on the bus to make good use of the time.", 0],
  ["green space", "không gian xanh", "parks", "Children need more green space to play. In many neighbourhoods, the only place to run around is the street.", 0],
  ["crowded", "đông đúc", "packed", "Big cities are noisy and crowded, but they're also exciting places to live.", 0],
  ["infrastructure", "cơ sở hạ tầng", "", "The city's infrastructure can't keep up with its growth. Roads, schools and hospitals were built for far fewer people, so everything feels overloaded.", 0],
  ["urbanisation", "đô thị hóa", "", "Rapid urbanisation brings both opportunities and problems. People find better jobs in cities, but housing becomes more expensive and traffic gets worse.", 1],
  ["densely populated", "đông dân", "", "Ho Chi Minh City is very densely populated. In some districts, thousands of people live in a single square kilometre, so there's very little space for parks.", 1],
]);
V('3:sport', [
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I play badminton twice a week to keep fit, and it's a great way to see my friends as well.", 0],
  ["work out", "tập luyện", "exercise, train", "I work out at the gym three times a week, usually early in the morning before class.", 0],
  ["team spirit", "tinh thần đồng đội", "teamwork", "Football teaches children team spirit. They learn that you can't win alone, however talented you are.", 0],
  ["support a team", "cổ vũ một đội", "be a fan of", "I support the national football team. Whenever they play, my whole family watches the match together.", 0],
  ["professional athlete", "vận động viên chuyên nghiệp", "", "Professional athletes train almost every day and have to follow a very strict diet.", 0],
  ["role model", "tấm gương", "", "Famous athletes can be great role models for children because they show that hard work and discipline lead to success.", 0],
  ["competitive", "có tính cạnh tranh, hiếu thắng", "", "My brother is very competitive – he hates losing, even when we're just playing cards at home.", 0],
  ["physically active", "năng động thể chất", "", "Only a few of my friends are physically active. Most of them spend their free time studying or on their phones.", 0],
  ["self-discipline", "tính kỷ luật tự giác", "", "Running alone takes a lot of self-discipline. Nobody is there to push you, so you have to get out of bed even when it's cold and raining.", 0],
  ["sports facilities", "cơ sở vật chất thể thao", "", "I think the government should build more free sports facilities, like outdoor gyms in parks, so that everyone can exercise.", 0],
  ["host an event", "đăng cai sự kiện", "", "Hosting a big event like the SEA Games can boost tourism and national pride, but it costs a huge amount of money.", 0],
  ["a sense of belonging", "cảm giác thuộc về", "", "Supporting a team gives people a sense of belonging. When thousands of fans sing together in a stadium, they feel part of something bigger than themselves.", 1],
]);
})();
