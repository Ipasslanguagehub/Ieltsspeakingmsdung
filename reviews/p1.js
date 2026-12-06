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
