// The Bengali script (Bangla), for the Letters tab. It is written left to right, hanging from a line
// along the top, like Devanagari, its cousin. Each consonant letter carries a hidden vowel, ô (ক is kô);
// any other vowel after a consonant is a sign around it: কা ka, কি ki, কু ku, কে ke. A vowel at the start
// of a word or syllable has its own letter (আ, ই, উ…). Some signs are written before the letter they
// follow (ি, ে), and ো wraps around it. The Hidden vowel page shows when the hidden ô is said.
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Bengali voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'breath', 'curl', 'dot', 'join' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letters 1 · ô, a, i, u',
        items: [
          S('vowel', 'অ', 'অ', 'ô', 'অ is ô, the vowel of law, or of British hot, with rounded lips. Every consonant letter already carries it, so after a consonant it has no sign', ex('অনেক', 'many, a lot')),
          S('vowel', 'আ া', 'আ', 'a', 'আ is a, as in father. After a consonant it is the sign া, a standing line: কা ka', ex('আম', 'a mango')),
          S('vowel', 'ই ি', 'ই', 'i', 'ই is i, as in machine, but short. Its sign ি is written before the consonant but said after it: কি ki', ex('দিন', 'a day')),
          S('vowel', 'ঈ ী', 'ঈ', 'i', 'ঈ is said just like ই: Bengali once had a long i, and still writes it. Its sign ী comes after the consonant: নদী nodi, a river', ex('নদী', 'a river')),
          S('vowel', 'উ ু', 'উ', 'u', 'উ is u, as in put. Its sign ু hangs below: কু ku', ex('তুমি', 'you, to a friend')),
          S('vowel', 'ঊ ূ', 'ঊ', 'u', 'ঊ is said just like উ. Its sign ূ hangs below, with a loop: দূর dur, far', ex('দূর', 'far')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 2 · e, o, oi, ou and the nose',
        items: [
          S('vowel', 'এ ে', 'এ', 'e', 'এ is e as in pet, and often æ, the a of cat. Its sign ে is written before the consonant: কে ke, who', ex('এক', 'one')),
          S('vowel', 'ও ো', 'ও', 'o', 'ও is o, as in go but short. Its sign ো wraps around the consonant, ে before it and া after: কো ko', ex('বোন', 'a sister')),
          S('vowel', 'ঐ ৈ', 'ঐ', 'oi', 'ঐ is oi, as in boil. Its sign ৈ is written before the consonant: তৈরি toiri, ready', ex('তৈরি', 'ready, made')),
          S('vowel', 'ঔ ৌ', 'ঔ', 'ou', 'ঔ is ou, an o gliding to u. Its sign ৌ wraps around the consonant: মৌ mou, honey', ex('মৌমাছি', 'a bee')),
          S('mark', 'ঁ', 'চন্দ্রবিন্দু', 'ⁿ', 'The moon-dot ঁ sends the vowel through the nose: চাঁদ chaⁿd, the moon. No n is said', ex('চাঁদ', 'the moon')),
          S('vowel', 'ঋ ৃ', 'ঋ', 'ri', 'ঋ is said ri. Its sign ৃ hangs below: বৃষ্টি brishTi, rain', ex('বৃষ্টি', 'rain')),
        ],
      },
      {
        key: 'cons1', title: 'Letters 3 · First consonants',
        items: [
          S('cons', 'ক', 'ক', 'k', 'ক is k, without the puff of air English puts after it. On its own it is kô', ex('কাল', 'tomorrow; yesterday')),
          S('cons', 'গ', 'গ', 'g', 'গ is g, as in go', ex('গান', 'a song')),
          S('cons', 'চ', 'চ', 'ch', 'চ is ch, as in church, but without a puff of air', ex('চা', 'tea')),
          S('cons', 'জ', 'জ', 'j', 'জ is j, as in jam', ex('জল', 'water')),
          S('cons', 'ত', 'ত', 't', 'ত is t with the tongue against the back of the top teeth, softer than English t', ex('তিন', 'three')),
          S('cons', 'দ', 'দ', 'd', 'দ is d with the tongue against the back of the top teeth', ex('দাম', 'a price')),
          S('cons', 'ন', 'ন', 'n', 'ন is n', ex('নাম', 'a name')),
          S('cons', 'ম', 'ম', 'm', 'ম is m', ex('মা', 'mother')),
        ],
      },
      {
        key: 'cons2', title: 'Letters 4 · More consonants',
        items: [
          S('cons', 'প', 'প', 'p', 'প is p, without a puff of air', ex('পানি', 'water (in Bangladesh)')),
          S('cons', 'ব', 'ব', 'b', 'ব is b. Bengali has no v: words from English with v are said with bh or b', ex('বাড়ি', 'a house, home')),
          S('cons', 'র', 'র', 'r', 'র is a light r, a single tap of the tongue', ex('রাত', 'night')),
          S('cons', 'ল', 'ল', 'l', 'ল is l', ex('লাল', 'red')),
          S('cons', 'স', 'স', 'sh', 'স is sh, as in shop. Before t, th, n, r or l it is s: রাস্তা rasta, a road', ex('সাত', 'seven')),
          S('cons', 'শ', 'শ', 'sh', 'শ is sh too: the same sound as স', ex('শহর', 'a city')),
          S('cons', 'ষ', 'ষ', 'sh', 'ষ is sh as well: three letters, one sound. It is mostly in words from Sanskrit', ex('ষাট', 'sixty')),
          S('cons', 'হ', 'হ', 'h', 'হ is h', ex('হাত', 'a hand')),
        ],
      },
      {
        key: 'breath', title: 'Letters 5 · With a puff of air',
        items: [
          S('breath', 'খ', 'খ', 'kh', 'খ is k with a puff of air, like the k of kite said strongly', ex('খাবার', 'food')),
          S('breath', 'ঘ', 'ঘ', 'gh', 'ঘ is g with a breath after it', ex('ঘর', 'a room')),
          S('breath', 'ছ', 'ছ', 'chh', 'ছ is ch with a puff of air', ex('ছয়', 'six')),
          S('breath', 'ঝ', 'ঝ', 'jh', 'ঝ is j with a breath after it', ex('ঝাল', 'hot, spicy')),
          S('breath', 'থ', 'থ', 'th', 'থ is the soft t of ত with a puff of air. Never the th of think', ex('থাকা', 'to stay, to be')),
          S('breath', 'ধ', 'ধ', 'dh', 'ধ is the soft d of দ with a breath after it', ex('ধন্যবাদ', 'thank you')),
          S('breath', 'ফ', 'ফ', 'f', 'ফ is p with a puff of air, and today most people say it f, as in fan', ex('ফোন', 'a phone')),
          S('breath', 'ভ', 'ভ', 'bh', 'ভ is b with a breath after it', ex('ভাত', 'cooked rice')),
        ],
      },
      {
        key: 'curl', title: 'Letters 6 · Tongue curled back',
        items: [
          S('curl', 'ট', 'ট', 'T', 'ট is a t with the tongue curled back to the roof of the mouth. The guide writes it T', ex('টাকা', 'money, taka')),
          S('curl', 'ঠ', 'ঠ', 'Th', 'ঠ is ট with a puff of air', ex('ঠিক', 'right, OK')),
          S('curl', 'ড', 'ড', 'D', 'ড is a d with the tongue curled back. The guide writes it D', ex('ডাক্তার', 'a doctor')),
          S('curl', 'ঢ', 'ঢ', 'Dh', 'ঢ is ড with a breath after it. ঢাকা Dhaka, the capital of Bangladesh', ex('ঢাকা', 'Dhaka')),
          S('curl', 'ণ', 'ণ', 'n', 'ণ is said n, just like ন. It is mostly in words from Sanskrit', ex('গণিত', 'mathematics')),
          S('dot', 'ড়', 'ড়', 'R', 'ড়, ড with a dot below, is a quick flap of the curled-back tongue, like the tt of an American butter. The guide writes it R', ex('বড়', 'big')),
          S('dot', 'ঢ়', 'ঢ়', 'Rh', 'ঢ় is the same flap with a breath after it. It is rare', ex('আষাঢ়', 'Asharh, a month of the rains')),
        ],
      },
      {
        key: 'joins', title: 'Letters 7 · Dots, rings and joined letters',
        items: [
          S('cons', 'য', 'য', 'j', 'য is j, the same sound as জ', ex('যদি', 'if')),
          S('dot', 'য়', 'য়', 'y', 'য়, য with a dot below, is y, mostly between vowels', ex('মেয়ে', 'a girl; a daughter')),
          S('cons', 'ঙ', 'ঙ', 'ng', 'ঙ is ng, as in sing. It never starts a word', ex('রং', 'a colour')),
          S('mark', 'ং', 'অনুস্বার', 'ng', 'The little ring ং is ng too, the commoner way to write it: বাংলা bangla', ex('বাংলা', 'Bengali')),
          S('mark', 'ঃ', 'বিসর্গ', 'h', 'The two dots ঃ, inside a word, double the letter after them: দুঃখ dukkho, sorrow', ex('দুঃখিত', 'sorry')),
          S('cons', 'ৎ', 'খণ্ড ত', 't', 'ৎ is a t with no vowel after it, at the end of a syllable: হঠাৎ hôThat, suddenly', ex('হঠাৎ', 'suddenly')),
          S('mark', '্', 'হসন্ত', 'no ô', 'The hasanta ্ under a letter takes its hidden vowel away, so it joins the next letter. Most joined letters are simply squeezed together: স্ত st, ন্দ nd', ex('আনন্দ', 'joy')),
          S('join', '্য', 'য-ফলা', 'double', 'য-ফলা ্য, a small tail after a letter, doubles that letter inside a word (বাক্য bakko), and at the start makes the vowel æ (ব্যাগ bæg, a bag)', ex('ব্যাগ', 'a bag')),
          S('join', 'ক্ষ', 'ক্ষ', 'kh', 'ক্ষ is k and ষ joined, said kh at the start of a word and kkh inside one', ex('ক্ষমা', 'forgiveness')),
          S('join', '্র', 'র-ফলা', 'r', 'An r after a letter is a small stroke at its foot: প্র pr. An r before a letter is a little hook on top of it: ধর্ম dhôrmo, faith', ex('প্রিয়', 'dear')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
