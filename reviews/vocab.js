// Topic vocabulary for each review. V(key, [[word, Vietnamese, synonyms ('' if none), example, lowerFrequency 0/1]])
// '*' (lowerFrequency = 1) marks words that are less common in everyday speech but natural and useful in IELTS.
// Examples are written like parts of real spoken answers; harder words get 2–3 sentences to show the context.

// ---------- Part 1 ----------
// Examples follow a Grade 11 student in a small town in northern Vietnam.
V('1:work-study', [
  ["extra classes", "lớp học thêm", "private tutoring*", "Like most students in my town, I go to extra classes after school – English on Mondays and Wednesdays and Maths on Fridays – so I rarely make it home before seven.", 0],
  ["favourite subject", "môn học yêu thích", "", "English is my favourite subject, mainly because it's the only one I can actually use outside the classroom, whether I'm watching YouTube or chatting to gamers from other countries.", 0],
  ["timetable", "thời khóa biểu", "schedule", "Our timetable is absolutely packed this year: five lessons every morning, and on some days a couple more in the afternoon, which leaves hardly any breathing space.", 0],
  ["workload", "khối lượng bài vở", "", "The workload in Grade 11 is considerably heavier than in Grade 10. With tests almost every week, I often find myself revising until eleven at night.", 0],
  ["get good marks", "đạt điểm cao", "get good grades", "My parents don't put me under too much pressure, but they do expect me to get good marks in the core subjects, especially Maths and Literature.", 0],
  ["elective subjects", "các môn học lựa chọn", "optional subjects", "When we chose our elective subjects in Grade 10, I went for Geography and History, since I've always been far stronger in those than in Chemistry.", 1],
  ["the graduation exam", "kỳ thi tốt nghiệp THPT", "the final exam", "We'll be sitting the graduation exam next year, so our teachers have already started giving us mock tests, and the whole class is getting rather nervous.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "I'm considering IT at university because the career prospects are outstanding – practically every company is crying out for people with digital skills these days.", 0],
]);
V('1:hometown', [
  ["I'm from ...", "tôi đến từ ...", "I come from ...", "I'm from a small town in Phu Tho province in northern Vietnam, roughly two hours from Hanoi by coach, surrounded by rice fields and tea hills.", 0],
  ["be famous for", "nổi tiếng với", "be known for", "My province is famous for the Hung Kings Temple. Every spring, thousands of pilgrims pour in for the festival, and the roads through my town become completely gridlocked.", 0],
  ["peaceful", "yên bình", "quiet, calm", "Compared with the hustle and bustle of Hanoi, my town is remarkably peaceful – there's so little traffic that I can cycle everywhere without a second thought.", 0],
  ["the pace of life", "nhịp sống", "", "The pace of life in my town is pleasantly slow. In the evenings, families stroll around the lake, while the old men sit sipping green tea for hours on end.", 0],
  ["everyone knows everyone", "ai cũng biết nhau", "", "It's such a tiny town that everyone knows everyone, so if I do anything silly in the street, word reaches my mum before I've even got home!", 0],
  ["change a lot", "thay đổi nhiều", "change dramatically*", "My hometown has changed a lot over the past decade: the rice fields behind my house have given way to a brand-new road and rows of modern houses.", 0],
  ["job opportunities", "cơ hội việc làm", "job openings", "Since there are so few job opportunities for young people locally, most of my cousins have ended up working in Hanoi or in the nearby industrial zones.", 0],
  ["settle down", "ổn định cuộc sống", "", "For now I'm desperate to experience city life, but I can picture myself coming back to settle down here later on, so that I can be close to my parents.", 0],
]);
V('1:home', [
  ["a tube house", "nhà ống", "", "Like many families in my town, we live in a tube house – barely four metres wide but three storeys high – with my parents' shop taking up the ground floor.", 0],
  ["cosy", "ấm cúng", "snug*", "My bedroom may be tiny, but it's incredibly cosy: there are fairy lights above my desk and a soft blanket on the bed, so it's the ideal spot to unwind after school.", 0],
  ["spacious", "rộng rãi", "roomy", "My uncle's house in the village is far more spacious than ours, with a big yard where the kids play badminton while the adults sit around chatting over tea.", 1],
  ["share a room", "ở chung phòng", "", "I share a room with my younger brother, which is fine most of the time, apart from when he's glued to his games late at night while I'm trying to get some sleep.", 0],
  ["noisy", "ồn ào", "loud", "Because our house is right on the main road, it can get rather noisy – lorries rumble past at dawn, so I often wake up long before my alarm goes off.", 0],
  ["three generations", "ba thế hệ", "", "There are three generations in my house – my grandmother, my parents and us two kids – which is pretty typical in my town, and I love that there's always someone around.", 0],
  ["peace and quiet", "sự yên tĩnh", "", "With five of us plus a shop under one roof, my bedroom is the only place where I can get some peace and quiet to concentrate on my studies.", 0],
  ["neighbourhood", "khu phố", "area", "It's a really close-knit neighbourhood: people drop round with fruit from their gardens, and the kids play together in the alley every evening until it gets dark.", 0],
]);
V('1:daily-routine', [
  ["routine", "thói quen hằng ngày", "schedule", "My routine hardly changes from one weekday to the next – school in the morning, extra classes in the afternoon and homework in the evening – so there's very little time left over.", 0],
  ["get up", "thức dậy", "wake up", "I usually get up at half past five, since school starts at seven and I like to grab some sticky rice from the stall on the corner on my way.", 0],
  ["a morning person", "người hoạt động tốt buổi sáng", "an early bird", "My best friend is definitely a morning person – she's already revising vocabulary at five a.m., while I'm still dead to the world!", 0],
  ["a night owl", "cú đêm", "", "I'm a real night owl: my brain only seems to switch on after ten at night, which is a bit of a problem given how early school starts.", 0],
  ["hectic", "bận rộn, hối hả", "busy, chaotic", "Mornings in my house are always hectic – everyone's getting ready at once, my mum's opening up the shop, and my brother can never find his school bag.", 1],
  ["sleep in", "ngủ nướng", "lie in", "Since I'm up before six on weekdays, on Sundays I love to sleep in until about eight – it's the only morning I don't set an alarm.", 0],
  ["fit in", "sắp xếp thời gian cho", "make time for", "However busy my schedule gets, I try to fit in a quick game of badminton with my neighbours after dinner, even if it's only for twenty minutes.", 0],
  ["unwind", "thư giãn", "relax, wind down", "After a long day of lessons and extra classes, I tend to unwind by listening to music or chatting to my friends online before I tackle my homework.", 0],
]);
V('1:food', [
  ["a family meal", "bữa cơm gia đình", "", "Dinner is the only family meal of the day, as we all eat breakfast and lunch at different times, so it's when we finally sit down together and catch up.", 0],
  ["street snacks", "đồ ăn vặt đường phố", "street food", "The pavement outside my school gate is lined with street snacks – banh mi, fried nem chua, sweet soup – and my friends and I can rarely resist buying something on the way home.", 0],
  ["delicious", "ngon", "tasty", "My grandmother's crab noodle soup is absolutely delicious; she makes it every summer, when it's far too hot for anything heavy, and it's the perfect cure for the heat.", 0],
  ["spicy", "cay", "hot", "I'm a big fan of spicy food, especially Korean tteokbokki, and there's a tiny shop near my school that's always packed with students after class.", 0],
  ["eat out", "ăn ngoài", "go out to eat", "We rarely eat out, partly because there aren't many restaurants in my town, so going for hotpot is something we save for birthdays and special occasions.", 0],
  ["have a sweet tooth", "thích đồ ngọt", "", "I have a real sweet tooth – I can never say no to milk tea or sweet soup, even though I'm fully aware it's not doing my health any favours.", 0],
  ["can't stand", "không chịu được", "hate", "As a child, I couldn't stand bitter melon, so I used to hide it under my rice and hope my mum wouldn't notice – she always did, of course.", 0],
  ["a signature dish", "món tủ", "speciality", "My grandmother's signature dish is caramelised pork with eggs, which she always cooks for Tet, and my cousins practically fight over the last piece.", 0],
]);
V('1:music', [
  ["genre", "thể loại", "type of music", "Pop has always been my favourite genre, but lately I've got into rap as well, because a lot of Vietnamese rappers write remarkably clever and meaningful lyrics.", 0],
  ["catchy", "bắt tai", "", "Some K-pop songs are so catchy that they get stuck in my head all day, and I end up humming them in class until my friends beg me to stop.", 0],
  ["lyrics", "lời bài hát", "words", "I'm drawn to English songs with fairly simple lyrics, since I can follow the meaning and pick up natural expressions at the same time.", 0],
  ["sing along", "hát theo", "", "Whenever my favourite song comes on, I can't help singing along, even if I'm supposed to be concentrating on my Maths homework.", 0],
  ["karaoke", "hát karaoke", "", "Karaoke is hugely popular among students in my town – after every major exam, my class books a room and belts out songs for two or three hours straight.", 0],
  ["put me in a good mood", "khiến tôi vui", "cheer me up", "Upbeat songs never fail to put me in a good mood, so I play a few every morning to wake myself up before school.", 0],
  ["taste in music", "gu âm nhạc", "", "My taste in music couldn't be more different from my parents': they adore old bolero songs, whereas I'm into pop and rap, so we're always squabbling over what to play in the car.", 0],
  ["a bit rusty", "hơi lụt nghề", "out of practice", "I took keyboard lessons in primary school, but I'm a bit rusty now, as I haven't practised properly since Grade 6.", 0],
]);
V('1:reading', [
  ["comics / manga", "truyện tranh", "", "I grew up devouring comics like Doraemon and Detective Conan, and my friends and I used to swap them at break time until the covers were falling apart.", 0],
  ["textbook", "sách giáo khoa", "coursebook", "To be honest, most of what I read these days is my textbook; with so many subjects to keep on top of, there's very little time left for reading for pleasure.", 0],
  ["a bookworm", "mọt sách", "", "I was a real bookworm in primary school – I used to read under my blanket with a torch until my mum caught me and confiscated the book.", 0],
  ["a page-turner", "cuốn sách hấp dẫn khó rời mắt", "a gripping book*", "The last novel I read was a real page-turner: I picked it up on Saturday afternoon and literally couldn't put it down until well after midnight.", 0],
  ["borrow", "mượn", "", "Since our school library is rather small, I usually borrow books from my friends and lend them mine in return, so we've built up a little sharing system.", 0],
  ["folk tales", "truyện dân gian", "fairy tales", "When I was little, my grandmother told me countless Vietnamese folk tales, such as the legend of Son Tinh and Thuy Tinh, which explains why our region floods every year.", 0],
  ["attention span", "khả năng tập trung", "", "I suspect short videos have shortened my attention span – I struggle to read more than ten pages without reaching for my phone.", 0],
  ["easier on the eyes", "đỡ mỏi mắt hơn", "", "Paper books are much easier on the eyes; after half an hour of reading on my phone, my eyes feel strained and I start getting a headache.", 0],
]);
V('1:weather', [
  ["four seasons", "bốn mùa", "", "Unlike the south, the north of Vietnam has four seasons, so we need everything from light summer clothes to thick winter jackets in our wardrobes.", 0],
  ["humid", "ẩm ướt", "muggy*", "Summers in my town are oppressively hot and humid – by the time I've cycled to school, my shirt is soaked through, even at seven in the morning.", 0],
  ["drizzle", "mưa phùn", "light rain", "In late winter, a persistent drizzle can go on for days; it's not heavy rain, but everything feels cold and clammy, and the roads turn to mud.", 0],
  ["damp", "ẩm thấp", "wet", "In spring, the air is so damp that the walls and floor literally sweat and clothes take days to dry, which drives my mum up the wall.", 0],
  ["pouring with rain", "mưa như trút", "pouring down", "It was pouring with rain on my way home yesterday – my raincoat was practically useless, and the street by the market was completely under water.", 0],
  ["a heatwave", "đợt nắng nóng", "", "During a heatwave last June, temperatures soared to thirty-nine degrees, and with only ceiling fans in our classroom, it was almost impossible to concentrate.", 0],
  ["chilly", "se lạnh", "cold", "I love early winter mornings when it's slightly chilly, as that's the perfect excuse for a steaming bowl of pho before school.", 0],
  ["feel a bit down", "hơi buồn", "feel low", "The weather definitely affects my mood: after a whole week of grey, drizzly days, I tend to feel a bit down and can hardly drag myself out of bed.", 0],
]);
V('1:free-time', [
  ["hobby", "sở thích", "pastime*", "My main hobby is badminton – my neighbours and I string a net across the alley and play almost every evening after dinner.", 0],
  ["hang out", "đi chơi", "spend time (with)", "At weekends I usually hang out with my friends at a milk tea shop by the lake, where we chat for hours and occasionally even get some homework done.", 0],
  ["mobile games", "trò chơi trên điện thoại", "", "Lots of boys in my class play mobile games together in the evening, and then spend the whole of the next day at school analysing every move.", 0],
  ["take up", "bắt đầu (một sở thích)", "start", "I'm planning to take up swimming next summer, since a new pool has just opened in the city and I've come to realise it's a vital life skill.", 0],
  ["give it a go", "thử xem", "give it a try", "I've never tried drawing seriously, but my friend is incredibly talented and has offered to teach me, so I might well give it a go during the holidays.", 0],
  ["recharge my batteries", "nạp lại năng lượng", "", "I love spending time with friends, but after a gruelling week of tests, I need a quiet Sunday at home to recharge my batteries.", 0],
  ["keep me busy", "khiến tôi bận rộn", "", "School and extra classes keep me busy for most of the week, so I have far less free time now than I did in primary school.", 0],
  ["be into", "thích, mê", "be keen on", "I'm really into photography at the moment – I capture the rice fields and sunsets on my phone and share the best shots on Instagram.", 0],
]);
V('1:friends', [
  ["classmates", "bạn cùng lớp", "", "There are forty-two students in my class, and since we've been classmates since Grade 10, we know each other inside out by now.", 0],
  ["close friend", "bạn thân", "best friend", "I've got two close friends, Linh and Nam, who sit right next to me in class and go to the same extra classes, so we're practically inseparable.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with most of my classmates, but I'm closest to the people in my study group, simply because we spend so much time together.", 0],
  ["have a lot in common", "có nhiều điểm chung", "", "Linh and I have a lot in common: we're into the same singers, we love the same food, and we're both aiming to study in Hanoi.", 0],
  ["keep in touch", "giữ liên lạc", "stay in touch", "A few friends from secondary school went on to other high schools, but we keep in touch through Messenger and always make a point of meeting up at Tet.", 0],
  ["lose touch with", "mất liên lạc với", "drift apart*", "Sadly, I've lost touch with a few friends from primary school – their families moved to the city, and we just gradually stopped messaging each other.", 0],
  ["meet up", "gặp gỡ", "get together", "We often meet up at a milk tea shop after our extra classes, even if it's only for half an hour before we have to head home for dinner.", 0],
  ["someone I can rely on", "người tôi có thể tin cậy", "someone I can count on", "To me, a true friend is someone I can rely on – when I was off sick last term, my best friend dropped her notes round every single day.", 0],
]);
V('1:sports', [
  ["play for fun", "chơi cho vui", "", "I never joined a proper club; I used to play for fun with the kids in my neighbourhood, usually on the school field once lessons had finished.", 0],
  ["keep fit", "giữ sức khỏe", "stay in shape", "I play badminton with my dad on Sunday mornings to keep fit, especially after spending the entire week hunched over my desk.", 0],
  ["support the national team", "ủng hộ đội tuyển quốc gia", "cheer for", "Like almost everyone in my town, I support the national team passionately, and I wouldn't dream of missing an important match.", 0],
  ["a big fan of", "người hâm mộ lớn của", "", "My brother is a big fan of Manchester United – he's even got a huge poster of the squad above his bed and knows every player's statistics.", 0],
  ["live on TV", "trực tiếp trên TV", "", "The final was shown live on TV, so the whole street crowded into a café to watch it on a big screen, cheering every time we got near the goal.", 0],
  ["highlights", "những pha nổi bật", "", "I rarely have time to sit through whole matches, so I usually catch the highlights on YouTube the following morning over breakfast.", 0],
  ["coverage", "việc đưa tin, phát sóng", "broadcasting", "Football gets an enormous amount of coverage on Vietnamese TV, while sports like athletics or swimming barely get a mention.", 1],
  ["go wild", "vỡ òa, phát cuồng", "", "Whenever Vietnam scores, people in my town go wild – they pour onto the streets on motorbikes, waving flags and honking their horns.", 0],
]);
V('1:phones', [
  ["screen time", "thời gian dùng màn hình", "", "My screen time comes to about four hours a day, mostly in the evening, and the weekly report my phone sends me always makes me feel slightly guilty.", 0],
  ["glued to my phone", "dán mắt vào điện thoại", "", "My brother is glued to his phone from the moment he walks through the door – my mum has to call him three times before he comes down for dinner.", 0],
  ["the class group", "nhóm lớp (trên Zalo)", "", "Our form teacher posts absolutely everything in the class group on Zalo – homework, test dates, school notices – so I can't afford to skip checking it in the evening.", 0],
  ["notifications", "thông báo", "alerts", "I switch off all my notifications while I'm studying; otherwise, I'd be checking my phone every five minutes and never get anything finished.", 0],
  ["look up", "tra cứu", "search for", "I mostly use my phone to look up new English words, which is far quicker than flicking through a paper dictionary, and I can hear the pronunciation too.", 0],
  ["addicted to", "nghiện", "hooked on", "A few of my classmates are so addicted to mobile games that they play until two in the morning and then nod off in the first lesson.", 0],
  ["not allowed to", "không được phép", "banned from", "We're not allowed to use phones in class – our teacher locks them in a box on her desk until break time, which actually helps us focus.", 0],
  ["a phone-free day", "một ngày không điện thoại", "a digital detox*", "Last summer my family tried a phone-free day at my grandparents' house; it was a struggle at first, but by evening we were playing cards and laughing together.", 1],
]);
V('1:shopping-p1', [
  ["pocket money", "tiền tiêu vặt", "allowance", "My parents give me a little pocket money every week, most of which goes on milk tea and snacks, although I try to put some aside for something bigger.", 0],
  ["lucky money", "tiền lì xì", "", "At Tet I receive lucky money from my relatives; the bulk of it goes straight into my savings, but I always keep a little back to treat myself.", 0],
  ["shop online", "mua sắm trực tuyến", "buy online", "I tend to shop online, since there are very few clothes shops in my town, and apps like Shopee offer a far wider range with delivery in just a few days.", 0],
  ["try on", "mặc thử", "", "When it comes to shoes, I'd much rather go to a shop and try on a few pairs, as the last ones I ordered online turned out to be a size too small.", 0],
  ["on sale", "đang giảm giá", "discounted, reduced", "Practically everything on the shopping apps is on sale on big promotion days like 11/11, so my friends and I hold off buying clothes until then.", 0],
  ["bargain", "mặc cả", "haggle*", "My mum is brilliant at bargaining at the market and always knocks the price down, whereas I'm far too shy to even try.", 0],
  ["on impulse", "một cách bốc đồng", "", "I'm guilty of buying things on impulse, especially cute pens and stickers, only to realise later that I've already got dozens of them at home.", 0],
  ["value for money", "đáng đồng tiền", "good value", "The local market offers excellent value for money – fresh fruit and vegetables cost considerably less there than in the supermarket.", 0],
]);

V('1:cellphones', [
  ["invent", "phát minh", "create", "The first handheld cell phone was invented by a team at Motorola; until then, you could only make calls from a phone connected to a wire or built into a car.", 0],
  ["handheld", "cầm tay", "portable", "Cooper's phone was the first truly handheld model, whereas earlier mobile phones had to be fitted into cars because they were far too bulky to carry.", 0],
  ["a prototype", "mẫu thử đầu tiên", "a first model", "The device Cooper used in 1973 was merely a prototype, and it took another decade before Motorola could put a commercial version on the market.", 1],
  ["a rival", "đối thủ", "a competitor", "Cooper made his very first call to Joel Engel, a rival at Bell Labs, since the two companies were racing to produce the first cell phone.", 0],
  ["battery life", "thời lượng pin", "", "The earliest phones had dreadful battery life: you could talk for only about thirty minutes before having to recharge them for ten hours.", 0],
  ["a reward", "phần thưởng", "a prize", "My parents bought me a new phone as a reward for passing the Grade 10 entrance exam, which is why it means so much more to me than just a gadget.", 0],
  ["screen time", "thời gian dùng màn hình", "", "My screen time adds up to about four hours a day, yet only one of those hours is spent studying; the rest disappears into music and short videos.", 0],
  ["cut down on", "cắt giảm", "reduce", "I'm trying to cut down on my screen time before bed, because the blue light makes it much harder for me to fall asleep.", 0],
]);

// ---------- Part 2 ----------
V('2:people', [
  ["look up to", "kính trọng, ngưỡng mộ", "admire, respect", "I've always looked up to my grandfather; he taught for forty years, and even now his former students turn up at Tet to thank him.", 0],
  ["have a big influence on", "ảnh hưởng lớn đến", "", "My Literature teacher in Grade 10 had a big influence on me – before her class I dreaded writing essays, but she made it so engaging that I now actually look forward to it.", 0],
  ["role model", "tấm gương", "", "My aunt has been a wonderful role model for me: despite growing up in a poor village, she worked tirelessly and eventually became a doctor.", 0],
  ["down-to-earth", "giản dị, gần gũi", "humble, modest", "Despite his fame, he's remarkably down-to-earth – in interviews he talks about his family and never flaunts his wealth.", 0],
  ["hard-working", "chăm chỉ", "diligent*", "My father is the most hard-working person I know; he's up at five every morning to open the shop and never once complains, however exhausted he is.", 0],
  ["patient", "kiên nhẫn", "", "What sticks in my mind is how patient she was – she would explain the same point five times over until every single student had grasped it.", 0],
  ["supportive", "luôn ủng hộ, hỗ trợ", "encouraging", "My parents have always been incredibly supportive; when I did badly in my first mock IELTS test, they encouraged me to try again rather than give up.", 0],
  ["believe in myself", "tin vào bản thân", "have confidence in myself", "The most valuable thing he taught me was to believe in myself, because before that I was far too shy to speak up in front of the class.", 0],
]);
V('2:places', [
  ["breathtaking", "đẹp ngoạn mục", "stunning, spectacular", "We reached the summit just before sunrise, and the view over the misty valley was absolutely breathtaking – a sight I'll never forget.", 0],
  ["crowded", "đông đúc", "packed", "The old quarter is charming, but it gets unbearably crowded at weekends, so I'd recommend going early on a weekday morning instead.", 0],
  ["peaceful", "yên bình", "calm, quiet", "It's a peaceful spot where I can sit by the lake with a book and forget about my worries for a while.", 0],
  ["bustling", "nhộn nhịp", "busy, lively", "From six o'clock, the night market is bustling with life: music blares, the smell of grilled food fills the air, and people haggle at every stall.", 0],
  ["a hidden gem", "viên ngọc ẩn (nơi tuyệt đẹp ít người biết)", "", "The café I'd like to describe is a hidden gem – tucked away at the end of a tiny alley, it's easy to walk straight past without noticing it.", 0],
  ["off the beaten track", "ít người biết đến, xa khu du lịch", "", "I'm drawn to places a bit off the beaten track; last year we stayed in a small fishing village with no hotels at all, and it felt wonderfully authentic.", 1],
  ["scenery", "phong cảnh", "landscape, view", "The scenery in Ha Giang is spectacular, with terraced rice fields clinging to the mountainsides and roads winding through the valleys.", 0],
  ["clear my head", "làm đầu óc thoải mái", "", "Whenever exam stress gets on top of me, I go there to clear my head, and after an hour by the river I invariably feel much calmer.", 0],
]);
V('2:objects', [
  ["sentimental value", "giá trị tinh thần", "", "The watch itself isn't worth much, but it holds great sentimental value, as it belonged to my grandfather and he gave it to me shortly before he passed away.", 0],
  ["brand new", "mới tinh", "", "I've had this bike for two years, but because I take such good care of it, it still looks almost brand new.", 0],
  ["second-hand", "đồ cũ", "used", "I bought a second-hand laptop from my cousin; it cost a fraction of the price of a new one and still runs perfectly smoothly.", 0],
  ["handy", "tiện lợi", "useful, practical", "Being so compact and light, it's really handy for travelling – I can slip it into my backpack and use it pretty much anywhere.", 0],
  ["remind me of", "gợi tôi nhớ đến", "", "This bracelet will always remind me of my grandmother; every time I glance at it, I picture her warm smile and hear her stories.", 0],
  ["can't live without", "không thể sống thiếu", "", "I genuinely can't live without my laptop, since I rely on it for assignments, online lessons and even video calls with my cousins.", 0],
  ["a gift", "món quà", "a present", "It was a gift from my best friend for my sixteenth birthday, and she'd tucked a handwritten note inside the box, which made it even more special.", 0],
  ["worth every penny", "đáng từng đồng", "", "The headphones were fairly pricey, but they've been worth every penny – I use them every day, and the sound quality is superb.", 0],
]);
V('2:experiences', [
  ["at first", "lúc đầu", "initially*", "At first, I was a nervous wreck, because I'd never spoken in front of so many people, but after a couple of minutes I began to relax.", 0],
  ["suddenly", "đột nhiên", "all of a sudden", "We were strolling back to the guesthouse when suddenly the heavens opened, and we had to dash into a tiny café to shelter from the rain.", 0],
  ["in the end", "cuối cùng", "eventually, finally", "We got lost twice and the coach broke down, but in the end everything worked out, and we arrived with minutes to spare.", 0],
  ["it turned out that", "hóa ra là", "", "I assumed the old woman was waiting for a bus, but it turned out that she was lost – she'd come from the countryside and couldn't find her granddaughter's house.", 0],
  ["a sense of achievement", "cảm giác thành tựu", "", "When I finally crossed the finish line, I felt a tremendous sense of achievement, since six months earlier I couldn't even run five kilometres.", 0],
  ["out of my comfort zone", "ra khỏi vùng an toàn", "", "Joining the debate club took me out of my comfort zone; being naturally shy, I found arguing in front of an audience terrifying, but it did wonders for my confidence.", 0],
  ["memorable", "đáng nhớ", "unforgettable", "It was one of the most memorable days of my life, largely because my whole family was together for the first time in years.", 0],
  ["learn the hard way", "học được bài học qua trải nghiệm khó khăn", "", "I learned the hard way to check the forecast before a trip: we went hiking without raincoats, got drenched, and I was laid up with a cold for a week.", 0],
]);
V('2:activities', [
  ["take up", "bắt đầu (một hoạt động)", "start", "I took up badminton two years ago because my friends played every weekend, and these days I'm on the court three times a week.", 0],
  ["get the hang of it", "quen tay, nắm được cách làm", "", "Swimming was a real struggle at first – I kept swallowing water – but after about a month I finally got the hang of it.", 0],
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I go swimming twice a week to keep fit, and since I started, I've had far more energy and I sleep much more soundly.", 0],
  ["relieve stress", "giảm căng thẳng", "unwind", "Running really helps me relieve stress; whenever I'm anxious about exams, a thirty-minute jog clears my mind like nothing else.", 0],
  ["make progress", "tiến bộ", "improve", "I've made a lot of progress since last year: I used to manage only simple tunes, whereas now I can tackle fairly demanding pieces.", 0],
  ["challenging", "đầy thử thách", "difficult, demanding", "Rock climbing is challenging, both physically and mentally, but that's precisely what makes it so addictive.", 0],
  ["keep me motivated", "giữ động lực cho tôi", "", "Training on my own was dull, so I joined a running group, and having friends to train with really keeps me motivated, even on miserable rainy days.", 0],
  ["a steep learning curve", "giai đoạn học khó khăn ban đầu", "", "Coding has a steep learning curve – for the first few weeks I understood next to nothing, but once the basics clicked, it became far easier and genuinely enjoyable.", 1],
]);
V('2:media', [
  ["the plot", "cốt truyện", "the storyline", "The plot is fairly straightforward – a young girl moves to a new city and struggles to fit in – but the way the story unfolds is incredibly moving.", 0],
  ["it's set in", "lấy bối cảnh ở", "it takes place in", "The film is set in Hanoi in the 1990s, so it offers a fascinating glimpse of the city before the skyscrapers sprang up.", 0],
  ["the main character", "nhân vật chính", "the protagonist*", "The main character is a young teacher who takes a job in a remote mountain village and gradually transforms her students' lives.", 0],
  ["moving", "cảm động", "touching", "The ending was so moving that practically everyone in the cinema was in tears, me included.", 0],
  ["hilarious", "cực kỳ buồn cười", "very funny", "Some scenes are absolutely hilarious – my brother and I were laughing so hard that we had to pause the film to catch our breath.", 0],
  ["user-friendly", "dễ sử dụng", "easy to use", "What I appreciate most about the app is that it's extremely user-friendly; even my grandmother figured it out within a few minutes.", 0],
  ["highly recommend", "rất muốn giới thiệu", "", "I'd highly recommend it to anyone learning English, because the lessons are short, entertaining and completely free of charge.", 0],
  ["it really stuck with me", "nó đọng lại trong tôi", "", "I watched it years ago, but its message really stuck with me: success means very little if you have no one to share it with.", 0],
]);

// ---------- Part 3 ----------
V('3:art', [
  ["express feelings", "bày tỏ cảm xúc", "express emotions", "Art gives people a way to express feelings that they might struggle to put into words, which is why painting is often used as a form of therapy.", 0],
  ["creative", "sáng tạo", "imaginative", "Art lessons encourage students to become more creative, a quality that's valuable in almost any career, not just for future artists.", 0],
  ["creativity", "sự sáng tạo", "imagination", "Schools ought to nurture creativity rather than focusing solely on exam preparation, since employers increasingly value people who can think outside the box.", 0],
  ["exhibition", "triển lãm", "show", "Last month I went to a photography exhibition about life in the Mekong Delta, and it gave me a whole new appreciation of how hard farmers work there.", 0],
  ["gallery", "phòng trưng bày", "", "The new gallery in the city centre is free on Sundays, so it's always packed with students and young families looking for something cultural to do.", 0],
  ["talented", "có tài", "gifted", "Some people are naturally talented at drawing, but I'm convinced most people can become fairly skilled with enough practice and good guidance.", 0],
  ["traditional art", "nghệ thuật truyền thống", "folk art", "Water puppetry is a celebrated form of traditional art in Vietnam, yet sadly fewer and fewer young people are willing to train as puppeteers.", 0],
  ["cultural heritage", "di sản văn hóa", "", "Museums play a crucial role in safeguarding our cultural heritage; without them, countless historical objects would have been lost or sold abroad.", 0],
  ["open to interpretation", "có nhiều cách hiểu", "", "A great deal of modern art is open to interpretation, so two people can stand in front of the same painting and come away with completely different impressions.", 0],
  ["appreciate", "trân trọng, cảm thụ", "value, enjoy", "You don't have to be an expert to appreciate art – sometimes you're simply drawn to the colours or the mood a picture creates.", 0],
  ["thought-provoking", "gợi suy nghĩ", "", "Some street art is surprisingly thought-provoking; I once came across a mural about plastic pollution that made me rethink how much plastic I use.", 1],
  ["aesthetic", "(thuộc) thẩm mỹ", "artistic", "Beyond its aesthetic value, art serves as a historical record, showing us how people dressed, worked and lived centuries ago.", 1],
]);
V('3:education', [
  ["get a degree", "lấy bằng đại học", "graduate", "Many young people are desperate to get a degree, believing it's the only route to a well-paid job, although that's not always the case nowadays.", 0],
  ["study abroad", "du học", "study overseas", "A growing number of Vietnamese students choose to study abroad, mainly to improve their English and gain an internationally recognised qualification.", 0],
  ["practical skills", "kỹ năng thực tế", "hands-on skills", "I'd argue that schools should place more emphasis on practical skills, such as managing money or communicating effectively, which we all need in adult life.", 0],
  ["exam pressure", "áp lực thi cử", "academic pressure", "Exam pressure can take a heavy toll on students; in my country, many teenagers revise until midnight and attend extra classes seven days a week.", 0],
  ["learn by heart", "học thuộc lòng", "memorise", "At primary school we had to learn long poems by heart, but I've forgotten most of them, which makes me question how effective that approach really is.", 0],
  ["rote learning", "học vẹt", "", "The trouble with rote learning is that students can recite information perfectly but struggle to apply it – they can repeat a formula without understanding it.", 1],
  ["critical thinking", "tư duy phản biện", "", "Universities should put more focus on critical thinking, so that students learn to question sources and evaluate information rather than simply accept it.", 0],
  ["vocational training", "đào tạo nghề", "job training", "Not everyone needs to go to university – vocational training in fields like cooking, IT or mechanics can lead to secure, well-paid careers.", 1],
  ["online learning", "học trực tuyến", "e-learning", "Online learning became widespread during the pandemic, and many people have stuck with it because it's so flexible and affordable.", 0],
  ["face-to-face classes", "lớp học trực tiếp", "in-person classes", "Personally, I learn better in face-to-face classes, since I can ask questions straight away and bounce ideas off my classmates.", 0],
  ["well-rounded", "toàn diện", "balanced", "I believe sport and music are essential parts of a well-rounded education, as they foster teamwork and creativity in ways that textbooks can't.", 0],
  ["lifelong learning", "học tập suốt đời", "", "In such a fast-changing job market, lifelong learning is essential – my father is fifty, yet he's just taken an online course in digital marketing for his shop.", 0],
]);
V('3:technology', [
  ["screen time", "thời gian dùng màn hình", "", "Parents should limit their children's screen time, particularly before bed, since the blue light from devices can seriously disrupt sleep.", 0],
  ["social media", "mạng xã hội", "", "Young people spend hours on social media every day, mostly watching short videos, which leaves less time for reading, exercise and face-to-face conversation.", 0],
  ["convenient", "tiện lợi", "handy", "Online banking is incredibly convenient – I can pay bills or transfer money to my parents in seconds without queuing at a bank.", 0],
  ["addicted to", "nghiện", "hooked on", "Some teenagers become so addicted to online games that their grades plummet and they gradually withdraw from their friends and family.", 0],
  ["rely on", "phụ thuộc vào", "depend on", "We rely on our phones for almost everything – maps, payments, news – so we feel completely lost the moment the battery runs out.", 0],
  ["replace", "thay thế", "take over from", "Robots may well replace some factory workers in the future, but jobs that demand creativity or empathy will be far harder to automate.", 0],
  ["automation", "tự động hóa", "", "Automation is already transforming many industries; in some factories, a single technician now oversees machines that used to require twenty workers.", 0],
  ["artificial intelligence (AI)", "trí tuệ nhân tạo", "", "Artificial intelligence (AI) can already draft emails, translate documents and help doctors interpret X-rays, so I expect it to reshape most professions within a decade.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads like wildfire online, largely because people share shocking stories without bothering to check whether they're true.", 0],
  ["the digital divide", "khoảng cách số", "", "The digital divide remains a serious issue: while most students in big cities have their own laptops, many in remote areas have to share a single phone with their family.", 1],
  ["a double-edged sword", "con dao hai lưỡi", "", "Social media is a double-edged sword – it helps us stay connected and learn new things, but it can also be addictive and damage our self-esteem.", 0],
  ["tech-savvy", "thành thạo công nghệ", "good with technology", "Young people are generally far more tech-savvy than their parents; I'm always the one called upon to fix the Wi-Fi or set up new apps at home.", 0],
]);
V('3:environment', [
  ["pollution", "ô nhiễm", "", "Air pollution is a serious problem in Hanoi, particularly in winter, when a thick layer of smog can hang over the city for days on end.", 0],
  ["climate change", "biến đổi khí hậu", "global warming", "Climate change is already affecting Vietnam: floods are becoming more severe and more frequent, while rising sea levels threaten farmland in the Mekong Delta.", 0],
  ["recycle", "tái chế", "", "We're encouraged to recycle paper, glass and plastic, but in many towns there simply aren't enough recycling facilities to make it practical.", 0],
  ["plastic waste", "rác thải nhựa", "plastic pollution", "A huge amount of plastic waste ends up in rivers and eventually the sea, where it harms fish and other marine life.", 0],
  ["single-use plastic", "nhựa dùng một lần", "disposable plastic", "Many cafés have abandoned single-use plastic straws in favour of bamboo or paper ones, which is a small but encouraging step.", 0],
  ["public transport", "giao thông công cộng", "", "Better public transport would ease both congestion and pollution, but only if the services are cheap, frequent and reliable enough to tempt people off their motorbikes.", 0],
  ["renewable energy", "năng lượng tái tạo", "clean energy", "Vietnam has been investing heavily in renewable energy, particularly solar and wind power, which should gradually reduce our dependence on coal.", 0],
  ["carbon footprint", "lượng khí thải carbon", "", "Flying is one of the quickest ways to increase your carbon footprint, so taking the train for shorter journeys would make a real difference.", 0],
  ["waste management", "quản lý chất thải", "", "In my view, poor waste management is at the root of plastic pollution – if rubbish isn't collected and sorted properly, it inevitably ends up in nature.", 1],
  ["environmentally friendly", "thân thiện với môi trường", "eco-friendly, green", "Cloth bags are far more environmentally friendly than plastic ones, and they're sturdier too, so they can be reused hundreds of times.", 0],
  ["cut down on", "cắt giảm", "reduce", "Individuals can cut down on plastic by carrying their own bottles and bags, but governments need to introduce stricter rules for manufacturers as well.", 0],
  ["sustainable", "bền vững", "", "Farmers are gradually switching to more sustainable methods; some rice farmers, for instance, now use far fewer chemicals and still achieve decent harvests.", 1],
]);
V('3:work', [
  ["a well-paid job", "công việc lương cao", "a high-paying job", "Naturally, everyone wants a well-paid job, but young people today also attach great importance to flexibility and a pleasant working environment.", 0],
  ["salary", "lương", "pay, income", "Salary isn't everything – if you dread going to work every morning, even a generous salary won't make you happy in the long run.", 0],
  ["work long hours", "làm việc nhiều giờ", "", "Doctors and nurses often work long hours, sometimes twelve-hour shifts back to back, which is utterly exhausting and can affect patient care.", 0],
  ["get promoted", "được thăng chức", "", "My cousin put in a tremendous amount of effort and got promoted to team leader after just two years, which is quite unusual in her company.", 0],
  ["work from home", "làm việc tại nhà", "work remotely", "My uncle works from home three days a week, saving himself two hours of commuting each day and giving him more time with his kids.", 0],
  ["colleagues", "đồng nghiệp", "co-workers", "Supportive colleagues make work far more enjoyable – I'd happily earn a little less if it meant working with people I genuinely got on with.", 0],
  ["job satisfaction", "sự hài lòng trong công việc", "", "For me, job satisfaction outweighs salary; I'd rather do something meaningful, like teaching, than earn a fortune in a job I find pointless.", 0],
  ["work-life balance", "cân bằng công việc – cuộc sống", "", "More and more companies now offer flexible hours to help employees maintain a healthy work-life balance, especially those with young children.", 0],
  ["career prospects", "triển vọng nghề nghiệp", "job prospects", "IT offers outstanding career prospects, which explains why so many students are choosing it as their major at university.", 0],
  ["burnout", "kiệt sức vì công việc", "exhaustion", "Working long hours without proper breaks can easily lead to burnout; a friend of my cousin's worked twelve-hour days for months and ended up having to quit.", 0],
  ["job security", "sự ổn định công việc", "", "Many Vietnamese parents want their children to work for the government because such jobs offer excellent job security, even if the pay is modest.", 0],
  ["retrain", "đào tạo lại", "reskill*", "As AI becomes more widespread, many workers will have to retrain – office staff whose tasks are automated, for instance, might move into data analysis.", 0],
]);
V('3:health', [
  ["a balanced diet", "chế độ ăn cân bằng", "a healthy diet", "A balanced diet should include plenty of vegetables, a moderate amount of protein and as little sugar and salt as possible.", 0],
  ["junk food", "đồ ăn không lành mạnh", "fast food", "Junk food is cheap and convenient, which is precisely why so many busy students live on it, but it does real damage to your health over time.", 0],
  ["processed food", "thực phẩm chế biến sẵn", "", "Processed food such as instant noodles and sausages tends to contain excessive salt and additives, so it's best eaten only occasionally.", 0],
  ["stay fit", "giữ dáng, khỏe mạnh", "keep fit, stay in shape", "I go jogging three times a week to stay fit, and as a bonus it helps me sleep far more soundly.", 0],
  ["get enough sleep", "ngủ đủ giấc", "", "Students often fail to get enough sleep before exams, which is counterproductive, because a tired brain struggles to retain information.", 0],
  ["stressed", "căng thẳng", "stressed out, under pressure", "Many office workers feel constantly stressed because of tight deadlines and long working hours, and it often affects their health.", 0],
  ["mental health", "sức khỏe tinh thần", "well-being", "People are finally beginning to talk openly about mental health, which is a positive development, since it encourages those who are struggling to seek help.", 0],
  ["a sedentary lifestyle", "lối sống ít vận động", "an inactive lifestyle", "Office work often leads to a sedentary lifestyle: people sit at a desk for eight hours, then spend the evening slumped in front of a screen.", 1],
  ["healthcare", "chăm sóc sức khỏe", "medical care", "I firmly believe basic healthcare should be affordable for everyone, not just for those who can pay for private clinics.", 0],
  ["prevention is better than cure", "phòng bệnh hơn chữa bệnh", "", "Prevention is better than cure, so I think the government should invest more in free check-ups and vaccinations rather than only treating illnesses.", 0],
  ["take a toll on", "gây tổn hại cho", "harm", "Long-term stress can take a toll on your health; my uncle worked under immense pressure for years and eventually developed serious heart problems.", 1],
  ["check-up", "khám sức khỏe định kỳ", "", "I have a check-up once a year even when I feel perfectly healthy, just to make sure any problems are spotted early.", 0],
]);
V('3:family', [
  ["bring up", "nuôi dạy", "raise", "Both my parents worked full-time, so my grandparents helped bring me up, which is why I'm so close to them today.", 0],
  ["get on well with", "hòa hợp với", "get along with", "I get on well with my parents largely because they listen to my opinions, even when they don't necessarily agree with them.", 0],
  ["close-knit", "gắn bó", "close", "I come from a close-knit family – we have dinner together every evening and talk through any problems openly.", 0],
  ["look after", "chăm sóc", "take care of", "In Vietnam, adult children are expected to look after their parents in old age, and it's regarded as a moral duty rather than a choice.", 0],
  ["spend quality time", "dành thời gian chất lượng", "", "With parents busier than ever, it's vital to spend quality time with their children, even if it's just an hour without phones in the evening.", 0],
  ["extended family", "đại gia đình", "", "In Vietnam, the extended family still plays a central role in people's lives; at Tet, I catch up with dozens of aunts, uncles and cousins.", 0],
  ["the generation gap", "khoảng cách thế hệ", "", "Technology has widened the generation gap, since my grandparents struggle to understand why young people spend so much of their lives online.", 0],
  ["an ageing population", "dân số già hóa", "", "Like many countries, Vietnam is facing an ageing population, so with fewer young workers, supporting the elderly will become an increasingly heavy burden.", 0],
  ["the elderly", "người cao tuổi", "older people", "The elderly need more support as they grow older, both from their families and from the community, particularly those who live alone.", 0],
  ["pass down", "truyền lại", "hand down", "Grandparents pass down family traditions, such as recipes and folk stories, which helps young people understand where they come from.", 0],
  ["childcare", "việc chăm sóc trẻ", "", "Childcare is extremely expensive in big cities, so many young couples depend on their own parents to look after the children while they work.", 0],
  ["sibling", "anh chị em ruột", "brother or sister", "I have two siblings, an older sister and a younger brother, and growing up with them taught me to share, compromise and stand up for myself.", 1],
]);
V('3:travel', [
  ["tourist attraction", "điểm thu hút du khách", "sight", "Ha Long Bay is one of Vietnam's best-known tourist attractions, and it draws huge crowds all year round, whatever the weather.", 0],
  ["go sightseeing", "đi tham quan", "", "On our first day, we went sightseeing in the old town, visiting three temples and a museum before collapsing in a café, exhausted but happy.", 0],
  ["local culture", "văn hóa địa phương", "local customs", "Tourists should learn a little about the local culture before they travel – for example, how to dress appropriately when visiting temples.", 0],
  ["broaden your horizons", "mở mang tầm nhìn", "open your mind", "Travelling abroad really broadens your horizons; seeing how people live in other countries makes you question your own assumptions.", 0],
  ["boost the economy", "thúc đẩy nền kinh tế", "", "Tourism can significantly boost the economy of a region – in Hoi An, for instance, thousands of families depend on visitors for their livelihood.", 0],
  ["create jobs", "tạo việc làm", "", "Tourism creates jobs not only in hotels and restaurants but also for drivers, tour guides and craftspeople who sell handmade souvenirs.", 0],
  ["overcrowded", "quá đông đúc", "packed", "Some beaches are so overcrowded in summer that you can barely find a spare patch of sand to sit on.", 0],
  ["overtourism", "du lịch quá tải", "", "Overtourism is becoming a pressing problem in some famous destinations, where the sheer number of visitors damages the environment and drives up living costs.", 1],
  ["eco-tourism", "du lịch sinh thái", "sustainable tourism", "Eco-tourism is catching on in the Mekong Delta, where visitors stay with local families, learn about farming and help protect the natural surroundings.", 1],
  ["off the beaten track", "ít người biết đến", "", "I prefer places off the beaten track, because they're cheaper and quieter, and you get a far more genuine sense of how local people live.", 1],
  ["souvenir", "quà lưu niệm", "", "I always pick up a small souvenir for my family, usually some local snacks or a handmade item, rather than mass-produced trinkets.", 0],
  ["accommodation", "chỗ ở", "a place to stay", "Accommodation can be remarkably cheap if you stay in a homestay, and it's a wonderful way to get to know local families.", 0],
]);
V('3:media', [
  ["the news", "tin tức", "", "I usually skim the news on my phone over breakfast, mostly on news apps rather than social media, which I find less reliable.", 0],
  ["fake news", "tin giả", "misinformation*", "Fake news spreads rapidly on social media because people tend to share sensational stories before checking whether they're accurate.", 0],
  ["headline", "tiêu đề", "", "Many people only skim the headline and never read the full article, so they often end up with a distorted picture of what actually happened.", 0],
  ["reliable", "đáng tin cậy", "trustworthy", "In general, newspapers are more reliable than social media, since professional journalists are expected to verify their facts before publishing.", 0],
  ["biased", "thiên vị", "one-sided", "Some news channels are noticeably biased, so it's wise to compare several sources before forming an opinion on a controversial issue.", 0],
  ["check the source", "kiểm tra nguồn tin", "fact-check", "Before you share anything online, you should always check the source – if it doesn't come from a reputable website, it may well be untrue.", 0],
  ["advert / advertisement", "quảng cáo", "ad, commercial", "There are far too many adverts on TV these days; sometimes a one-hour programme contains fifteen minutes of advertisement breaks.", 0],
  ["influencer", "người có ảnh hưởng trên mạng", "content creator", "Influencers frequently promote beauty products, and many young people buy them simply because their favourite influencer recommended them.", 0],
  ["sponsored", "được tài trợ", "paid", "Many viewers don't realise that a post is sponsored, so they assume the influencer genuinely loves the product rather than being paid to promote it.", 0],
  ["clickbait", "tiêu đề câu view", "", "Clickbait headlines like 'You won't believe what happened next' are deliberately designed to lure people into clicking, even when the story is trivial.", 0],
  ["misleading", "gây hiểu lầm", "", "Some adverts are deliberately misleading – a drink might be labelled 'healthy' even though it's packed with sugar.", 0],
  ["media literacy", "khả năng hiểu và đánh giá thông tin", "", "I think schools should teach media literacy, so that students learn to check facts, spot bias and recognise fake news for themselves.", 1],
]);
V('3:shopping', [
  ["shop online", "mua sắm trực tuyến", "buy online", "More people shop online than ever before, mainly because it's so convenient and the apps are constantly offering discounts and free delivery.", 0],
  ["on sale", "đang giảm giá", "discounted", "Lots of people hold off until the big sales days to buy electronics, when items are on sale for up to half price.", 0],
  ["a bargain", "món hời", "a good deal", "I picked up a real bargain at the market last week – a leather bag for half what it would cost in a shopping mall.", 0],
  ["brand", "thương hiệu", "label", "Some teenagers will only wear a famous brand because they're anxious to fit in with their friends and avoid being teased.", 0],
  ["second-hand", "đồ cũ", "used", "Buying second-hand clothes is catching on among young people – it's cheaper, more sustainable and a great way to find unique pieces.", 0],
  ["impulse buying", "mua sắm bốc đồng", "", "Flash sales and countdown timers are designed to encourage impulse buying: people panic and snap up things they don't actually need.", 0],
  ["value for money", "đáng đồng tiền", "good value", "Local markets often offer better value for money than supermarkets, and the produce tends to be fresher because it comes straight from nearby farms.", 0],
  ["fast fashion", "thời trang nhanh", "", "Fast fashion generates enormous amounts of waste, as clothes are so cheap that people wear them a few times and then throw them away.", 0],
  ["a status symbol", "biểu tượng địa vị", "", "For some people, an expensive phone or a designer bag is a status symbol, bought mainly to impress others rather than for its practical value.", 0],
  ["retail therapy", "mua sắm để giải tỏa tâm trạng", "", "Some people turn to retail therapy when they're feeling low, but the happiness they get from buying something new rarely lasts more than a day.", 1],
  ["consumerism", "chủ nghĩa tiêu dùng", "", "Consumerism is spreading rapidly in Vietnam's big cities, with advertising constantly persuading us that we need the latest phone or the newest trainers.", 1],
  ["waste money", "lãng phí tiền", "throw money away", "I try not to waste money on things I don't really need, so I wait twenty-four hours before buying anything that isn't essential.", 0],
]);
V('3:cities', [
  ["traffic jam", "tắc đường", "congestion*", "Every traffic jam in Ho Chi Minh City seems worse than the last, and during rush hour a ten-kilometre journey can easily take over an hour.", 0],
  ["the countryside", "nông thôn", "rural areas", "Life in the countryside is quieter and far cheaper, but there are fewer job opportunities and decent hospitals are often a long way away.", 0],
  ["urban", "(thuộc) đô thị", "city", "Urban areas are expanding at a remarkable rate, as millions of people leave their villages in search of work and better education.", 0],
  ["the cost of living", "chi phí sinh hoạt", "living costs", "The cost of living in Hanoi has risen sharply in recent years, with rent, food and transport all eating up a much bigger share of people's wages.", 0],
  ["rent", "tiền thuê nhà", "", "Rent in the city centre is so high that many young workers share a cramped flat or live far out in the suburbs and endure a long commute.", 0],
  ["affordable housing", "nhà ở giá phù hợp", "cheap housing", "Young people desperately need more affordable housing; at present, an ordinary worker would have to save for decades to buy even a small apartment.", 0],
  ["commute", "đi làm hằng ngày (quãng đường)", "journey to work", "My cousin's commute takes an hour each way, so she listens to podcasts on the bus to make the most of the time.", 0],
  ["green space", "không gian xanh", "parks", "Children need more green space to play, because in many neighbourhoods the only place to run around is a narrow alley full of motorbikes.", 0],
  ["crowded", "đông đúc", "packed", "Big cities are undeniably noisy and crowded, but they're also vibrant, exciting places full of opportunities.", 0],
  ["infrastructure", "cơ sở hạ tầng", "", "The city's infrastructure has failed to keep pace with its growth, as roads, schools and hospitals were designed for far fewer people.", 0],
  ["urbanisation", "đô thị hóa", "", "Rapid urbanisation brings both opportunities and problems: people find better-paid jobs, but cities struggle with traffic, pollution and housing shortages.", 1],
  ["densely populated", "đông dân", "", "Ho Chi Minh City is extremely densely populated, with tens of thousands of people squeezed into a single square kilometre in some districts.", 1],
]);
V('3:sport', [
  ["keep fit", "giữ dáng, khỏe mạnh", "stay in shape", "I play badminton twice a week to keep fit, and it doubles as a great way to catch up with my friends.", 0],
  ["work out", "tập luyện", "exercise, train", "My cousin likes to work out at the gym three times a week, usually first thing in the morning before her lectures.", 0],
  ["team spirit", "tinh thần đồng đội", "teamwork", "Football instils team spirit in children, as they quickly learn that you can't win alone, however talented you are.", 0],
  ["support a team", "cổ vũ một đội", "be a fan of", "It's natural to support a team from your own region – whenever our provincial side plays, my whole family gathers round the TV.", 0],
  ["professional athlete", "vận động viên chuyên nghiệp", "", "A professional athlete has to train almost every day and stick to an extremely strict diet, so it's far from the glamorous life people imagine.", 0],
  ["role model", "tấm gương", "", "Famous athletes can be excellent role models for children, since they demonstrate that hard work and discipline really do pay off.", 0],
  ["competitive", "có tính cạnh tranh, hiếu thắng", "", "My brother is fiercely competitive – he can't bear losing, even when we're just playing cards at home.", 0],
  ["physically active", "năng động thể chất", "", "Only a handful of my friends are physically active; most of them spend their free time studying or glued to their phones.", 0],
  ["self-discipline", "tính kỷ luật tự giác", "", "Running on your own demands a great deal of self-discipline, because there's no one to push you when you feel like giving up.", 0],
  ["sports facilities", "cơ sở vật chất thể thao", "", "The government should invest in more free sports facilities, such as outdoor gyms in parks and public basketball courts.", 0],
  ["host an event", "đăng cai sự kiện", "", "To host an event as big as the SEA Games can boost tourism and national pride, but it comes with a huge price tag.", 0],
  ["a sense of belonging", "cảm giác thuộc về", "", "Supporting a team gives people a sense of belonging; when thousands of fans sing together in a stadium, they feel part of something much bigger than themselves.", 1],
]);
