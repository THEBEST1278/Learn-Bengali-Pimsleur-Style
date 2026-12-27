// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Bengali, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["খোলা", null, "Open"],
    ["আজ বন্ধ", null, "Closed today"],
    ["বের হওয়ার পথ", null, "Exit"],
    ["বাথরুম", null, "Toilet"],
    ["ফার্মেসি", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Mitu introduces herself", kind: "An introduction", lines: [
    ["নমস্কার! আমার নাম মিতু।", null, "Hello! My name is Mitu."],
    ["আমি ঢাকায় থাকি।", null, "I live in Dhaka."],
    ["আমার বয়স ত্রিশ, আমি শিক্ষিকা।", null, "I'm thirty, and I'm a teacher."],
    ["আমি বিবাহিত, আমার দুইটা ছেলেমেয়ে আছে।", null, "I'm married and I have two children."],
    ["আমার গান ভালো লাগে।", null, "I like music."],
  ], questions: [
    ["How old is Mitu?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["হ্যালো! মাফ করো, আমার দেরি হয়ে গেছে।", null, "Hi! Sorry, I'm late."],
    ["অনেক বৃষ্টি হচ্ছে।", null, "It's raining a lot."],
    ["আমি বাসে আছি।", null, "I'm on the bus."],
    ["আমি দশ মিনিটে ক্যাফেতে আসছি।", null, "I'll be at the café in ten minutes."],
    ["আমার খুব খিদে পেয়েছে! পরে দেখা হবে!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["একটু বাজারে যাও।", null, "Please go to the market."],
    ["আমাদের রুটি, দুধ আর ডিম লাগবে।", null, "We need bread, milk and eggs."],
    ["আর এক কেজি টমেটো।", null, "And a kilo of tomatoes."],
    ["মাছ কিনো না, খুব দামি।", null, "Don't buy fish: it's too expensive."],
    ["ধন্যবাদ! সন্ধ্যায় দেখা হবে।", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Chittagong", kind: "A message", lines: [
    ["হ্যালো! আমি এখন চট্টগ্রামে।", null, "Hi! I'm in Chittagong now."],
    ["আমি প্রথমবার এখানে এসেছি, খুব সুন্দর।", null, "This is my first time here, and it's very beautiful."],
    ["কাল আমি জাদুঘরে গিয়েছিলাম।", null, "Yesterday I went to the museum."],
    ["খাবার খুব মজা, আর সস্তা।", null, "The food is very good, and it's cheap."],
    ["কাল বৃষ্টি হবে, তাই আমি হোটেলে থাকবো।", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["তোমার কথা মনে পড়ছে!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["হ্যালো সোনা! আজ কেমন আছো?", null, "Hello, my dear! How are you today?"],
    ["তোমার মা বলেছে তোমার জ্বর।", null, "Your mum says you have a fever."],
    ["চা খাও আর অনেক ঘুমাও।", null, "Drink tea and sleep a lot."],
    ["কাল কাজে যেও না।", null, "Don't go to work tomorrow."],
    ["আমি তোমার জন্য প্রার্থনা করছি।", null, "I'm praying for you."],
    ["তাড়াতাড়ি সুস্থ হয়ে ওঠো! ঈশ্বর তোমার মঙ্গল করুন!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["একদিন রিনা বাজারে গেল।", null, "One day Rina went to the market."],
    ["হঠাৎ ও বললো: \"আমার মানিব্যাগ কোথায়?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["ওর খুব চিন্তা হলো।", null, "She was very worried."],
    ["একটা লোক বললো: \"এটা কি আপনার মানিব্যাগ?\"", null, "A man said: “Is this your wallet?”"],
    ["\"হ্যাঁ! ধন্যবাদ!\" রিনা বললো।", null, "“Yes! Thank you!” said Rina."],
    ["শেষে ও খুশি হলো। \"ঈশ্বরকে ধন্যবাদ!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Rina go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
