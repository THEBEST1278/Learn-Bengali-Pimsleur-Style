# Checking the Bengali: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Bangladesh actually say it this way?** The course teaches everyday spoken Bengali
   as in Bangladesh: *আপনি* with strangers, *তুমি* with friends, as each phrase's meaning says, and the
   English and Arabic-Persian words people really use. Where West Bengal says it differently, the note
   should give that word too (*পানি*; *জল*). If people would say it differently, change it.
2. **The man's and woman's forms**, where a word has them (`{ছাত্র|ছাত্রী}`): both right, and nothing
   missing.
3. **The pronunciation guide** under each phrase (*ধন্যবাদ* → *dhonnobad*). It is made by rules in
   [app/lang.js](../app/lang.js): if a word comes out wrong (usually a hidden vowel that is said where
   the guide drops it, or the other way round, or an *e* that should be *æ*), add it to the `SAID` table
   there.
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **The hidden-vowel page** in [app/tones.js](../app/tones.js): the chart, the pairs, the sound changes
  and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `hello`, `salam` | Both greetings are taught: নমস্কার and আসসালামু আলাইকুম. Are the notes about who says which fair and accurate? |
| `nice-to-meet` | আপনার সাথে দেখা হয়ে ভালো লাগলো: natural? Or আপনার সাথে পরিচিত হয়ে ভালো লাগলো? |
| `goodbye` | আসি as goodbye: natural for a beginner to say, or is আল্লাহ হাফেজ / আবার দেখা হবে better? |
| `keep-change` | বাকিটা রেখে দিন: natural to a rickshaw or CNG driver? |
| `think-so` | মনে হয়: right for "I think so"? Or আমার তো তাই মনে হয়? |
| `shoes` | জুতা খুলবো?: natural as a guest's question? |
| `battery` | আমার ফোনের চার্জ শেষ: or would people just say ফোন বন্ধ হয়ে গেছে? |
| `power-cut` | কারেন্ট চলে গেছে, and the note on লোডশেডিং: still what people say? |
| `christmas` | শুভ বড়দিন: or মেরি ক্রিসমাস, as many people say? |
| `god`, `believe` | The faith unit: ঈশ্বর, আল্লাহ, সদাপ্রভু. Is the note fair to everyone, and is ঈশ্বর what Bengali Christians say? |
| the family | দাদা/দাদি and নানা/নানি for grandparents (Bangladesh), ঠাকুরদা/ঠাকুমা and দাদু/দিদিমা in the notes (West Bengal); চাচা and কাকা for uncle; আপা and দিদি. Right? |
| the future | Spelled with ো (করবো, যাবো), as many people write it; the Bangla Academy writes করব, যাব. Which should a beginner learn? |
| `hidden` (song) | লুকানো অ: a chant written for this course. Natural? |
| `chand-mama` (song) | The nursery rhyme: the words as children sing them? There are several versions. |
| `nodi`, `sonar-bangla` (songs) | Tagore's words, spelled as schools print them? |
| `lalon` (song) | The opening of খাঁচার ভিতর অচিন পাখি, in Lalon's village Bengali: the words as they are usually sung? Are the meanings right? |
| `psalm` | Psalm 23:1–2 from the old Bengali Bible (Carey's tradition): the wording was written from memory, so please check it against a printed Bible. Is this the version people read, and is it free to quote? If not, use another public-domain wording. |
| the guide | *ô* for the hidden vowel where it is said (*কথা* → *kôtha*), *o* before *i* and *u* (*করি* → *kori*), *æ* for open *e* (*দেখা* → *dækha*), *sh* for স/শ/ষ: is that how you would teach it? |
| the guide | The hidden vowel: any word where the guide drops one that people say, or keeps one they drop? The rules are in `app/lang.js` (look for `SAID`). |
| the voices | The Bangladesh voices (bn-BD). Do they sound natural, and do they say ô and æ where people do? |
