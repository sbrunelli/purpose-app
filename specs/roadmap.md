# Roadmap

This file says what we build, and in which order. Read `mission.md` and
`tech-stack.md` first.

## How to read it

- Each phase is **very small**. It gives one result that you can see or test.
- We finish one phase before we start the next.
- We build **exercise by exercise**. Each exercise is complete, with its AI,
  before the next one starts.
- Each phase gets its own short spec before we write code.
- "Needs" lists what the owner must supply or decide first.

**A phase is done when** its result works on iOS and Android, its tests pass, it
follows the privacy checklist in `tech-stack.md`, and the owner has seen it.

## The first MVP at a glance

| Part | Phases | Result |
|---|---|---|
| A. A base to build on | 1–7 | You can walk from welcome to the path |
| B. Your life timeline | 8–13 | Exercise 1 is complete |
| C. Your values | 14–16 | Exercise 2 is complete |
| D. The red thread | 17–23 | Exercise 3 is complete, with AI |
| E. My purpose | 24–30 | Exercise 4 and the path are complete |
| F. You tab and extras | 31–35 | People can manage and share their work |
| G. Ready for testers | 36–40 | A small group can use the app |

---

## A. A base to build on

- [ ] **1. The app starts.** An empty app opens on iOS and Android. Automatic
  checks run on every change.
- [ ] **2. It looks like us.** Colours, fonts and spacing come from Figma. One
  sample screen shows a title, text and a button.
- [ ] **3. The phone remembers.** The database saves one setting and survives a
  restart. We prove on real phones that it stays out of backups.
- [ ] **4. Welcome.** The 4 Figma screens work. They appear on first launch only.
- [ ] **5. Content files.** The journey lives in JSON. A check stops broken
  content.
- [ ] **6. Home.** Home shows the 5 paths, and the Path and You tabs. Four paths
  open a "Coming soon" message. *Needs: "Coming soon" text.*
- [ ] **7. Know Thyself.** The path screen lists the 4 exercises with time and
  status.

## B. Exercise 1: Your life timeline

- [ ] **8. Life stages.** People can swipe through 8 stages. *Needs: final stage
  names and ages, and a card colour with enough contrast.*
- [ ] **9. Add an event.** The sheet opens, and the event is saved on the phone.
- [ ] **10. Change an event.** People can edit and delete. A kind message appears
  at 5 events per stage.
- [ ] **11. Tips.** The "Reflection tip" and a short note on each stage open and
  close. *Needs: final texts.*
- [ ] **12. Stop and return.** Autosave, Save and Next work. The status is right
  after a forced close. *Needs: how many events complete the exercise.*
- [ ] **13. Honest storage note.** Before the first entry, the app says that
  answers live only on this phone.

## C. Exercise 2: Your values

- [ ] **14. Pick values.** People choose up to 10 from a list. A kind message
  appears if they try an 11th. *Needs: the values list. It is missing from the
  requirements.*
- [ ] **15. Find a value.** The list shows 50 values first. "Show more" and search
  work.
- [ ] **16. Finish values.** Tip, autosave, status and resume work. *Needs: how
  many values complete the exercise, and whether people can add their own.*

## D. Exercise 3: The red thread

The hand-written way comes first. Then AI arrives in safe, small pieces. No real
user text reaches Claude before phase 23.

- [ ] **17. Patterns by hand.** People add, edit and remove patterns, with simple
  prompts to help. If the timeline or values are empty, the app says so kindly.
  *Needs: one list, or three groups (keyword, emotion, topic).*
- [ ] **18. A safe server.** The app gets a fixed test reply from our function in
  Zurich. No AI yet.
- [ ] **19. Limits.** The server counts requests and stops at the limit. AI can be
  switched off from the server. *Needs: daily limit and budget.*
- [ ] **20. Hide personal details.** Names and contact details are replaced on the
  phone. The person can preview and change the text. The server checks again.
- [ ] **21. Ask permission.** A clear screen explains AI use. "No" is an equal
  choice and leads to writing by hand.
- [ ] **22. Teach the AI.** The patterns prompt works on invented stories. The
  owner reviews the results. We compare models.
- [ ] **23. Patterns with AI.** Suggestions appear with the AI label and can be
  edited. Loading, offline and error states work.

## E. Exercise 4: My purpose

- [ ] **24. Write my purpose.** People fill in "contribution" and "impact", and
  save their statement.
- [ ] **25. Inspiring people.** People can swipe through example cards. *Needs:
  names, statements and photos, with sources.*
- [ ] **26. Generate my purpose.** AI suggests one statement. The owner first
  reviews the prompt on invented stories.
- [ ] **27. Try again, or edit.** People can regenerate up to 3 times and edit the
  result. The original AI text is kept.
- [ ] **28. Switch freely.** People can move between "Generate" and "Write
  yourself" and lose nothing.
- [ ] **29. Keep it fresh.** If the story, values or patterns change, later results
  are marked "may be out of date". Nothing is replaced without a yes.
- [ ] **30. Success.** The success screen appears when all 4 exercises are done.
  *Needs: checked text and final buttons.*

## F. You tab and extras

- [ ] **31. My work.** The You tab shows all 4 results. People can open and edit
  each one.
- [ ] **32. AI settings and privacy.** People can take back their permission. They
  can read how their data is used, in plain words.
- [ ] **33. Delete all my data.** After a clear warning, the app is empty again.
- [ ] **34. Share my purpose.** The statement becomes an image to save or share.
- [ ] **35. Reminder.** People can set and remove one gentle reminder.

## G. Ready for testers

- [ ] **36. Care message.** Signs of distress lead to a calm message with sources
  of help. *Needs: how we detect distress, and checked help lines.*
- [ ] **37. For everyone.** The full path works with large text, screen readers and
  reduced motion.
- [ ] **38. Nothing is lost.** Automatic tests run the full path, by hand and with
  AI. Answers survive a forced close and an app update.
- [ ] **39. Know when it breaks.** Crash reports arrive without any user text.
  *Needs: choice of service.*
- [ ] **40. First testers.** A private build reaches a small group on iOS and
  Android. *Needs: Apple and Google developer accounts, a list of testers aged
  18+, and a short privacy text.*

## The first MVP is done when

- [ ] A person can go from welcome to a saved purpose statement, by hand.
- [ ] A person can do the same with AI.
- [ ] Without permission, nothing is sent to AI.
- [ ] Everything except AI works offline.
- [ ] No answers are lost after a forced close or an update.
- [ ] Testers know that their phone holds the only copy.
- [ ] No server log contains user text.

---

## After the first MVP

This is an order, not a promise. We split each release into small phases when we
get there.

### Next: ready for the public

1. Learn from the testers and fix what matters.
2. Agree on the success criteria, and how to measure them with care for privacy.
3. Add accounts: sign in, upload with a clear yes, sync, export, and delete.
4. Pass the checks: privacy law, store rules, AI rules, photo rights, quotes and
   help lines per country.
5. Launch in the stores.

### Later: the other paths

1. Know your now
2. Set your mindset
3. Prepare to act
4. Design in motion
5. One more path for "Generate impact at scale", still to be defined

After the first path, look at what the exercises really share. Only then decide if
we need common building blocks.

### Someday, not planned

PDF summary · Learn tab and videos · more languages · dark mode · community ·
payments · web app · other AI providers.
