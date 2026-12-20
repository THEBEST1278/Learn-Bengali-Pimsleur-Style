# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Bengali:** Bengali as people say it today in Bangladesh, in the standard spoken style
  (চলিত ভাষা), with the everyday English and Arabic-Persian words people really use (*স্টেশন*,
  *পানি*). Where West Bengal says it differently, teach the Bangladesh word and give the other in the
  note (*পানি*; in West Bengal *জল*). With people you don't know, the polite *আপনি*; with friends,
  *তুমি*. Say in the meaning which one a phrase is: `(politely)` or `(to a friend)`.
- **Spelling:** the spelling of the Bangla Academy. Write the future with *ো*: *করবো*, *যাবো*, *খাবো*.
  Write *য়*, *ড়* and *ঢ়* as two characters (য + ়), as `node tools/check_course.js` expects (the tools
  normalize what you type). Write numbers as words.
- **A man's and a woman's forms:** Bengali verbs do not change, but a few words do. Where they differ,
  write both, `{man's form|woman's form}`: `আমি {ছাত্র|ছাত্রী}।`
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word said
  otherwise than the rules give goes in its `SAID` table (`'স্কুল': 'iskul'`).
- **Notes:** a note can have Bengali in it, in [square brackets]; the Bengali voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
