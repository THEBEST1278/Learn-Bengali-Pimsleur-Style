// Songs for the Song tab. Only words that are free to use: a chant written for this app, a nursery
// rhyme sung in every Bengali home, two songs of Rabindranath Tagore (died 1941), a song of Lalon Fakir
// (19th century), and two verses of Psalm 23 in the old Bengali Bible. (A modern song needs its writer's
// permission; one without it can still be "words only", with sections: [], teaching its vocabulary while
// the lyrics are read at the source.)
//   sections: lines of th (Bengali), en (meaning), gloss: [English, Bengali] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'hidden',
    title: 'লুকানো অ',
    titleEn: 'The hidden vowel chant',
    artist: 'A chant · written for this app',
    source: '',
    video: '',
    about: 'Every Bengali letter hides a vowel, ô. Sometimes it is said, sometimes it closes to o, sometimes it is not said at all. Say each pair and listen: bôn, a forest, and bon, a sister.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'বন, বোন', en: 'a forest, a sister', gloss: [['a forest', 'বন'], ['a sister', 'বোন']] },
        { th: 'দশ, দোষ', en: 'ten, a fault', gloss: [['ten', 'দশ'], ['a fault', 'দোষ']] },
        { th: 'কথা, করি', en: 'words, I do', gloss: [['words', 'কথা'], ['I do', 'করি']] },
        { th: 'কাল, কালো', en: 'tomorrow, black', gloss: [['tomorrow', 'কাল'], ['black', 'কালো']] },
        { th: 'লুকানো অ, লুকানো অ!', en: 'the hidden ô, the hidden ô!', gloss: [['the hidden', 'লুকানো'], ['ô', 'অ'], ['the hidden', 'লুকানো'], ['ô', 'অ']] },
      ] },
    ],
    words: [
      { id: 'song-forest', en: 'a forest', th: 'বন' },
      { id: 'song-fault', en: 'a fault, blame', th: 'দোষ' },
      { id: 'song-hidden', en: 'hidden', th: 'লুকানো' },
    ],
    more: [
      { id: 'song-black', en: 'black', th: 'কালো' },
    ],
  },
  {
    id: 'chand-mama',
    title: 'আয় আয় চাঁদ মামা',
    titleEn: 'Come, Uncle Moon',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'Every Bengali child knows the moon as মামা, mother\'s brother, the kindest uncle. The child asks him to come and put a টিপ, a little dot, on its forehead, and promises him treats.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'আয় আয় চাঁদ মামা, টিপ দিয়ে যা', en: 'come, come, Uncle Moon, put a dot (on my forehead) as you go', gloss: [['come, come', 'আয় আয়'], ['Uncle Moon', 'চাঁদ মামা'], ['put a dot', 'টিপ দিয়ে'], ['as you go', 'যা']] },
        { th: 'চাঁদের কপালে চাঁদ, টিপ দিয়ে যা', en: 'a moon on the moon\'s forehead: put a dot as you go', gloss: [['a moon', 'চাঁদ'], ['on the moon\'s forehead', 'চাঁদের কপালে'], ['put a dot', 'টিপ দিয়ে'], ['as you go', 'যা']] },
        { th: 'ধান ভানলে কুঁড়ো দেবো', en: 'when we husk the rice, I\'ll give you the bran', gloss: [['when we husk', 'ভানলে'], ['the rice', 'ধান'], ['I\'ll give you', 'দেবো'], ['the bran', 'কুঁড়ো']] },
        { th: 'মাছ কাটলে মুড়ো দেবো', en: 'when we cut the fish, I\'ll give you the head', gloss: [['when we cut', 'কাটলে'], ['the fish', 'মাছ'], ['I\'ll give you', 'দেবো'], ['the head', 'মুড়ো']] },
      ] },
    ],
    words: [
      { id: 'song-moon', en: 'the moon', th: 'চাঁদ' },
      { id: 'song-mama', en: "uncle (mother's brother)", th: 'মামা' },
      { id: 'song-forehead', en: 'on the forehead', th: 'কপালে' },
    ],
    more: [
      { id: 'song-come', en: 'come! (to a child, or a very close friend)', th: 'আয়' },
      { id: 'song-ill-give', en: "I'll give", th: 'দেবো' },
    ],
  },
  {
    id: 'nodi',
    title: 'আমাদের ছোট নদী',
    titleEn: 'Our Little River',
    artist: 'Rabindranath Tagore · Sahaj Path, 1930',
    source: '',
    video: '',
    about: 'From Tagore\'s first reading book for children, still learned by heart in schools across Bengal. A little river winds along; in the dry month of Boishakh the water is knee-deep, and cows and carts cross it.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'আমাদের ছোট নদী চলে বাঁকে বাঁকে', en: 'our little river runs bend after bend', gloss: [['our', 'আমাদের'], ['little', 'ছোট'], ['river', 'নদী'], ['runs', 'চলে'], ['bend after bend', 'বাঁকে বাঁকে']] },
        { th: 'বৈশাখ মাসে তার হাঁটু জল থাকে', en: 'in the month of Boishakh its water is knee-deep', gloss: [['in the month of Boishakh', 'বৈশাখ মাসে'], ['its', 'তার'], ['water', 'জল'], ['is', 'থাকে'], ['knee-deep', 'হাঁটু']] },
        { th: 'পার হয়ে যায় গরু, পার হয় গাড়ি', en: 'the cows cross over, the carts cross', gloss: [['the cows', 'গরু'], ['cross over', 'পার হয়ে যায়'], ['the carts', 'গাড়ি'], ['cross', 'পার হয়']] },
        { th: 'দুই ধার উঁচু তার, ঢালু তার পাড়ি', en: 'its two sides are high, its banks slope down', gloss: [['its', 'তার'], ['two sides', 'দুই ধার'], ['are high', 'উঁচু'], ['its', 'তার'], ['banks', 'পাড়ি'], ['slope down', 'ঢালু']] },
      ] },
    ],
    words: [
      { id: 'song-river', en: 'a river', th: 'নদী' },
      { id: 'song-our', en: 'our', th: 'আমাদের' },
      { id: 'song-cow', en: 'a cow', th: 'গরু' },
    ],
    more: [
      { id: 'song-knee', en: 'a knee', th: 'হাঁটু' },
      { id: 'song-cross', en: 'to cross', th: 'পার হওয়া' },
    ],
  },
  {
    id: 'sonar-bangla',
    title: 'আমার সোনার বাংলা',
    titleEn: 'My Golden Bengal',
    artist: 'Rabindranath Tagore · 1905',
    source: '',
    video: '',
    about: 'Tagore wrote it in 1905, when the British split Bengal in two. Its first lines are the national anthem of Bangladesh, sung by every school and at every match. ও মা, O mother: Bengal itself.',
    sections: [
      { name: 'The anthem', lines: [
        { th: 'আমার সোনার বাংলা, আমি তোমায় ভালোবাসি', en: 'my golden Bengal, I love you', gloss: [['my', 'আমার'], ['golden', 'সোনার'], ['Bengal', 'বাংলা'], ['I', 'আমি'], ['love', 'ভালোবাসি'], ['you', 'তোমায়']] },
        { th: 'চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে', en: 'forever your sky, your air, in my heart', gloss: [['forever', 'চিরদিন'], ['your', 'তোমার'], ['sky', 'আকাশ'], ['air', 'বাতাস'], ['in my heart', 'আমার প্রাণে']] },
        { th: 'ও মা, আমার প্রাণে বাজায় বাঁশি', en: 'O mother, they play the flute in my heart', gloss: [['O mother', 'ও মা'], ['they play', 'বাজায়'], ['the flute', 'বাঁশি'], ['in my heart', 'আমার প্রাণে']] },
      ] },
    ],
    words: [
      { id: 'song-golden', en: 'golden, of gold', th: 'সোনার' },
      { id: 'song-sky', en: 'the sky', th: 'আকাশ' },
      { id: 'song-flute', en: 'a flute', th: 'বাঁশি' },
    ],
    more: [
      { id: 'song-forever', en: 'forever, always', th: 'চিরদিন' },
      { id: 'song-heart', en: 'the heart, life, the soul', th: 'প্রাণ' },
    ],
  },
  {
    id: 'lalon',
    title: 'খাঁচার ভিতর অচিন পাখি',
    titleEn: 'The Unknown Bird in the Cage',
    artist: 'Lalon Fakir · 19th century',
    source: '',
    video: '',
    about: 'Lalon, a mystic singer from Kushtia, sang of the soul as a bird no one can see, flying in and out of the cage of the body. His songs are sung by Bauls, wandering minstrels, to this day. His Bengali is a village Bengali: কেমনে for কীভাবে, how.',
    sections: [
      { name: 'The opening', lines: [
        { th: 'খাঁচার ভিতর অচিন পাখি কেমনে আসে যায়', en: 'the unknown bird inside the cage: how does it come and go?', gloss: [['the unknown', 'অচিন'], ['bird', 'পাখি'], ['inside', 'ভিতর'], ['the cage', 'খাঁচার'], ['how', 'কেমনে'], ['does it come and go', 'আসে যায়']] },
        { th: 'ধরতে পারলে মনোবেড়ি দিতাম পাখির পায়', en: "if I could catch it, I'd put the fetters of my mind on the bird's feet", gloss: [['if I could catch it', 'ধরতে পারলে'], ["I'd put", 'দিতাম'], ['the fetters of my mind', 'মনোবেড়ি'], ["on the bird's feet", 'পাখির পায়']] },
      ] },
    ],
    words: [
      { id: 'song-bird', en: 'a bird', th: 'পাখি' },
      { id: 'song-cage', en: 'a cage', th: 'খাঁচা' },
      { id: 'song-inside', en: 'inside', th: 'ভিতর' },
    ],
    more: [
      { id: 'song-unknown', en: 'unknown, a stranger (old, poetic)', th: 'অচিন' },
      { id: 'song-catch', en: 'to catch, to hold', th: 'ধরা' },
    ],
  },
  {
    id: 'psalm',
    title: 'গীতসংহিতা ২৩',
    titleEn: 'Psalm 23',
    artist: 'The Bengali Bible · old version',
    source: '',
    video: '',
    about: 'The Lord is my shepherd, in the old Bengali Bible. Its Bengali is the formal written style, সাধু ভাষা: হইবে for হবে, will be. Read slowly, and let each phrase rest.',
    sections: [
      { name: 'Verses 1 and 2', lines: [
        { th: 'সদাপ্রভু আমার পালক', en: 'the Lord is my shepherd', gloss: [['the Lord', 'সদাপ্রভু'], ['my', 'আমার'], ['shepherd', 'পালক']] },
        { th: 'আমার অভাব হইবে না', en: 'I shall not want', gloss: [['I', 'আমার'], ['shall not', 'হইবে না'], ['want', 'অভাব']] },
        { th: 'তিনি আমাকে তৃণভূষিত চরাণীতে শয়ন করান', en: 'he makes me lie down in green pastures', gloss: [['he', 'তিনি'], ['makes lie down', 'শয়ন করান'], ['me', 'আমাকে'], ['green, grassy', 'তৃণভূষিত'], ['pastures', 'চরাণীতে']] },
        { th: 'তিনি আমাকে বিশ্রামজলের ধারে ধারে চালান', en: 'he leads me beside the waters of rest', gloss: [['he', 'তিনি'], ['leads', 'চালান'], ['me', 'আমাকে'], ['beside', 'ধারে ধারে'], ['the waters of rest', 'বিশ্রামজলের']] },
      ] },
    ],
    words: [
      { id: 'song-shepherd', en: 'a shepherd, a keeper', th: 'পালক' },
      { id: 'song-the-lord', en: 'the Lord (in the Bible)', th: 'সদাপ্রভু' },
      { id: 'song-want', en: 'a lack, want', th: 'অভাব' },
    ],
    more: [
      { id: 'song-he-polite', en: 'he, she (with respect)', th: 'তিনি' },
      { id: 'song-he-leads', en: 'he leads, he drives', th: 'চালান' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
