// 🎧 Listen and write the key words: a listening activity like IELTS Listening Part 4 (question · recording · notes with gaps).
// A topic listed here has 2 steps: the listening activity, then Roll the dice (no Learn the words / Explore the ideas).
// Key = "<part>:<topic id>". The recording is the sample answer of the question in samples/ (made by tools/make-say-audio.py).
// About 3 gaps for a Part 1 question and 4 for a Part 3 question; not every line needs a gap.
// {word} is a gap; {word/other} also accepts the other spelling. Every gap word must be said in the recording.
window.LISTEN_NOTES = {
'1:fashion': [
  {part: 'Part 1 · Clothes', items: [
    ["What's your favorite color of clothes?", ["Favourite: {black}", "Reason: easy to {match} with other colours", "Also likes: white and {beige}", "These colours are simple and never go out of fashion"]],
    ["What kind of clothes do you never wear?", ["Avoids: clothes made from real animal {fur}", "Reason: concerned about animal welfare", "There are plenty of {alternatives} that look just as good", "Also doesn't like: overly {colourful/colorful} clothes"]],
    ["What kind of clothes do you usually wear?", ["Mostly: T-shirts, jeans and {hoodies}", "Reason: comfortable and {practical}", "Shopping: buys good-quality items that {last longer}, not lots of cheap clothes", "A more environmentally friendly way to shop"]],
    ["Do you wear the same style of clothes on weekdays and weekends?", ["Most weekdays: has to wear a {school uniform}, so there isn't much choice", "Weekends: something more {casual}", "Example: an {oversized} T-shirt and a pair of jeans"]],
  ]},
  {part: 'Part 3 · Environmental protection and ethical fashion', items: [
    ["How can companies help protect the environment?", ["First step: change the way they make their products", "Clothing manufacturers could use {renewable resources}", "They could avoid {harmful chemicals} that pollute rivers", "More durable clothes: people don't have to {replace} them so often", "Result: a smaller environmental {footprint}"]],
    ["Which is more important, protecting the environment or developing the economy?", ["Opinion: they are {equally important}", "Example: the fashion industry can still make a {profit}", "How: use greener materials and pay workers {fair wages}", "At first: it might cost more", "In the long run: good for businesses and {society}"]],
    ["Should governments give up economic development to protect the environment?", ["Opinion: no need to go that far", "Better: encourage businesses to adopt more {sustainable practices}", "Way 1: stricter {regulations} on dangerous substances", "Way 2: {financial support} for greener companies", "Result: the economy can continue to grow without too much {damage} to the environment"]],
    ["Do people care more about animal welfare nowadays?", ["Opinion: yes, especially {younger generations}", "Reason: {social media} makes people more aware of how animals are treated", "Example: some consumers no longer buy clothes made from animals", "But: not everyone will {pay extra} for ethically produced clothing", "There is still room for {improvement}"]],
  ]},
],
};
