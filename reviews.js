// Review sessions for every topic (Part 1, 2, 3). Generated from reviews/*.js
window.REVIEWS = {};
(function(){
function R(part, id, data){ window.REVIEWS[part + ":" + id] = data; }
function V(key, list){ const r = window.REVIEWS[key]; if(r) r.vocab = list; }
// Part 1 review sessions. Part 1 is about you, so "ideas" are angles to talk about rather than debates.

const P1_LINKS = [
  ["takeielts (British Council): Speaking Part 1 – topics and model answers", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_familiarisation_and_lexical_resource.pdf", "Worksheet"],
  ["British Council LearnEnglish: B1 speaking practice", "https://learnenglish.britishcouncil.org/free-resources/speaking/b1", "Practise"],
];
const P1_S6 = [["I usually / I often + verb ...", "I usually study in the library after class."], ["... because ...", "I like it because it's quiet."]];

R(1, 'work-study', {
  intro: "Say what you do, what you like or find hard about it, and your plans. Give a reason or a small example in every answer.",
  ideas: [["What you do", "Your major or job, which year, where.", "Why you chose it: interest, family, job prospects."], ["Likes and difficulties", "Something you enjoy: projects, classmates, teachers.", "Something hard: workload, deadlines, English reading."], ["Future plans", "Your dream job or further study.", "Be honest if you are not sure yet – that's fine!"]],
  facts: [],
  v6: [["major in", "học chuyên ngành", "I'm majoring in business."], ["assignment", "bài tập lớn", "I have three assignments this week."], ["deadline", "hạn chót", "It's hard to meet every deadline."], ["part-time job", "việc làm thêm", "I have a part-time job at a café."], ["future career", "sự nghiệp tương lai", "I'm thinking about my future career."]],
  v7: [["a heavy workload", "khối lượng công việc nặng", "I have a heavy workload before exams."], ["hands-on experience", "kinh nghiệm thực tế", "Internships give students hands-on experience."], ["career prospects", "triển vọng nghề nghiệp", "IT has good career prospects."], ["keep me on my toes", "khiến tôi luôn bận rộn, tỉnh táo", "Group projects keep me on my toes."], ["pursue a master's degree", "học tiếp thạc sĩ", "I hope to pursue a master's degree abroad."]],
  s6: P1_S6,
  s7: [["What I enjoy most is ...", "What I enjoy most is working on real projects."], ["I'm hoping to ... once ...", "I'm hoping to work abroad once I graduate."]],
  links: [P1_LINKS[0], ["World Economic Forum: Skills employers want (Future of Jobs 2025)", "https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-whats-shaping-the-future-of-the-global-workforce", "Read"]],
});

R(1, 'hometown', {
  intro: "Describe where your hometown is, what it's known for, how it has changed, and whether you'd live there in future.",
  ideas: [["Location and features", "Where it is, how big, famous food or places.", "One thing you love about it."], ["Changes", "New roads, buildings, shops, tourism.", "Is the change good or bad? Give both sides."], ["Good place for young people?", "Safe, cheap, close to family.", "But fewer jobs and less entertainment than big cities."]],
  facts: [["Cities are home to 45% of the world's people in 2025, up from 20% in 1950 – many young people leave smaller towns for cities.", "United Nations, World Urbanization Prospects 2025", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/"]],
  v6: [["I come from ...", "tôi đến từ ...", "I come from a small town near Hue."], ["famous for", "nổi tiếng với", "It's famous for its beaches."], ["peaceful", "yên bình", "Life there is very peaceful."], ["changed a lot", "thay đổi nhiều", "My hometown has changed a lot."], ["tourist", "khách du lịch", "Lots of tourists visit in summer."]],
  v7: [["the pace of life", "nhịp sống", "The pace of life is slower than in Hanoi."], ["a laid-back atmosphere", "không khí thư thái", "I love its laid-back atmosphere."], ["undergo rapid development", "phát triển nhanh chóng", "My town has undergone rapid development."], ["job opportunities are limited", "cơ hội việc làm hạn chế", "Job opportunities are limited there."], ["settle down", "ổn định cuộc sống", "I might settle down there later."]],
  s6: P1_S6,
  s7: [["It used to be ..., but now ...", "It used to be a quiet fishing village, but now it's a busy tourist spot."], ["If I had the choice, I'd ...", "If I had the choice, I'd move back when I'm older."]],
  links: [["UN: Cities are home to 45% of the global population", "https://www.un.org/sustainabledevelopment/blog/2025/11/press-release-wup2025/", "Read"], P1_LINKS[0]],
});

R(1, 'home', {
  intro: "Talk about your type of home, your favourite room, who you live with and what you would change.",
  ideas: [["Type of home", "House or apartment, how many floors/rooms.", "Location: near school, busy street, quiet alley."], ["Favourite room", "What you do there and why you like it.", "Describe one detail: a window, a desk, plants."], ["Changes", "What you'd add or change.", "Explain why: more space, more light, a garden."]],
  facts: [],
  v6: [["apartment / flat", "căn hộ", "I live in a small apartment."], ["bedroom", "phòng ngủ", "My bedroom is my favourite room."], ["comfortable", "thoải mái", "It's small but comfortable."], ["noisy", "ồn ào", "Our street is quite noisy."], ["balcony", "ban công", "We grow plants on the balcony."]],
  v7: [["cosy", "ấm cúng", "My room is small but cosy."], ["natural light", "ánh sáng tự nhiên", "My room gets a lot of natural light."], ["spacious", "rộng rãi", "I'd love a more spacious kitchen."], ["a tube house", "nhà ống", "We live in a typical tube house."], ["peace and quiet", "sự yên tĩnh", "My bedroom is where I get some peace and quiet."]],
  s6: P1_S6,
  s7: [["The thing I like most about ... is ...", "The thing I like most about my room is the big window."], ["I wish + past simple", "I wish we had a garden."]],
  links: P1_LINKS,
});

R(1, 'daily-routine', {
  intro: "Describe a normal day, the busiest time, weekends vs. weekdays, and what you'd change. Use time words to sound organised.",
  ideas: [["A typical day", "Morning → afternoon → evening.", "Use time linkers: first, after that, by the evening."], ["Morning or night person?", "When you feel most focused.", "An example: studying early, or late at night."], ["Changes you want", "More sleep, more exercise, less phone time.", "Why it would help."]],
  facts: [["31% of adults and 80% of adolescents don't get enough physical activity – a good reason to add exercise to your routine.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  v6: [["get up", "thức dậy", "I usually get up at six."], ["have breakfast", "ăn sáng", "I have breakfast with my family."], ["go to bed", "đi ngủ", "I go to bed around eleven."], ["busy", "bận rộn", "Mornings are the busiest time."], ["free time", "thời gian rảnh", "I don't have much free time on weekdays."]],
  v7: [["a morning person", "người hoạt động tốt buổi sáng", "I'm definitely a morning person."], ["hectic", "hối hả", "My mornings are pretty hectic."], ["sleep in", "ngủ nướng", "I sleep in on Sundays."], ["fit in", "sắp xếp thêm", "I try to fit in some exercise."], ["unwind", "thư giãn", "I unwind by listening to music."]],
  s6: P1_S6,
  s7: [["By the time ..., I've already ...", "By the time I get to class, I've already had two coffees."], ["I tend to ...", "I tend to study better at night."]],
  links: [["BBC 6 Minute English: Why you need a good night's sleep", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2024/ep-241031", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'food', {
  intro: "Talk about food you like, cooking, eating out and popular dishes. Describe taste and texture to show range.",
  ideas: [["Favourite food", "Name the dish and describe it.", "Why you like it: taste, memories, health."], ["Home or eating out", "Home: healthier, cheaper.", "Out: social, try new things."], ["Changes in taste", "Food you hated as a child but like now.", "What changed?"]],
  facts: [["WHO says a healthy diet is based on a variety of minimally processed foods, with less salt, sugar and unhealthy fats.", "WHO, Healthy diet fact sheet", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"]],
  v6: [["delicious", "ngon", "Pho is delicious."], ["spicy", "cay", "I love spicy food."], ["healthy", "lành mạnh", "Home-cooked food is healthier."], ["eat out", "ăn ngoài", "We eat out at weekends."], ["cook", "nấu ăn", "I can cook simple dishes."]],
  v7: [["mouth-watering", "thơm ngon chảy nước miếng", "The smell is mouth-watering."], ["street food", "đồ ăn đường phố", "Hanoi is famous for its street food."], ["home-cooked meals", "bữa cơm nhà nấu", "Nothing beats home-cooked meals."], ["a signature dish", "món tủ", "My mum's signature dish is caramelised pork."], ["have a sweet tooth", "hảo ngọt", "I have a sweet tooth."]],
  s6: P1_S6,
  s7: [["I'm a big fan of ...", "I'm a big fan of Korean barbecue."], ["... used to ..., but these days ...", "I used to hate bitter melon, but these days I quite like it."]],
  links: [["WHO: Healthy diet – key facts", "https://www.who.int/news-room/fact-sheets/detail/healthy-diet", "Read"], P1_LINKS[0]],
});

R(1, 'music', {
  intro: "Talk about the music you like, when you listen, instruments and how your taste has changed.",
  ideas: [["Your taste", "Genre, singer or band.", "Why: lyrics, melody, mood."], ["When you listen", "Studying, commuting, relaxing.", "How it makes you feel."], ["Changes", "Music as a child vs. now.", "Live music vs. streaming."]],
  facts: [],
  v6: [["song", "bài hát", "This is my favourite song."], ["singer", "ca sĩ", "She's my favourite singer."], ["listen to", "nghe", "I listen to music every day."], ["relax", "thư giãn", "Music helps me relax."], ["concert", "buổi hòa nhạc", "I went to a concert last year."]],
  v7: [["catchy", "bắt tai", "The chorus is really catchy."], ["meaningful lyrics", "lời bài hát ý nghĩa", "I prefer songs with meaningful lyrics."], ["my taste in music", "gu âm nhạc của tôi", "My taste in music has changed a lot."], ["a bit rusty", "hơi lụt nghề", "I played the guitar, but I'm a bit rusty now."], ["put me in a good mood", "khiến tôi vui", "Upbeat songs put me in a good mood."]],
  s6: P1_S6,
  s7: [["Whenever I ..., I ...", "Whenever I feel stressed, I listen to lo-fi music."], ["It depends on my mood: if ..., ...", "It depends on my mood: if I'm tired, I choose slow songs."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'reading', {
  intro: "Talk about what you read, paper vs. screens, reading as a child and whether people read less today.",
  ideas: [["What you read", "Novels, comics, self-help, news.", "When and where you read."], ["Paper or e-books", "Paper: easier on the eyes, feels real.", "E-books: light, cheap, convenient."], ["Then and now", "Reading as a child.", "People read more short posts, fewer books."]],
  facts: [],
  v6: [["novel", "tiểu thuyết", "I'm reading a novel at the moment."], ["comics", "truyện tranh", "I loved comics as a child."], ["e-book", "sách điện tử", "E-books are cheaper."], ["library", "thư viện", "I borrow books from the library."], ["interesting", "thú vị", "The story is very interesting."]],
  v7: [["a page-turner", "cuốn sách cuốn hút", "It was a real page-turner."], ["a bookworm", "mọt sách", "I was a bookworm at school."], ["broaden my knowledge", "mở rộng kiến thức", "Reading broadens my knowledge."], ["easier on the eyes", "đỡ mỏi mắt hơn", "Paper is easier on the eyes."], ["attention span", "khả năng tập trung", "Social media shortens our attention span."]],
  s6: P1_S6,
  s7: [["Not as much as I'd like to.", "Do you read a lot? – Not as much as I'd like to."], ["Although ..., I still ...", "Although e-books are convenient, I still prefer paper."]],
  links: [["BBC 6 Minute English: all 2025 episodes", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025", "Listen"], P1_LINKS[1]],
});

R(1, 'weather', {
  intro: "Describe the climate in your hometown, your favourite weather, and how weather affects your mood and plans.",
  ideas: [["Your climate", "Seasons: dry and rainy, or four seasons.", "Extreme weather: storms, floods, heatwaves."], ["Favourite weather", "Describe it and say why.", "What you like to do in it."], ["Weather and mood", "Sunny days → energetic.", "Grey, rainy days → staying in, feeling a bit down."]],
  facts: [],
  v6: [["hot and humid", "nóng ẩm", "Summer is hot and humid."], ["rainy season", "mùa mưa", "The rainy season starts in May."], ["sunny", "nắng", "I love sunny mornings."], ["storm", "bão", "Storms are common in autumn."], ["cool", "mát mẻ", "Da Lat is cool all year round."]],
  v7: [["tropical climate", "khí hậu nhiệt đới", "Vietnam has a tropical climate."], ["a heatwave", "đợt nắng nóng", "There was a heatwave last summer."], ["pouring with rain", "mưa như trút", "It was pouring with rain all day."], ["feel a bit down", "hơi buồn", "Grey weather makes me feel a bit down."], ["cope with", "chịu đựng, đối phó", "I can't cope with very cold winters."]],
  s6: P1_S6,
  s7: [["There's nothing better than ...", "There's nothing better than a cool, sunny morning."], ["If it's ..., I tend to ...", "If it's raining, I tend to stay in and watch films."]],
  links: P1_LINKS,
});

R(1, 'free-time', {
  intro: "Talk about hobbies, how much free time you have, alone vs. with others, and something new you'd like to try.",
  ideas: [["What you do", "One or two hobbies with details.", "How often and with whom."], ["Then and now", "More free time as a child.", "Less now because of study/work."], ["New hobby", "Something you want to try.", "Why it attracts you."]],
  facts: [["Most adolescents worldwide (80%) don't get enough physical activity – an active hobby is a great idea.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  v6: [["hobby", "sở thích", "My hobby is photography."], ["hang out", "đi chơi", "I hang out with friends at weekends."], ["play badminton", "chơi cầu lông", "I play badminton twice a week."], ["relaxing", "thư giãn", "Reading is relaxing."], ["try something new", "thử điều mới", "I'd like to try something new."]],
  v7: [["recharge my batteries", "nạp lại năng lượng", "I need time alone to recharge my batteries."], ["take up", "bắt đầu (sở thích)", "I'd like to take up rock climbing."], ["a bit of both", "một chút cả hai", "I need a bit of both: friends and time alone."], ["precious", "quý giá", "Free time is precious now."], ["give it a go", "thử xem", "I might give it a go next month."]],
  s6: P1_S6,
  s7: [["I've been + -ing ... for/since ...", "I've been learning the guitar since last year."], ["I'd love to ... if I had more time.", "I'd love to travel more if I had more time."]],
  links: [["British Council LearnEnglish Teens: speaking practice", "https://learnenglishteens.britishcouncil.org/skills/speaking", "Practise"], P1_LINKS[0]],
});

R(1, 'friends', {
  intro: "Talk about your friends, how often you meet, what you do together, and making new friends.",
  ideas: [["Your friends", "Close friends vs. many friends.", "How you met."], ["What you do together", "Cafés, sport, games, trips.", "One recent example."], ["Making friends", "Easy or hard where you live?", "Clubs, classes, online."]],
  facts: [],
  v6: [["best friend", "bạn thân nhất", "My best friend lives next door."], ["meet up", "gặp mặt", "We meet up every weekend."], ["chat", "trò chuyện", "We chat for hours."], ["make friends", "kết bạn", "It's easy to make friends at university."], ["trust", "tin tưởng", "I can trust her completely."]],
  v7: [["a close-knit group", "nhóm bạn thân thiết", "We're a close-knit group."], ["have a lot in common", "có nhiều điểm chung", "We have a lot in common."], ["lose touch with", "mất liên lạc với", "I lost touch with some school friends."], ["a shoulder to cry on", "chỗ dựa tinh thần", "She's always a shoulder to cry on."], ["quality over quantity", "chất lượng hơn số lượng", "For friends, it's quality over quantity."]],
  s6: P1_S6,
  s7: [["I've known ... since ...", "I've known him since primary school."], ["The best thing about ... is that ...", "The best thing about my friends is that they're honest."]],
  links: [["BBC Real Easy English: Friends", "https://www.bbc.co.uk/learningenglish/english/features/real-easy-english/240517", "Listen + transcript"], P1_LINKS[1]],
});

R(1, 'phones', {
  intro: "Talk about how you use your phone, your first phone, and whether people use phones too much. Be honest about your own habits.",
  ideas: [["How you use it", "Messages, study, videos, maps.", "Your screen time."], ["Could you live without it?", "Yes, it might be a nice break.", "No, you'd miss messages and study tools."], ["Too much phone use?", "People ignore each other at meals.", "Phones also keep families connected."]],
  facts: [["About three-quarters of the world – roughly 6 billion people – use the internet in 2025.", "ITU, Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx"]],
  v6: [["smartphone", "điện thoại thông minh", "I got my first smartphone at 14."], ["check messages", "kiểm tra tin nhắn", "I check messages all the time."], ["useful", "hữu ích", "My phone is useful for studying."], ["app", "ứng dụng", "I use a dictionary app."], ["battery", "pin", "My battery dies quickly."]],
  v7: [["screen time", "thời gian dùng màn hình", "My screen time is about five hours a day."], ["glued to my phone", "dán mắt vào điện thoại", "I'm glued to my phone in the evenings."], ["keep in touch", "giữ liên lạc", "I use it to keep in touch with family."], ["feel anxious", "cảm thấy lo lắng", "I'd feel anxious without it."], ["a digital detox", "cai nghiện thiết bị số", "I'd like to try a digital detox."]],
  s6: P1_S6,
  s7: [["I'd find it hard to ... without ...", "I'd find it hard to study without my phone."], ["To be honest, ...", "To be honest, I use it far too much."]],
  links: [["ITU: Facts and Figures 2025", "https://www.itu.int/en/mediacentre/Pages/PR-2025-11-17-facts-and-figures.aspx", "Read"], P1_LINKS[1]],
});

R(1, 'shopping-p1', {
  intro: "Talk about whether you like shopping, online vs. in shops, who you go with and the last thing you bought.",
  ideas: [["Do you like it?", "Clothes and books: yes.", "Groceries: boring."], ["Online or in shops?", "Online: cheaper, convenient.", "Shops: try things on, see quality."], ["Last purchase", "What, where, how much.", "Are you happy with it?"]],
  facts: [],
  v6: [["go shopping", "đi mua sắm", "I go shopping once a month."], ["online", "trực tuyến", "I usually buy books online."], ["cheap / expensive", "rẻ / đắt", "It was cheap but good quality."], ["try on", "mặc thử", "I like to try on clothes first."], ["discount", "giảm giá", "I got a 30% discount."]],
  v7: [["a real bargain", "món hời thật sự", "These shoes were a real bargain."], ["on impulse", "một cách bốc đồng", "I sometimes buy things on impulse."], ["bargain", "mặc cả", "My mum is good at bargaining."], ["window-shopping", "đi ngắm hàng", "I enjoy window-shopping."], ["value for money", "đáng đồng tiền", "Local markets are good value for money."]],
  s6: P1_S6,
  s7: [["The last thing I bought was ...", "The last thing I bought was a pair of running shoes."], ["I'm guilty of + -ing", "I'm guilty of buying things I don't need."]],
  links: [["takeielts: Part 1 question practice (shopping, sport, holidays…)", "https://takeielts.britishcouncil.org/sites/default/files/speaking_part_1_question_making.pdf", "Worksheet"], P1_LINKS[1]],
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
  intro: "Experience cards: helping someone, a happy childhood event, learning something new, a journey, a busy time. Tell it as a story: set the scene → what happened → how it ended → how you felt.",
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
  intro: "Sport questions are about why people watch and play sport, professional athletes, big events and how to get people moving.",
  ideas: [
    ["Are athletes paid too much?", "Top players earn far more than nurses or teachers, which seems unfair.", "Their careers are short, the risks are high, and they bring in huge money from tickets and advertising."],
    ["Should governments host big sports events?", "Events attract tourists, create jobs and make people proud.", "They are very expensive, and new stadiums are sometimes left empty afterwards."],
    ["Team sports or individual sports?", "Team sports teach cooperation and communication.", "Individual sports build self-discipline and let people train on their own schedule."],
    ["How can people be encouraged to exercise?", "Free public facilities, cycle paths and workplace programmes help.", "People also need time and motivation; making exercise social and fun matters as much as facilities."],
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
V('1:work-study', [
  ["major in", "học chuyên ngành", "study, specialise in", "I'm in my second year at university, and I'm majoring in business administration. I chose it because it's useful in almost any industry.", 0],
  ["assignment", "bài tập lớn", "coursework, project", "This week is pretty stressful because I have two assignments due on Friday, and one of them is a group project.", 0],
  ["deadline", "hạn chót", "due date", "The hardest part of my course is the deadlines. Near the end of the semester, everything is due at the same time, so I often stay up late to finish my work.", 0],
  ["part-time job", "việc làm thêm", "side job", "Apart from studying, I have a part-time job at a coffee shop near my campus. It doesn't pay much, but it covers my daily expenses.", 0],
  ["workload", "khối lượng công việc", "", "Honestly, the workload can be quite heavy. We have lectures in the morning and group projects in the afternoon, so I rarely have a free evening during exam season.", 0],
  ["hands-on experience", "kinh nghiệm thực tế", "practical experience", "What I like most about my course is the internships. Last summer I worked at a local company for two months, and that hands-on experience taught me more than any textbook.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "One reason I chose IT is that the career prospects are excellent. Almost every company needs people with digital skills, so I'm fairly confident I'll find a job after graduation.", 0],
  ["graduate", "tốt nghiệp", "finish university", "I'm hoping to work abroad for a few years after I graduate, and then come back to Vietnam to start my own business.", 0],
]);
V('1:hometown', [
  ["I'm from ...", "tôi đến từ ...", "I come from ...", "I'm from Hoi An, a small city in central Vietnam, about thirty kilometres south of Da Nang.", 0],
  ["be famous for", "nổi tiếng với", "be known for", "My hometown is famous for its old town, where you can see yellow houses and colourful lanterns everywhere at night.", 0],
  ["peaceful", "yên bình", "quiet, calm", "Compared with Hanoi, life there is a lot more peaceful. There's hardly any traffic, and you can hear the birds in the morning.", 0],
  ["the pace of life", "nhịp sống", "", "What I love most about my hometown is the pace of life. People don't rush anywhere, so you have time to sit in a café and chat with your neighbours.", 0],
  ["laid-back", "thư thái, thoải mái", "relaxed, easy-going", "People in my hometown are friendly and laid-back. Nobody is in a hurry, and shop owners are always happy to have a chat with you.", 0],
  ["change a lot", "thay đổi nhiều", "change dramatically*", "My hometown has changed a lot over the last ten years. There used to be rice fields around the town, but now there are hotels and new roads everywhere.", 0],
  ["job opportunities", "cơ hội việc làm", "job openings", "The only downside is that there aren't many job opportunities for young people there, so most of my friends have moved to bigger cities.", 0],
  ["settle down", "ổn định cuộc sống", "", "At the moment I want to live in a big city, but I might go back and settle down there when I'm older and have a family.", 0],
]);
V('1:home', [
  ["apartment / flat", "căn hộ", "", "I live with my parents in a small apartment on the fifth floor. It only has two bedrooms, but it's in a great location.", 0],
  ["cosy", "ấm cúng", "snug*", "My bedroom is quite small, but it's really cosy. I've got fairy lights on the wall and a soft rug, so it's the perfect place to relax.", 0],
  ["spacious", "rộng rãi", "roomy", "If I could change one thing, I'd like a more spacious kitchen. At the moment there's hardly enough room for two people to cook at the same time.", 1],
  ["natural light", "ánh sáng tự nhiên", "daylight", "My favourite thing about my room is the big window. It gets a lot of natural light in the morning, which really helps me wake up.", 0],
  ["noisy", "ồn ào", "loud", "Our street can be quite noisy at night because there's a karaoke bar nearby, so I sometimes wear earplugs to sleep.", 0],
  ["move house", "chuyển nhà", "move", "We moved house when I was ten. The new place was much bigger, but I missed my old neighbours for a long time.", 0],
  ["peace and quiet", "sự yên tĩnh", "", "I share the house with five people, so my bedroom is the only place where I can get some peace and quiet.", 0],
  ["neighbourhood", "khu phố", "area", "It's a safe neighbourhood with lots of small shops and street food stalls, so I can get everything I need within a few minutes' walk.", 0],
]);
V('1:daily-routine', [
  ["routine", "thói quen hằng ngày", "schedule", "My routine is pretty much the same every weekday: I go to class in the morning, study in the library in the afternoon and work out in the evening.", 0],
  ["get up", "thức dậy", "wake up", "I usually get up at around six thirty, have a quick breakfast and leave home before the traffic gets too bad.", 0],
  ["a morning person", "người hoạt động tốt buổi sáng", "an early bird", "I'm definitely a morning person. My mind is much clearer before lunch, so I try to do my most difficult tasks first thing in the morning.", 0],
  ["a night owl", "cú đêm", "", "My brother is the opposite – he's a real night owl. He often studies until two in the morning and then can't get up for class.", 0],
  ["hectic", "bận rộn, hối hả", "busy, chaotic", "Mornings are always hectic in my house. Everyone is trying to get ready at the same time, and there's only one bathroom for five people.", 1],
  ["sleep in", "ngủ nướng", "lie in", "On weekdays I'm up early, so on Sundays I like to sleep in until about nine. It's the only day I don't set an alarm.", 0],
  ["fit in", "sắp xếp thời gian cho", "make time for", "My schedule is quite busy, but I always try to fit in some exercise after class, even if it's just a twenty-minute walk.", 0],
  ["unwind", "thư giãn", "relax, wind down", "Before bed, I usually unwind by listening to some quiet music or reading a few pages of a novel. It helps me fall asleep faster.", 0],
]);
V('1:food', [
  ["delicious", "ngon", "tasty", "Street food in Hanoi is cheap and absolutely delicious. My favourite is bun cha – grilled pork with noodles and fresh herbs.", 0],
  ["spicy", "cay", "hot", "I love spicy food, especially Korean and Thai dishes. My friends say I put chilli on everything!", 0],
  ["eat out", "ăn ngoài", "go out to eat", "During the week I usually eat at home, but at the weekend my friends and I like to eat out and try new restaurants.", 0],
  ["home-cooked meal", "bữa cơm nhà nấu", "home cooking", "When I'm away from home, what I miss most is my mum's cooking. Nothing beats a home-cooked meal with the whole family around the table.", 0],
  ["street food", "đồ ăn đường phố", "", "Vietnam is famous for its street food. You can sit on a tiny plastic stool and eat a bowl of pho for less than two dollars.", 0],
  ["have a sweet tooth", "thích đồ ngọt", "", "I have a real sweet tooth, so I can never say no to cake or bubble tea, even though I know it's not very healthy.", 0],
  ["healthy", "lành mạnh", "nutritious*", "I try to eat healthy food during the week, like vegetables, fish and brown rice, and then I treat myself at the weekend.", 0],
  ["a signature dish", "món tủ", "speciality", "My mum is a great cook, and her signature dish is caramelised pork with eggs. She always makes it for Tet, and everyone asks for the recipe.", 0],
]);
V('1:music', [
  ["genre", "thể loại", "type of music", "Pop is my favourite genre, but recently I've started listening to indie and acoustic music as well.", 0],
  ["catchy", "bắt tai", "", "Some K-pop songs are so catchy that I end up singing them all day, even when I don't really like them!", 0],
  ["lyrics", "lời bài hát", "words", "I prefer songs with meaningful lyrics. When the words tell a real story, I feel more connected to the music.", 0],
  ["play an instrument", "chơi nhạc cụ", "", "I can't play an instrument, but I'd love to learn the piano one day. I think it would be a great way to relax after work.", 0],
  ["live concert", "buổi hòa nhạc trực tiếp", "gig", "I went to my first live concert last year, and the atmosphere was amazing. Thousands of people were singing together.", 0],
  ["put me in a good mood", "khiến tôi vui", "cheer me up", "Upbeat songs always put me in a good mood, so I listen to them on the way to school when I feel tired.", 0],
  ["taste in music", "gu âm nhạc", "", "My taste in music has changed a lot. As a child I only listened to children's songs, but now I enjoy music from all over the world.", 0],
  ["a bit rusty", "hơi lụt nghề", "out of practice", "I played the guitar for a year at secondary school, but I'm a bit rusty now because I haven't practised for ages.", 0],
]);
V('1:reading', [
  ["novel", "tiểu thuyết", "", "I'm reading a crime novel at the moment. It's so exciting that I read a chapter every night before bed.", 0],
  ["e-book", "sách điện tử", "", "I prefer paper books, but e-books are really handy when I'm travelling because I can carry hundreds of them on my phone.", 0],
  ["a bookworm", "mọt sách", "", "I was a real bookworm as a child. I borrowed books from the school library every week and read them under my blanket at night.", 0],
  ["a page-turner", "cuốn sách hấp dẫn khó rời mắt", "a gripping book*", "The last book I read was a real page-turner. I started it on Saturday morning and couldn't put it down until I'd finished it that night.", 0],
  ["fiction / non-fiction", "sách hư cấu / phi hư cấu", "", "These days I read more non-fiction, especially books about history and psychology, because I like learning something real.", 0],
  ["attention span", "khả năng tập trung", "", "I think people read fewer books now because social media has shortened our attention span. Many of us can't focus on one thing for more than a few minutes.", 0],
  ["borrow", "mượn", "", "I don't buy many books. Instead, I borrow them from the university library, which saves me a lot of money.", 0],
  ["broaden my knowledge", "mở rộng kiến thức", "expand my knowledge", "I read mainly to broaden my knowledge. Even a short book about another culture can teach me things I'd never learn at school.", 0],
]);
V('1:weather', [
  ["climate", "khí hậu", "", "Vietnam has a tropical climate, so it's warm for most of the year, although the north has a cool winter.", 0],
  ["humid", "ẩm ướt", "muggy*", "Summers in Hanoi are hot and humid. After a few minutes outside, your clothes are already wet.", 0],
  ["the rainy season", "mùa mưa", "the wet season", "In Ho Chi Minh City, the rainy season starts in May. It usually rains heavily for an hour in the afternoon, and then the sun comes out again.", 0],
  ["pouring with rain", "mưa như trút", "pouring down", "It was pouring with rain all afternoon yesterday, so the streets flooded and I had to wait two hours to get home.", 0],
  ["a heatwave", "đợt nắng nóng", "", "There was a terrible heatwave last June. The temperature reached forty degrees, and many people stayed indoors all day.", 0],
  ["chilly", "se lạnh", "cold", "I love Da Lat because it's chilly in the evening, so you can wear a jacket and drink hot soy milk at the night market.", 0],
  ["mild", "ôn hòa", "", "My favourite weather is mild and sunny, like in early spring. It's not too hot or too cold, so it's perfect for going out.", 0],
  ["feel a bit down", "hơi buồn", "feel low", "The weather definitely affects my mood. When it's grey and rainy for days, I feel a bit down and don't want to do anything.", 0],
]);
V('1:free-time', [
  ["hobby", "sở thích", "pastime*", "My main hobby is photography. I usually walk around the old quarter at weekends and take photos of street life.", 0],
  ["hang out", "đi chơi", "spend time (with)", "At the weekend I usually hang out with my friends. We go to a café, chat for hours and sometimes watch a film.", 0],
  ["take up", "bắt đầu (một sở thích)", "start", "I've always wanted to take up rock climbing. There's a new climbing gym near my house, so I might try it next month.", 0],
  ["give it a go", "thử xem", "give it a try", "I've never done yoga before, but my sister loves it, so I'd like to give it a go one day.", 0],
  ["recharge my batteries", "nạp lại năng lượng", "", "I enjoy being with friends, but after a busy week I also need some time alone to recharge my batteries.", 0],
  ["downtime", "thời gian nghỉ ngơi", "free time", "I don't get much downtime during exam season, so when exams are over I just want to sleep and watch films.", 0],
  ["keep me busy", "khiến tôi bận rộn", "", "Studying and my part-time job keep me busy most of the week, so I have much less free time than when I was a child.", 0],
  ["be into", "thích, mê", "be keen on", "I'm really into video games at the moment, especially games where you can play with friends online.", 0],
]);
V('1:friends', [
  ["close friend", "bạn thân", "best friend", "I have quite a lot of friends, but only three close friends. We've known each other since high school.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with most of my classmates, but I'm closest to the people in my study group.", 0],
  ["have a lot in common", "có nhiều điểm chung", "", "My best friend and I have a lot in common. We like the same music and food, and we even want the same kind of job.", 0],
  ["keep in touch", "giữ liên lạc", "stay in touch", "Some of my friends study in other cities now, but we keep in touch through Messenger and video calls.", 0],
  ["lose touch with", "mất liên lạc với", "drift apart*", "Sadly, I've lost touch with some of my old classmates. We went to different universities, and we just got busy with our own lives.", 0],
  ["meet up", "gặp gỡ", "get together", "We usually meet up for coffee every Saturday, and once a month we go somewhere special, like a new restaurant.", 0],
  ["make friends", "kết bạn", "", "I think it's quite easy to make friends at university, especially if you join a club where people share your interests.", 0],
  ["someone I can rely on", "người tôi có thể tin cậy", "someone I can count on", "For me, a good friend is someone I can rely on. When I was ill last year, my best friend brought me food every day.", 0],
]);
V('1:phones', [
  ["screen time", "thời gian dùng màn hình", "", "To be honest, my screen time is about six hours a day, which is a bit worrying. Most of it is social media and videos.", 0],
  ["glued to my phone", "dán mắt vào điện thoại", "", "I'm glued to my phone in the evenings, scrolling through videos, and before I know it, it's midnight.", 0],
  ["notifications", "thông báo", "alerts", "When I'm studying, I turn off all notifications. Otherwise I check my phone every five minutes and can't focus.", 0],
  ["keep in touch", "giữ liên lạc", "stay in touch", "I mostly use my phone to keep in touch with my family. My parents live in the countryside, so we video-call every Sunday.", 0],
  ["handy", "tiện lợi", "useful, convenient", "My phone is really handy for studying. I use a dictionary app every day and record my lectures so I can listen again later.", 0],
  ["addicted to", "nghiện", "hooked on", "I think many teenagers are addicted to their phones. They feel anxious if they leave it at home, even for an hour.", 0],
  ["a digital detox", "cai nghiện thiết bị số", "", "Last summer I tried a digital detox for a whole weekend. At first it was hard, but by Sunday I felt much calmer and I even read a whole book.", 1],
  ["run out of battery", "hết pin", "die", "My phone is quite old, so it always runs out of battery by the evening. I have to carry a power bank everywhere.", 0],
]);
V('1:shopping-p1', [
  ["go shopping", "đi mua sắm", "", "I don't go shopping very often – maybe once a month – because I find crowded malls quite tiring.", 0],
  ["shop online", "mua sắm trực tuyến", "buy online", "These days I usually shop online because it's quicker and often cheaper, and the delivery only takes a day or two.", 0],
  ["try on", "mặc thử", "", "For clothes and shoes, I prefer going to a shop because I like to try things on before I buy them.", 0],
  ["a bargain", "món hời", "a good deal", "The last thing I bought was a pair of running shoes. They were half price, so they were a real bargain.", 0],
  ["on sale", "đang giảm giá", "discounted, reduced", "I'm a student, so I only buy clothes when they're on sale, usually at the end of the season.", 0],
  ["on impulse", "một cách bốc đồng", "", "I'm guilty of buying things on impulse, especially during big online sales. Then I realise I don't really need them.", 0],
  ["window-shopping", "đi ngắm hàng", "browsing", "My friends and I sometimes go window-shopping at the mall. We don't buy much, but it's fun to look around.", 0],
  ["value for money", "đáng đồng tiền", "good value", "Local markets are great value for money. You can get fresh fruit and vegetables for half the supermarket price.", 0],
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
