// The language this app teaches. Everything the engine (app.js) needs to know about Bengali is here.
//
// The pronunciation guide is made here from the Bengali script, so there is nothing to keep in step by hand:
//   ô is the vowel of law or of British hot, said with rounded lips; o is the o of go, but short;
//   æ is the a of cat; a is the a of father; e, i, u as in pet, machine, put (Bengali has no long vowels);
//   h after a consonant is a puff of air: kh, gh, chh, jh, th, dh, bh (th is never the th of think);
//   a capital is said with the tongue curled back: T, Th, D, Dh, R, Rh;
//   ⁿ makes the vowel before it nasal, said partly through the nose: paⁿch, five.
// Every consonant letter carries a hidden vowel, said ô (কথা kôtha) or o (করি kori, before an i or u),
// not said at all at the end of most words (কাল kal) or between a vowel-consonant and a consonant-vowel
// (আমরা amra, করতে kôrte). A few words break the rules; they are in SAID.
(function () {
  const HASANTA = '\u09CD', NUKTA = '\u09BC', ANUSVARA = '\u0982', CANDRA = '\u0981', VISARGA = '\u0983';
  const E = '\u09C7', AA = '\u09BE', AU = '\u09D7';
  const CONS = {
    'ক': 'k', 'খ': 'kh', 'গ': 'g', 'ঘ': 'gh', 'ঙ': 'ng',
    'চ': 'ch', 'ছ': 'chh', 'জ': 'j', 'ঝ': 'jh', 'ঞ': 'n',
    'ট': 'T', 'ঠ': 'Th', 'ড': 'D', 'ঢ': 'Dh', 'ণ': 'n',
    'ত': 't', 'থ': 'th', 'দ': 'd', 'ধ': 'dh', 'ন': 'n',
    'প': 'p', 'ফ': 'f', 'ব': 'b', 'ভ': 'bh', 'ম': 'm',
    'য': 'j', 'র': 'r', 'ল': 'l', 'শ': 'sh', 'ষ': 'sh', 'স': 'sh', 'হ': 'h', 'ৎ': 't',
  };
  // With the dot below: the flapped ড় ঢ়, and য় (y).
  const NUKTA_CONS = { 'ড': 'R', 'ঢ': 'Rh', 'য': 'y' };
  const VOWEL = { 'অ': 'ô', 'আ': 'a', 'ই': 'i', 'ঈ': 'i', 'উ': 'u', 'ঊ': 'u', 'ঋ': 'ri', 'এ': 'e', 'ঐ': 'oi', 'ও': 'o', 'ঔ': 'ou' };
  const MATRA = { '\u09BE': 'a', '\u09BF': 'i', '\u09C0': 'i', '\u09C1': 'u', '\u09C2': 'u', '\u09C3': 'ri', '\u09C7': 'e', '\u09C8': 'oi' };
  // স is s before a dental, r or l, and in English words before ট (রাস্তা rasta, স্টেশন sTeshon); elsewhere sh.
  const S_BEFORE = new Set(['ত', 'থ', 'ন', 'র', 'ল', 'ট']);
  // Words not said the way the rules say, written as said (key: the word; value: the guide).
  const SAID = {
    'এক': 'æk', 'একশো': 'æksho', 'ছয়': 'chhoy', 'নয়': 'noy', 'কত': 'koto', 'যত': 'joto', 'তত': 'toto',
    'বড়': 'boRo', 'ছোট': 'chhoTo', 'মন': 'mon', 'হয়': 'hoy', 'কলকাতা': 'kolkata', 'সবজি': 'shobji', 'স্বাগত': 'shagoto', 'কেন': 'kæno', 'দেহ': 'deho', 'স্কুল': 'iskul', 'শহরে': 'shôhore', 'প্রিয়': 'priyo', 'বাস': 'bas',
    'আসসালামু': 'assalamu', 'আসসালাম': 'assalam', 'সহ': 'shoho', 'মাংস': 'mangsho', 'নগদে': 'nôgode', 'বাহ': 'bah',
    'জাদুঘরে': 'jadughore', 'স্বাগতম': 'shagotom', 'হওয়ার': 'hôwar', 'শারদীয়': 'sharodiyo', 'ধারণা': 'dharona',
    'মানিব্যাগ': 'manibæg', 'নয়টায়': 'noyTay', 'কক্সবাজার': 'koksbajar', 'সিঙ্গারা': 'singara', 'গত': 'gôto', 'বিশ্রামজলের': 'bishramjoler', 'হয়ে': 'hoye', 'শুভ': 'shubho', 'দেবালয়': 'debaloy',
    'হয়েছিল': 'hôyechhilo', 'ছিল': 'chhilo', 'এখনো': 'ækhono', 'প্রথমে': 'prôthome', 'এরপর': 'erpor', 'দুজনের': 'dujoner',
    // English words, said much as in English
    'স্টেশন': 'sTeshon', 'স্টেশনে': 'sTeshone', 'রেলস্টেশন': 'relsTeshon', 'বাসস্ট্যান্ড': 'basTænD', 'বাসে': 'base',
    'অ্যাম্বুলেন্স': 'æmbulens', 'পোস্ট': 'posT', 'কার্ড': 'karD', 'পাসপোর্ট': 'pasporT', 'পার্ক': 'park',
    'প্ল্যাটফর্ম': 'plæTform', 'চার্জ': 'charj', 'কারেন্ট': 'karenT', 'নেটওয়ার্ক': 'neTwark', 'পাসওয়ার্ড': 'paswarD',
    'ওয়াইফাই': 'waifai', 'লিফট': 'lifT', 'বস': 'bos', 'পার্সেল': 'parsel', 'সিম': 'sim', 'সিনেমা': 'sinema',
    'সাইজ': 'saij', 'মেসেজ': 'mesej', 'অফিস': 'ofis', 'অফিসে': 'ofise', 'এসি': 'esi', 'ফার্মেসি': 'farmesi', 'ডলার': 'Dolar', 'আলাইকুম': 'alaikum', 'ওয়ালাইকুম': 'walaikum',
  };
  const NFD = s => s.normalize('NFD');
  const isCons = c => c in CONS;

  // A word as a list of sounds: consonants and vowels, each with the Bengali it comes from.
  //   { t: 'C', r: 'k', src, base, dbl } · { t: 'V', r: 'a', inherent, nasal, src }
  function segments(w) {
    const ch = [...NFD(w)], out = [];
    let doubleNext = false;
    for (let i = 0; i < ch.length; i++) {
      const c = ch[i];
      if (isCons(c)) {
        let r = CONS[c], src = c;
        if (ch[i + 1] === NUKTA) { r = NUKTA_CONS[c] || r; src += NUKTA; i++; }
        const prev = out[out.length - 1];
        const inCluster = prev && prev.t === 'C' && prev.src.endsWith(HASANTA);
        // য-ফলা and ব-ফলা: not a sound of their own; they double the consonant before them inside a word
        // (বাক্য bakko, বিশ্বাস bishshash) and are silent at the start (স্বাগত shagoto); য-ফলা there makes
        // the vowel æ (ব্যাংক bængk).
        if (inCluster && (c === 'য' && r === 'j' && prev.base !== 'র' || c === 'ব' && !/^[মর]/.test(prev.base))) {
          prev.src += c;
          prev.phala = c;
        } else if (inCluster && c === 'ষ' && prev.base === 'ক') {          // ক্ষ: kh, doubled inside a word
          prev.src += c; prev.r = 'kh'; prev.phala = 'ক্ষ';
        } else if (inCluster && c === 'ঞ' && prev.base === 'জ') {          // জ্ঞ: g, with æ after it
          prev.src += c; prev.r = 'g'; prev.phala = 'য';
        } else {
          if (inCluster && prev.base === 'স' && S_BEFORE.has(c)) prev.r = 's';
          out.push({ t: 'C', r, src, base: c, dbl: doubleNext });
          doubleNext = false;
        }
        const n = ch[i + 1];
        const last = out[out.length - 1];
        if (n === HASANTA) { last.src += HASANTA; i++; }
        else if (n === E && ch[i + 2] === AA) { out.push({ t: 'V', r: 'o', src: E + AA }); i += 2; }
        else if (n === E && ch[i + 2] === AU) { out.push({ t: 'V', r: 'ou', src: E + AU }); i += 2; }
        else if (n in MATRA) { out.push({ t: 'V', r: MATRA[n], src: n }); i++; }
        else if (c !== 'ৎ') out.push({ t: 'V', r: 'ô', inherent: true, src: '' });
      } else if (c === 'অ' && ch[i + 1] === HASANTA && ch[i + 2] === 'য' && ch[i + 3] === AA) {  // অ্যা: æ
        out.push({ t: 'V', r: 'æ', src: c + HASANTA + 'য' + AA, initial: true }); i += 3;
      } else if (c in VOWEL) out.push({ t: 'V', r: VOWEL[c], src: c, initial: true, inherent: c === 'অ' });
      else if (c === CANDRA) {
        const v = [...out].reverse().find(s => s.t === 'V');
        if (v) { v.nasal = true; v.src += c; }
      } else if (c === ANUSVARA) out.push({ t: 'C', r: 'ng', src: c, base: c });
      else if (c === VISARGA) {
        if (i === ch.length - 1) out.push({ t: 'C', r: 'h', src: c, base: c });
        else { doubleNext = true; const v = [...out].reverse().find(s => s.t === 'V'); if (v) v.src += c; }
      } else if (c === '-') out.push({ t: '-', r: '-', src: '-' });
    }
    const V = out.filter(s => s.t === 'V');
    const live = s => s && s.t === 'V' && !s.gone;
    const solo = s => s && s.t === 'C' && !s.src.endsWith(HASANTA) && !s.phala;  // a plain consonant, not in a cluster
    // The hidden vowel at the end of a word of two vowels or more is not said, except after a cluster
    // (বন্ধ bôndho) or a ফলা (বাক্য bakko).
    const last = out[out.length - 1];
    if (last && last.inherent && !last.initial && !last.nasal && V.length > 1) {
      const c1 = out[out.length - 2], c0 = out[out.length - 3];
      const cluster = c0 && c0.t === 'C' && c0.src.endsWith(HASANTA);
      if (!cluster && !c1.phala) last.gone = true;
    }
    // In the middle: between a vowel-consonant and a consonant-vowel (আমরা amra, করতে kôrte).
    for (let i = out.length - 2; i >= 2; i--) {
      const s = out[i];
      if (!s.inherent || s.gone || s.nasal) continue;
      if (solo(out[i - 1]) && live(out[i - 2]) && solo(out[i + 1]) && live(out[i + 2])) s.gone = true;
    }
    // The vowels as said.
    const said = V.filter(v => !v.gone);
    said.forEach((v, k) => {
      const ci = out.indexOf(v) - 1, c = out[ci];
      const first = !out.slice(0, out.indexOf(v)).some(s => s.t === 'V');
      const next = said[k + 1];
      // য-ফলা or জ্ঞ at the start of a word: a, or the hidden vowel, said æ
      if (c && c.phala === 'য' && (first || c.base === 'জ') && (v.r === 'a' || v.inherent)) { v.r = 'æ'; return; }
      if (v.inherent) {
        // the first hidden vowel is ô, but o before an i or u, or before a doubled consonant (ধন্যবাদ)
        if (!first) { v.r = 'o'; return; }
        if (c && c.phala === 'য') return;
        const nc = out[out.indexOf(v) + 1];
        if (next && /^(i|u)$/.test(next.r) || nc && (nc.phala === 'য' || nc.phala === 'ক্ষ' || nc.phala === 'ব')) v.r = 'o';
        return;
      }
      // এ in the first syllable is æ before an a or a hidden vowel: দেখা dækha, কেমন kæmon
      if (first && v.r === 'e' && next && (next.r === 'a' || next.inherent)) v.r = 'æ';
    });
    return out;
  }
  const said = (s, seg, i) => {
    if (s.t === 'V') return s.gone ? '' : s.r + (s.nasal ? 'ⁿ' : '');
    let r = s.r;
    const hasVowelBefore = seg.slice(0, i).some(x => x.t === 'V' && !x.gone);
    if (s.phala && s.phala !== 'য' && !hasVowelBefore && s.phala !== 'ক্ষ') return r;            // স্বাগত: silent ব
    if ((s.phala || s.dbl) && hasVowelBefore) r = (/^(kh|gh|chh|jh|Th|Dh|th|dh|bh|Rh)$/.test(r) ? r.replace(/h$/, '') : r) + r;  // bakko, bishshash
    if (s.phala === 'ক্ষ' && hasVowelBefore) r = 'kkh';
    return r;
  };
  const join = seg => seg.map((s, i) => said(s, seg, i)).join('').replace(/oy(?=a)/g, 'ow');

  // One word in the guide's letters.
  function word(w) {
    const key = NFD(w);
    if (SAID[key] != null) return SAID[key];
    // each part of a joined word on its own: আলু-পটল
    if (key.includes('-')) return key.split('-').map(p => (p ? word(p) : '')).join('-');
    return join(segments(key));
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Bengali, text in the guide); long marks a
  // hidden vowel that is said (ô or o with no letter of its own).
  function syllables(w) {
    const seg = segments(w).filter(s => s.t !== '-');
    const sounds = seg.filter(s => s.t === 'C' || !s.gone);
    const vi = sounds.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length) return [{ ch: w, text: word(w), long: false }];
    const groups = vi.map(() => []);
    let k = 0;
    sounds.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(s); return; }
      const run = nextV - prevV - 1, pos = i - prevV;
      if (pos === run) groups[k].push(s); else groups[k - 1].push(s);
    });
    return groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => said(s, seg, seg.indexOf(s))).join(''), long: !!v && !!v.inherent };
    });
  }

  const LETTER = '\u0980-\u09E3\u09F0-\u09FE';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');

  const api = {
    code: 'bn',
    bcp47: 'bn-BD',
    name: 'Bengali',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Pradeep and Nabanita, until native
    // recordings replace them).
    speakers: { male: 'Rana', female: 'Mitu' },
    testPhrase: 'নমস্কার! আপনি কেমন আছেন?',
    // Anything that is not part of a word: Bengali letters and marks are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare without the dot below, the moon-dot, punctuation or spaces.
    speechNorm: s => NFD(s).replace(/\u09BC/g, '').replace(/\u0981/g, '').replace(/[\s.,!?…'"“”:;()—–।-]/g, ''),
    syncUrl: 'https://learn-bengali-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (আ া: the letter and its vowel sign).
    part(it, text) {
      const t = [...NFD(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NFD(it.th).replace(/\u25CC/g, '').split(/\s+/)).filter(Boolean).map(f => [...NFD(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          // a consonant card does not light a consonant with a dot below (ড is not ড়)
          if (f.length === 1 && isCons(f[0]) && t[i + 1] === NUKTA) continue;
          // the e sign alone does not light the o and ou signs (ে + া)
          if (f.length === 1 && f[0] === E && (t[i + 1] === AA || t[i + 1] === AU)) continue;
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: the Bengali script.
    letters: {
      tab: 'Letters',
      kinds: { vowel: 'vowel', matra: 'vowel sign', cons: 'letter', breath: 'letter', curl: 'letter', dot: 'letter', join: 'letter group', mark: 'sign' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Bengali letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NFD(text).replace(WORD, word).replace(/।/g, '.').replace(/[“”]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself (Bengali has no capitals).
    wordKey(text, from, to) {
      return NFD(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,

    // Bengali verbs do not change for a man or a woman; the forms are kept for the rare word that does
    // (a name, a title: {m|f} the speaker's, {>m|f} the listener's).
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
