// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Bengali, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['নমস্কার! আপনি ভালো আছেন?', 'Hello! Are you well?'], ['আমার নাম সাকিব।', 'My name is Sakib.'], ['ধন্যবাদ, আমিও ভালো আছি।', "Thanks, I'm fine too."], ['শুভ রাত্রি, মা।', 'Good night, mum.']),
  S('getting-by', ['আমি বাংলা জানি না।', "I don't know Bengali."], ['আপনি কি বুঝেছেন?', 'Did you understand?'], ['আবার আস্তে বলুন।', 'Say it again slowly, please.'], ['আমি জানি না এটা কী।', "I don't know what this is."]),
  S('numbers', ['আমার বয়স বিশ।', "I'm twenty."], ['তিন আর চার, সাত।', 'Three and four, seven.'], ['একশো এক।', 'A hundred and one.'], ['কয়টা? পাঁচটা?', 'How many? Five?']),
  S('money', ['এটা খুব সস্তা।', "This is very cheap."], ['আমার কাছে কার্ড নেই।', "I don't have a card on me."], ['দশ টাকা কম করুন।', 'Make it ten taka less, please.'], ['ব্যাগ লাগবে?', 'Do you need a bag?']),
  S('want-have-can', ['আমি কফি চাই।', 'I want coffee.'], ['তোমার সময় আছে?', 'Do you have time?'], ['আমি আজ পারবো না।', "I can't today."], ['আমার চা ভালো লাগে।', 'I like tea.']),
  S('question-words', ['উনি কোথায়?', 'Where is he?'], ['এটা কখন?', 'When is it?'], ['তুমি কেন যাচ্ছো?', 'Why are you going?'], ['কে আসছে?', "Who's coming?"]),
  S('cafe', ['দুই কাপ চা দিন।', 'Two cups of tea, please.'], ['চিনি ছাড়া কফি।', 'Coffee without sugar.'], ['পানি ঠান্ডা না।', "The water isn't cold."], ['মেনুটা খুব ভালো।', 'The menu is very good.']),
  S('food', ['আমি ভাত খাই না।', "I don't eat rice."], ['মাছটা খুব ভালো।', 'The fish is very good.'], ['আর একটু ডাল দিন।', 'A little more dal, please.'], ['আমার মিষ্টি ভালো লাগে।', 'I like sweets.']),
  S('market', ['এটা কত?', 'How much is this?'], ['লাল রং আছে?', 'Is there red?'], ['আমি ওটা নেবো।', "I'll take that one."], ['দোকান কাল বন্ধ।', 'The shop is closed tomorrow.']),
  S('directions', ['মসজিদ কাছেই।', 'The mosque is nearby.'], ['ডান দিকে যান, তারপর সোজা।', 'Go right, then straight on.'], ['স্টেশন অনেক দূরে।', 'The station is very far.'], ['ওখানে না, এখানে।', 'Not there: here.']),
  S('transport', ['এই বাস ঢাকায় যায়?', 'Does this bus go to Dhaka?'], ['ট্রেন কয়টায় আসবে?', 'What time will the train come?'], ['রিকশায় দশ মিনিট।', 'Ten minutes by rickshaw.'], ['এখানে থামুন, ভাই।', 'Stop here, brother.']),
  S('airport', ['আমার ফ্লাইট কাল।', 'My flight is tomorrow.'], ['আমি দুই সপ্তাহ থাকবো।', "I'll stay two weeks."], ['আমার ব্যাগ কোথায়?', 'Where is my bag?'], ['আমি কাজে এসেছি, বেড়াতে না।', "I'm here for work, not to travel."]),
  S('hotel', ['রুমটা খুব ছোট।', 'The room is very small.'], ['চাবি কোথায়?', 'Where is the key?'], ['গরম পানি আছে?', 'Is there hot water?'], ['আমি দুই রাত থাকবো।', "I'll stay two nights."]),
  S('about-you', ['আমি ঢাকায় থাকি।', 'I live in Dhaka.'], ['আপনি কি ছাত্র?', 'Are you a student?'], ['আমি বাংলা শিখতে চাই।', 'I want to learn Bengali.'], ['আমার রান্না ভালো লাগে।', 'I like cooking.']),
  S('family', ['আমার বাবা ডাক্তার।', 'My father is a doctor.'], ['আমার কোনো বোন নেই।', "I don't have any sisters."], ['ও আমার ভাই।', "He's my brother."], ['আমার ছেলে ছোট।', 'My son is little.']),
  S('free-time', ['আমি প্রতিদিন হাঁটতে যাই।', 'I go walking every day.'], ['তুমি গিটার বাজাও?', 'Do you play the guitar?'], ['আমার ক্রিকেট ভালো লাগে না।', "I don't like cricket."], ['চলো গান শুনি।', "Let's listen to some music."]),
  S('days', ['আজ শুক্রবার।', "Today is Friday."], ['কাল সোমবার না।', "Tomorrow isn't Monday."], ['আমি সকালে কাজ করি।', 'I work in the morning.'], ['পরশু দেখা হবে।', 'See you the day after tomorrow.']),
  S('telling-time', ['এখন দুইটা বাজে।', "It's two o'clock now."], ['ট্রেন সাড়ে চারটায়।', 'The train is at half past four.'], ['আমি দশ মিনিটে আসছি।', "I'm coming in ten minutes."], ['দেরি হয়ে গেছে, চলো।', "It's late, let's go."]),
  S('weather', ['আজ খুব ঠান্ডা।', "It's very cold today."], ['কাল বৃষ্টি হবে।', 'It will rain tomorrow.'], ['এখন রোদ নেই।', "There's no sun now."], ['শীত আমার ভালো লাগে।', 'I like winter.']),
  S('feelings', ['তুমি কি ক্লান্ত?', 'Are you tired?'], ['আমি আজ খুশি না।', "I'm not happy today."], ['আমার খুব ভয় লাগছে।', "I'm very scared."], ['চিন্তা কোরো না, সব ঠিক আছে।', "Don't worry, everything's fine."]),
  S('health', ['আমার পেট ব্যথা নেই।', "I don't have a stomach ache."], ['ডাক্তার কোথায়?', 'Where is the doctor?'], ['আমাকে হাসপাতালে যেতে হবে।', 'I have to go to the hospital.'], ['তোমার জ্বর আছে?', 'Do you have a fever?']),
  S('phone', ['আমার ফোন নম্বর লেখো।', 'Write down my phone number.'], ['আমি পরে মেসেজ পাঠাবো।', "I'll send a message later."], ['তোমার আওয়াজ শুনতে পাচ্ছি না।', "I can't hear your voice."], ['কে বলছেন? সাকিব?', "Who's speaking? Sakib?"]),
  S('city', ['জাদুঘর কোথায়?', 'Where is the museum?'], ['এই শহর খুব সুন্দর।', 'This city is very beautiful.'], ['বাজার কাছেই।', 'The market is nearby.'], ['এখানে ছবি তুলবেন না।', "Please don't take photos here."]),
  S('faith', ['আমার মা ঈশ্বরে বিশ্বাস করেন।', 'My mother believes in God.'], ['কাল বড়দিন, তাই না?', 'Tomorrow is Christmas, isn\'t it?'], ['মন্দিরটা খুব সুন্দর।', 'The temple is very beautiful.'], ['সবার জন্য শান্তি।', 'Peace for everyone.']),
  S('reactions', ['সত্যি? দারুণ!', 'Really? Amazing!'], ['আমার তা মনে হয় না।', "I don't think so."], ['হয়তো পরশু।', 'Maybe the day after tomorrow.'], ['আরে, বাহ!', 'Oh, wow!']),
  S('home', ['রান্নাঘর কোথায়?', 'Where is the kitchen?'], ['খাবার খুব ভালো।', 'The food is very good.'], ['আমার বাড়ি ছোট।', 'My house is small.'], ['চা তৈরি!', 'The tea is ready!']),
  S('problems', ['আমার ব্যাগ হারিয়ে গেছে।', 'My bag has got lost.'], ['পুলিশ ডাকুন!', 'Call the police!'], ['ফোন কাজ করছে না।', "The phone isn't working."], ['এখানে নেটওয়ার্ক নেই।', "There's no signal here."]),
  S('opinions', ['আমার এটা ভালো লাগেনি।', "I didn't like it."], ['আমার মতে এটা ভুল।', 'In my opinion it is wrong.'], ['তুমি ঠিক।', "You're right."], ['এটা খুব জরুরি।', "It's very important."]),
  S('work', ['আমি আটটায় কাজ শুরু করি।', 'I start work at eight.'], ['আজ অনেক কাজ।', "There's a lot of work today."], ['আমার মিটিং দুইটায়।', 'My meeting is at two.'], ['কাল আমি বাসা থেকে কাজ করবো।', "Tomorrow I'll work from home."]),
  S('describing', ['এই রুমটা খুব বড়।', 'This room is very big.'], ['আমার গাড়ি পুরোনো।', 'My car is old.'], ['পানি খুব ঠান্ডা।', 'The water is very cold.'], ['বাংলা সহজ!', 'Bengali is easy!']),
  S('past', ['আমি কাল বাজারে গিয়েছিলাম।', 'Yesterday I went to the market.'], ['আমরা মাছ খেয়েছি।', 'We ate fish.'], ['তুমি কোথায় ছিলে?', 'Where were you?'], ['আমি একটা বই পড়েছি।', "I've read a book."]),
  S('future', ['আমি কাল ফোন করবো।', "I'll call tomorrow."], ['আমরা শনিবার যাবো।', "We'll go on Saturday."], ['তুমি কখন আসবে?', 'When will you come?'], ['আগামী বছর আমি ঢাকায় থাকবো।', "Next year I'll live in Dhaka."]),
  S('doing-now', ['মা কী করছেন?', 'What is mum doing?'], ['আমি গান শুনছি।', "I'm listening to music."], ['বাচ্চারা খেলছে।', 'The children are playing.'], ['আমি তোমাকে খুঁজছি।', "I'm looking for you."]),
  S('comparing', ['এটা ওটার চেয়ে সস্তা।', 'This is cheaper than that.'], ['ঢাকা সবচেয়ে বড়।', 'Dhaka is the biggest.'], ['আমার ভাই আমার চেয়ে লম্বা।', 'My brother is taller than me.'], ['দুইটা একই রকম।', 'The two are the same.']),
  S('connectors', ['আমি ক্লান্ত, কিন্তু খুশি।', "I'm tired, but happy."], ['চা বা কফি?', 'Tea or coffee?'], ['বৃষ্টি হচ্ছে, তাই আমি বাসায়।', "It's raining, so I'm at home."], ['যদি সময় পাই, আসবো।', "If I get time, I'll come."]),
  S('story', ['একদিন একটা ছেলে বাজারে গেল।', 'One day a boy went to the market.'], ['হঠাৎ বৃষ্টি হলো।', 'Suddenly it rained.'], ['শেষে সব ঠিক ছিল।', 'In the end everything was fine.'], ['তারপর সে বাড়ি গেল।', 'Then he went home.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
