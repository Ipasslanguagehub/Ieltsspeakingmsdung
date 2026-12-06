// Part 2 review sessions: how to tell a 2-minute story for each type of cue card.

const P2_LINKS = [
  ["IELTS (official): How to use the 1-minute preparation time in Part 2", "https://ielts.org/news-and-insights/how-to-use-the-preparation-time-in-ielts-speaking-part-2", "Read"],
  ["British Council Vietnam: How to extend your Part 2 answer", "https://www.britishcouncil.vn/en/adults/tips/extend-ielts-speaking-part-2-answer", "Read"],
  ["takeielts (British Council): Part 2 sample tasks", "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests/speaking/part-2", "Practise"],
];
const P2_S6 = [["I'd like to talk about ...", "I'd like to talk about my aunt, who overcame a poor childhood to become a doctor at the provincial hospital."], ["Past simple for the story", "We first met in 2019, when I joined the school's volunteer club, and we hit it off straight away."]];
const P2_S7 = [["What I remember most is ...", "What I remember most is how kind she was, especially when I was going through a rough patch."], ["Looking back, I realise that ...", "Looking back, I realise that the trip changed me – it made me far more independent and confident."]];

R(2, 'people', {
  intro: "People cards: a person who influenced you, a teacher, a friend, a famous person, an older person. Plan: who → how you know them → what they're like / did → why they matter.",
  ideas: [["Before you speak (1 minute)", "Choose someone you really know – it's easier to give details.", "Write 3–4 key words for each bullet, not sentences."], ["Make it come alive", "One short story or memory about the person.", "Describe personality with examples, not just adjectives."], ["Finish strongly", "The 'explain why' point is the most important – spend 30 seconds on it.", "Link to how they changed you."]],
  facts: [],
  v6: [["kind", "tốt bụng", "She's kind to everyone."], ["hard-working", "chăm chỉ", "My father is very hard-working."], ["patient", "kiên nhẫn", "He was a patient teacher."], ["admire", "ngưỡng mộ", "I really admire her."], ["help me with", "giúp tôi việc", "She helped me with my English."]],
  v7: [["look up to", "kính trọng", "I've always looked up to my grandfather."], ["a great influence on", "ảnh hưởng lớn đến", "She has been a great influence on me."], ["down-to-earth", "giản dị, thực tế", "Despite his fame, he's very down-to-earth."], ["believe in myself", "tin vào bản thân", "He made me believe in myself."], ["a role model", "tấm gương", "She's a true role model."]],
  s6: P2_S6,
  s7: [["The reason why I admire ... is that ...", "The reason why I admire her is that she never gives up, however tough things get."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'places', {
  intro: "Place cards: a place to relax, a city, a park, a place you want to visit, a building. Plan: where → what it looks like → what you do there → why it's special.",
  ideas: [["Paint a picture", "Use the senses: what you see, hear and smell.", "Give size, colours and one special detail."], ["Add an experience", "Tell about one visit: when, with whom, what happened.", "Use past tenses for the story, present for description."], ["Why it matters", "Feelings: calm, excited, nostalgic.", "Compare it with other places."]],
  facts: [["International tourism reached a record 1.52 billion trips in 2025 – a useful fact if your place is a tourist spot.", "UN Tourism (Jan 2026)", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world"]],
  v6: [["beautiful", "đẹp", "The view is beautiful."], ["crowded", "đông đúc", "It gets crowded at weekends."], ["peaceful", "yên bình", "It's a peaceful place."], ["famous for", "nổi tiếng với", "It's famous for its old houses."], ["visit", "tham quan", "I visited it last summer."]],
  v7: [["breathtaking", "đẹp ngoạn mục", "The view from the top was breathtaking."], ["a hidden gem", "viên ngọc ẩn", "This café is a hidden gem."], ["bustling", "nhộn nhịp", "The market is bustling in the morning."], ["off the beaten track", "ít người biết đến", "It's a little off the beaten track."], ["clear my head", "làm đầu óc thoải mái", "I go there to clear my head."]],
  s6: P2_S6,
  s7: [["It's the kind of place where ...", "It's the kind of place where you completely lose track of time and forget about your worries."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["UN Tourism: International arrivals in 2025", "https://www.untourism.int/news/international-tourist-arrivals-up-4-in-2025-reflecting-strong-travel-demand-around-the-world", "Read"]],
});

R(2, 'objects', {
  intro: "Object cards: something important to you, a gift, useful technology, a book, something you bought. Plan: what it is → how you got it → how you use it → why it matters.",
  ideas: [["Describe it clearly", "Size, colour, material, brand.", "How old it is."], ["The story behind it", "Who gave it / where you bought it.", "A special moment connected to it."], ["Why it's important", "Practical reasons: useful, saves time.", "Emotional reasons: memories, a person."]],
  facts: [],
  v6: [["useful", "hữu ích", "My laptop is very useful."], ["gift", "món quà", "It was a birthday gift."], ["expensive", "đắt", "It wasn't expensive."], ["use it every day", "dùng hằng ngày", "I use it every day."], ["important to me", "quan trọng với tôi", "It's very important to me."]],
  v7: [["sentimental value", "giá trị tinh thần", "It has great sentimental value."], ["a real bargain", "món hời", "It was a real bargain."], ["I couldn't live without it", "tôi không thể sống thiếu nó", "I couldn't live without my laptop."], ["brand new", "mới tinh", "It still looks brand new."], ["remind me of", "gợi tôi nhớ đến", "It reminds me of my grandmother."]],
  s6: P2_S6,
  s7: [["It's not ... that matters, but ...", "It's not the price that matters, but the memories attached to it, which is why I'd never part with it."], P2_S7[0]],
  links: P2_LINKS,
});

R(2, 'experiences', {
  intro: "Experience cards: helping someone, a happy childhood event, learning something new, a journey, a busy time, a live sports event. Tell it as a story: set the scene → what happened → how it ended → how you felt.",
  ideas: [["Story shape", "Beginning: when, where, who.", "Middle: the problem or main event. End: result and feelings."], ["Use story language", "Past simple and past continuous: 'I was waiting when…'", "Time linkers: at first, then, suddenly, in the end."], ["Reflect", "What you learned.", "Would you do it again?"]],
  facts: [],
  v6: [["at first", "lúc đầu", "At first, I was nervous."], ["suddenly", "đột nhiên", "Suddenly, it started to rain."], ["in the end", "cuối cùng", "In the end, everything was fine."], ["happy / proud", "vui / tự hào", "I felt really proud."], ["remember", "nhớ", "I still remember that day."]],
  v7: [["It turned out that ...", "hóa ra là ...", "It turned out that she was lost."], ["a sense of achievement", "cảm giác thành tựu", "I felt a real sense of achievement."], ["out of my comfort zone", "ra khỏi vùng an toàn", "It pushed me out of my comfort zone."], ["a memorable experience", "trải nghiệm đáng nhớ", "It was a memorable experience."], ["learn the hard way", "học từ thất bại", "I learned the hard way to plan ahead."]],
  s6: [["I was + -ing when ...", "I was waiting for the bus when I noticed an elderly woman looking completely bewildered."], P2_S6[1]],
  s7: [["Had I known ..., I would have ...", "Had I known it would pour down, I would have brought a raincoat instead of getting soaked to the skin."], P2_S7[1]],
  links: P2_LINKS,
});

R(2, 'activities', {
  intro: "Activity cards: a hobby, a sport, a skill to learn, staying healthy, an outdoor activity. Plan: what → when/how you started → how often/with whom → why you enjoy it.",
  ideas: [["Explain the activity", "Assume the examiner doesn't know it.", "Equipment, place, how it works."], ["Your journey", "How you started.", "How you have improved; a challenge you faced."], ["Benefits", "Health, friends, stress relief.", "Future goals."]],
  facts: [["31% of adults and 80% of adolescents don't meet WHO activity recommendations – a strong point when talking about sport or health.", "WHO, Physical activity fact sheet (2024)", "https://www.who.int/news-room/fact-sheets/detail/physical-activity"]],
  v6: [["take part in", "tham gia", "I take part in a running club."], ["practise", "luyện tập", "I practise three times a week."], ["improve", "cải thiện", "My skills have improved a lot."], ["enjoy", "thích thú", "I really enjoy it."], ["healthy", "khỏe mạnh", "It keeps me healthy."]],
  v7: [["take up", "bắt đầu (sở thích)", "I took up badminton two years ago."], ["get the hang of it", "quen tay, nắm được cách", "It took me months to get the hang of it."], ["release stress", "giải tỏa căng thẳng", "Running helps me release stress."], ["a steep learning curve", "quá trình học khó khăn", "Coding has a steep learning curve."], ["keep me motivated", "giữ động lực cho tôi", "My friends keep me motivated."]],
  s6: [["I've been + -ing for ...", "I've been playing the guitar for three years, and I'm finally confident enough to perform in front of my class."], P2_S6[0]],
  s7: [["The more I ..., the more I ...", "The more I practise, the more I enjoy it, because I can actually see myself making progress."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["WHO: Physical activity – key facts", "https://www.who.int/news-room/fact-sheets/detail/physical-activity", "Read"]],
});

R(2, 'media', {
  intro: "Media cards: a film, a website or app, a song, good news, a programme or video you learned from. Plan: what it is → when/where → what it's about → why you like it / what you learned.",
  ideas: [["Summarise briefly", "Don't retell the whole story – 2–3 sentences are enough.", "Focus on the main idea."], ["Your reaction", "How it made you feel.", "A favourite moment or feature."], ["Why it matters", "What you learned or how it changed your habits.", "Would you recommend it?"]],
  facts: [["Social video is now a major news source: 65% of people in 48 markets used it for news in 2025, up from 52% in 2020.", "Reuters Institute, Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary"]],
  v6: [["film / movie", "phim", "I watched the film at the cinema."], ["character", "nhân vật", "The main character is very brave."], ["funny / sad", "vui / buồn", "The ending was sad."], ["app", "ứng dụng", "I use the app every day."], ["recommend", "giới thiệu", "I'd recommend it to everyone."]],
  v7: [["It's set in ...", "lấy bối cảnh ở ...", "It's set in Hanoi in the 1990s."], ["the plot", "cốt truyện", "The plot is simple but moving."], ["moving / touching", "cảm động", "The ending was really moving."], ["user-friendly", "dễ sử dụng", "The app is very user-friendly."], ["it struck a chord with me", "nó chạm đến tôi", "The song struck a chord with me."]],
  s6: P2_S6,
  s7: [["What I liked most about it was ...", "What I liked most about it was the soundtrack, which perfectly captured the mood of every scene."], P2_S7[1]],
  links: [P2_LINKS[0], P2_LINKS[1], ["Reuters Institute: Digital News Report 2025", "https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary", "Read"]],
});
