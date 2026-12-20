// The hidden vowel and the tricky sounds of Bengali, for the Hidden vowel page (Letters › Hidden vowel),
// Listen › Hidden vowel, and Listen › Tricky sounds.
//
// Every Bengali consonant letter carries a vowel that is not written: said ô (the vowel of law), or o
// before an i or u, or not said at all, at the end of most words and in the middle of many. Reading
// Bengali means knowing where it is said. The pages here draw a word syllable by syllable with the
// syllables that have the hidden vowel raised; a word with exactly one goes into the ear drill, which
// asks where it is.
//
//   check(word)        a word's syllables, which have the hidden vowel, and where it is (if only one)
//   CHART              words of two and three syllables, by where their one hidden vowel is
//   CONTRASTS          pairs one vowel apart (the hidden ô, or a written o), for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Hidden vowel 1st', 2: 'Hidden vowel 2nd', 3: 'Hidden vowel 3rd', 4: 'Hidden vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'hidden-first', 2: 'hidden-second', 3: 'hidden-third', 4: 'hidden-fourth' };
  const TONE_HOW = { 1: 'the first syllable has the hidden vowel', 2: 'the second syllable has the hidden vowel', 3: 'the third syllable has the hidden vowel', 4: 'the fourth syllable has the hidden vowel' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0980-\u09E3\u09F0-\u09FE]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with the hidden vowel said' : 'with its vowel written'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), every vowel written: said ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, has the hidden vowel, with no letter of its own. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} have the hidden vowel. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'hidden first' },
      { key: '2', label: '2nd', sub: 'hidden second' },
    ],
    rows: {
      '2 syllables': { 1: [W('কথা', null, 'words, talk'), W('সকাল', null, 'morning')], 2: [W('পাগল', null, 'mad, crazy'), W('আদর', null, 'affection')] },
      '3 syllables': { 1: [W('রবিবার', null, 'Sunday'), W('শনিবার', null, 'Saturday')], 2: [] },
    },
  };

  // Words one vowel apart: the hidden ô, or a written o (ো). The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'bon', title: 'বন, বোন', note: 'bôn, a forest: the hidden ô, the vowel of law, lips open and round. bon, a sister: the written o, closer, as in go.', words: [W('বন', null, 'a forest'), W('বোন', null, 'a sister')] },
    { key: 'dosh', title: 'দশ, দোষ', note: 'dôsh, ten; dosh, a fault. The same sh: only the vowel tells them apart.', words: [W('দশ', null, 'ten'), W('দোষ', null, 'a fault, blame')] },
    { key: 'pora', title: 'পড়া, পোড়া', note: 'pôRa, to read; poRa, burnt.', words: [W('পড়া', null, 'to read; reading'), W('পোড়া', null, 'burnt')] },
    { key: 'gola', title: 'গলা, গোলা', note: 'gôla, the throat, a voice; gola, a ball, a shell.', words: [W('গলা', null, 'the throat; a voice'), W('গোলা', null, 'a ball, a shell')] },
    { key: 'kal', title: 'কাল, কালো', note: 'kal, tomorrow or yesterday: no vowel at the end. kalo, black: the o is written, so it is said.', words: [W('কাল', null, 'tomorrow; yesterday'), W('কালো', null, 'black')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Hidden vowel page, one card each.
  const CHANGES = [
    { key: 'end', title: 'No vowel at the end', note: 'The hidden vowel is not said at the end of most words: কাল is kal, নাম nam, ঘর ghôr. After two consonants joined together it is said, as o: বন্ধ bôndho, closed; শব্দ shôbdo, a word.',
      words: [W('নাম', null, 'a name'), W('ঘর', null, 'a room, a house'), W('বন্ধ', null, 'closed'), W('শব্দ', null, 'a word')] },
    { key: 'o', title: 'ô, or o before i and u', note: 'At the start of a word the hidden vowel is ô, the vowel of law: কথা kôtha. When the next vowel is i or u, it closes to o: করি kori, I do; নদী nodi, a river; বলুন bolun, please say.',
      words: [W('কথা', null, 'words, talk'), W('করি', null, 'I do'), W('নদী', null, 'a river'), W('বলুন', null, 'please say')] },
    { key: 'mid', title: 'Not said in the middle, either', note: 'Between a vowel and a consonant on one side and a consonant and a vowel on the other, the hidden vowel drops: আমরা is amra, আপনি apni, করতে kôrte.',
      words: [W('আমরা', null, 'we'), W('আপনি', null, 'you (politely)'), W('করতে', null, 'to do'), W('কমলা', null, 'an orange')] },
    { key: 'ae', title: 'এ is often æ', note: 'এ and its sign ে are e as in pet, but in the first syllable, before an a or the hidden vowel, they open to æ, the a of cat: দেখা dækha, to see; এক æk, one; কেমন kæmon, how. ্যা, a letter with য-ফলা and the a sign, is æ too: ব্যাগ bæg, a bag.',
      words: [W('এক', null, 'one'), W('দেখা', null, 'to see'), W('কেমন', null, 'how'), W('ব্যাগ', null, 'a bag')] },
    { key: 'sh', title: 'স, শ and ষ are all sh', note: 'Bengali has three letters for one sound, sh: সাত shat, seven; শহর shôhor, a city. Before t, th, n, r or l it is s: রাস্তা rasta, a road; শ্রী sri.',
      words: [W('সাত', null, 'seven'), W('শহর', null, 'a city'), W('রাস্তা', null, 'a road'), W('ষাট', null, 'sixty')] },
    { key: 'double', title: 'A small য or ব doubles the letter', note: 'য-ফলা (্য) and ব-ফলা (্ব) under a letter are not said themselves: inside a word they double the letter before them (বাক্য bakko, a sentence; বিশ্বাস bishshash, faith), and at the start of a word ব-ফলা is silent (স্বাগত shagoto, welcome).',
      words: [W('বাক্য', null, 'a sentence'), W('বিশ্বাস', null, 'faith, trust'), W('ধন্যবাদ', null, 'thank you'), W('স্বাগত', null, 'welcome')] },
    { key: 'puff', title: 'h after a letter is a puff of air', note: 'kh, gh, chh, jh, th, dh and bh are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. th is never the th of think. ফ, written f here, is said f by most people today, ph by some.',
      words: [W('খাবার', null, 'food'), W('ঘর', null, 'a room'), W('ভাত', null, 'cooked rice'), W('ফোন', null, 'a phone')] },
    { key: 'curl', title: 'Two kinds of t and d', note: 'ত and দ (t, d) touch the back of the top teeth. ট and ড (T, D) curl the tongue back to the roof of the mouth: the guide writes them as capitals.',
      words: [W('তুমি', null, 'you (to a friend)'), W('টাকা', null, 'money, taka'), W('দাম', null, 'a price'), W('ডাক্তার', null, 'a doctor')] },
    { key: 'flap', title: 'ড় and ঢ়: a flap', note: 'With a dot below, ড and ঢ are a quick flap of the curled-back tongue, like the tt of an American butter: বড় boRo, big; পড়া pôRa, to read.',
      words: [W('বড়', null, 'big'), W('পড়া', null, 'to read'), W('বাড়ি', null, 'a house, home'), W('গাড়ি', null, 'a car')] },
    { key: 'nasal', title: 'Vowels through the nose', note: 'The moon-dot ঁ sends the vowel through the nose: চাঁদ chaⁿd, the moon; পাঁচ paⁿch, five. There is no n: just let the vowel ring in the nose. ং, a small circle, is a plain ng: বাংলা bangla.',
      words: [W('চাঁদ', null, 'the moon'), W('পাঁচ', null, 'five'), W('হ্যাঁ', null, 'yes'), W('বাংলা', null, 'Bengali')] },
    { key: 'j', title: 'জ and য are both j', note: 'Two letters, one sound: জল jôl, water; যদি jodi, if. With a dot below, য় is y, mostly between vowels: মেয়ে meye, a girl.',
      words: [W('জল', null, 'water'), W('যদি', null, 'if'), W('যাবো', null, 'I will go'), W('মেয়ে', null, 'a girl; a daughter')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kal', kind: 'breath', title: 'কাল or খাল', words: [W('কাল', null, 'tomorrow; yesterday'), W('খাল', null, 'a canal')] },
    { key: 'bat', kind: 'breath', title: 'বাত or ভাত', words: [W('বাত', null, 'rheumatism'), W('ভাত', null, 'cooked rice')] },
    { key: 'dan', kind: 'breath', title: 'দান or ধান', words: [W('দান', null, 'a gift, charity'), W('ধান', null, 'rice in the field')] },
    { key: 'tan', kind: 'curl', title: 'তান or টান', words: [W('তান', null, 'a melody'), W('টান', null, 'a pull')] },
    { key: 'bon', kind: 'hidden', title: 'বন or বোন', words: [W('বন', null, 'a forest'), W('বোন', null, 'a sister')] },
    { key: 'dosh', kind: 'hidden', title: 'দশ or দোষ', words: [W('দশ', null, 'ten'), W('দোষ', null, 'a fault')] },
    { key: 'kada', kind: 'nasal', title: 'কাদা or কাঁদা', words: [W('কাদা', null, 'mud'), W('কাঁদা', null, 'to cry')] },
    { key: 'badha', kind: 'nasal', title: 'বাধা or বাঁধা', words: [W('বাধা', null, 'an obstacle'), W('বাঁধা', null, 'tied')] },
    { key: 'pora', kind: 'flap', title: 'পড়া or পরা', words: [W('পড়া', null, 'to read'), W('পরা', null, 'to wear')] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't d or T D', hidden: 'ô or o', nasal: 'nasal or not', flap: 'R or r' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Hidden vowel' : 'Written vowel';
    return longs ? `${longs} hidden` : 'All written';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
