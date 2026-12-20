// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Bengali comes from Sanskrit through the old spoken languages of eastern India, and borrows freely from
// Persian, Arabic, Portuguese and English: ধন্য, blessed, and বাদ, saying, give ধন্যবাদ, thank you; জাদু,
// magic, and ঘর, a house, give জাদুঘর, a museum. Once you know the pieces, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Bengali or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Bengali teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'নমস্কার': { en: 'hello; goodbye (Hindu greeting, or neutral)', parts: [['নমঃ', 'nômoh', 'Sanskrit: a bow'], ['কার', null, 'a doing, a making']], note: 'The making of a bow, said with the palms together. The same word as Hindi नमस्कार.' },
  'ধন্যবাদ': { en: 'thank you', parts: [['ধন্য', null, 'blessed, fortunate'], ['বাদ', 'bad', 'Sanskrit: a saying']], note: 'A saying of blessing. In everyday talk many people just smile, or say শুকরিয়া, from Arabic shukr, thanks.' },
  'স্বাগতম': { en: 'welcome', parts: [['সু', 'su', 'Sanskrit: well, good'], ['আগত', 'agoto', 'come, arrived']], note: 'Well come: the very same idea as the English word welcome. The ব is silent, as at the start of most words.' },
  'আসসালামু': { en: 'peace (be upon you): the Muslim greeting', parts: [['as-salāmu', 'assalamu', 'Arabic: the peace'], ['ʿalaykum', 'alaikum', 'Arabic: upon you']], note: 'আসসালামু আলাইকুম, peace be upon you, answered with ওয়ালাইকুম আসসালাম, and upon you peace. Most people in Bangladesh greet this way.' },
  'ইনশাআল্লাহ': { en: 'God willing', parts: [['in', 'in', 'Arabic: if'], ['shāʾa', 'sha', 'Arabic: he wills'], ['Allāh', 'allah', 'Arabic: God']], note: 'Said of anything in the future, even tomorrow\'s tea.' },
  'আলহামদুলিল্লাহ': { en: 'thank God, praise be to God', parts: [['al-ḥamdu', 'alhamdu', 'Arabic: the praise'], ['li-llāh', 'lillah', 'Arabic: to God']], note: 'The answer to কেমন আছেন? for many: আলহামদুলিল্লাহ, ভালো আছি.' },
  'শুক্রবার': { en: 'Friday', parts: [['শুক্র', null, 'Venus'], ['বার', null, 'a day of the week']], note: 'Venus-day, as French vendredi is. In Bangladesh Friday is the weekend, the day of the big midday prayer.' },
  'সোমবার': { en: 'Monday', parts: [['সোম', null, 'the moon'], ['বার', null, 'a day of the week']], note: 'Moon-day, like English Monday.' },
  'রবিবার': { en: 'Sunday', parts: [['রবি', null, 'the sun'], ['বার', null, 'a day of the week']], note: 'Sun-day. রবি is also Tagore\'s first name: রবীন্দ্রনাথ, lord of the sun.' },
  'মঙ্গলবার': { en: 'Tuesday', parts: [['মঙ্গল', null, 'Mars; also: good luck'], ['বার', null, 'a day of the week']], note: 'Mars-day, as French mardi is.' },
  'বুধবার': { en: 'Wednesday', parts: [['বুধ', null, 'Mercury'], ['বার', null, 'a day of the week']], note: 'Mercury-day, as French mercredi is.' },
  'বৃহস্পতিবার': { en: 'Thursday', parts: [['বৃহস্পতি', null, 'Jupiter'], ['বার', null, 'a day of the week']], note: 'Jupiter-day, as French jeudi is.' },
  'শনিবার': { en: 'Saturday', parts: [['শনি', null, 'Saturn'], ['বার', null, 'a day of the week']], note: 'Saturn-day, like English Saturday.' },
  'জাদুঘর': { en: 'a museum', parts: [['জাদু', null, 'Persian: magic'], ['ঘর', null, 'a house, a room']], note: 'A house of magic: that is how the first museums looked to people in the 1800s.' },
  'রান্নাঘর': { en: 'a kitchen', parts: [['রান্না', null, 'cooking'], ['ঘর', null, 'a room, a house']], note: 'The cooking room. শোবার ঘর, the sleeping room, is a bedroom.' },
  'জলখাবার': { en: 'a snack, breakfast', parts: [['জল', null, 'water'], ['খাবার', null, 'food']], note: 'Water and food: something light with your tea.' },
  'বাংলাদেশ': { en: 'Bangladesh', parts: [['বাংলা', null, 'Bengal; Bengali'], ['দেশ', null, 'a country, a land']], note: 'The land of Bengal. বাংলা is both the land and the language.' },
  'পরিবার': { en: 'a family', parts: [['পরি', 'pori', 'Sanskrit: around'], ['বার', 'bar', 'Sanskrit: a covering, a circle']], note: 'The people around you. Not the same বার as the days of the week.' },
  'হাসপাতাল': { en: 'a hospital', parts: [['hospital', 'haspatal', 'English, through Portuguese hospital']], note: 'Bengali gave the English word its own sound long ago. Portuguese also gave Bengali চাবি, a key, and জানালা, a window.' },
  'নিরামিষ': { en: 'vegetarian (food)', parts: [['নির্', 'nir', 'without'], ['আমিষ', null, 'meat or fish']], note: 'Without meat or fish. আমিষ food has them; in Bengal, fish counts.' },
  'নববর্ষ': { en: 'the New Year', parts: [['নব', null, 'new'], ['বর্ষ', null, 'a year']], note: 'পহেলা বৈশাখ, the first of Boishakh in mid April, is the Bengali New Year: শুভ নববর্ষ!' },
  'শুভ': { en: 'good, auspicious', parts: [['শুভ', null, 'Sanskrit: bright, lucky']], note: 'In শুভ নববর্ষ, happy New Year, শুভ সকাল, good morning, and শুভ জন্মদিন, happy birthday.' },
  'দুঃখিত': { en: 'sorry', parts: [['দুঃখ', null, 'sorrow, pain'], ['-ইত', 'ito', '(made, become)']], note: 'Made sorrowful. The ঃ doubles the next sound: dukkhito.' },
  'আড্ডা': { en: 'adda: long, easy talk with friends', parts: [['আড্ডা', null, 'a meeting place, a perch']], note: 'Once a place where people gather; now the gathering itself, over endless cups of tea. Bengalis say it cannot be translated.' },
  'দিদি': { en: 'elder sister (West Bengal, and Hindus)', parts: [['দিদি', null, 'elder sister']], note: 'In Bangladesh most people say আপা or আপু. Both are also said to any woman a little older than you.' },
  'দাদা': { en: 'elder brother (West Bengal); grandfather (Bangladesh)', parts: [['দাদা', null, 'an elder of the family']], note: 'One word, two meanings: in Kolkata দাদা is your big brother; in Dhaka he is your father\'s father, and your big brother is ভাইয়া.' },
  'পরশু': { en: 'the day after tomorrow; the day before yesterday', parts: [['পর', null, 'after, other'], ['-শু', 'shu', '(a day)']], note: 'Like কাল, which is both tomorrow and yesterday, পরশু looks both ways: the tense of the verb tells you which.' },
  'মিষ্টি': { en: 'sweet; a sweet', parts: [['মিষ্ট', null, 'Sanskrit: sweet']], note: 'Bengal is famous for its sweets: রসগোল্লা, সন্দেশ, মিষ্টি দই. A sweet voice is মিষ্টি too.' },
  'ভালোবাসি': { en: 'I love', parts: [['ভালো', null, 'good, well'], ['বাসি', null, 'I feel, I hold']], note: 'To feel good towards: ভালোবাসা, love. Not the same as ভালো লাগে, I like.' },
};

// Word families: one piece, many words. Shown on the Words page.
window.ROOTS = [
  { root: 'বার', en: 'a day of the week', words: [['সোমবার', null, 'Monday: moon-day'], ['মঙ্গলবার', null, 'Tuesday: Mars-day'], ['শুক্রবার', null, 'Friday: Venus-day'], ['রবিবার', null, 'Sunday: sun-day']] },
  { root: 'ঘর', en: 'a room, a house', words: [['ঘর', null, 'a room, a house'], ['রান্নাঘর', null, 'a kitchen: the cooking room'], ['জাদুঘর', null, 'a museum: a house of magic'], ['ডাকঘর', null, 'a post office: the post house']] },
  { root: 'দার', en: 'Persian: one who has, one who keeps', words: [['দোকানদার', null, 'a shopkeeper: shop-keeper'], ['চৌকিদার', null, 'a watchman: post-keeper'], ['জমিদার', null, 'a landlord: land-holder']] },
  { root: 'ওয়ালা', en: 'the one with, the one who does', words: [['রিকশাওয়ালা', null, 'a rickshaw puller'], ['চাওয়ালা', null, 'a tea seller'], ['ফেরিওয়ালা', null, 'a street seller']] },
  { root: 'শুভ', en: 'good, auspicious', words: [['শুভ সকাল', null, 'good morning'], ['শুভ নববর্ষ', null, 'happy New Year'], ['শুভ জন্মদিন', null, 'happy birthday']] },
  { root: 'আলয়', en: 'a house, a home (Sanskrit)', words: [['বিদ্যালয়', null, 'a school: a house of learning'], ['হিমালয়', null, 'the Himalaya: the house of snow'], ['দেবালয়', null, 'a temple: a house of the gods']] },
  { root: 'দেশ', en: 'a country, a land', words: [['বাংলাদেশ', null, 'Bangladesh: the land of Bengal'], ['বিদেশ', null, 'abroad: another land'], ['বিদেশি', null, 'a foreigner']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
