# Mission

This file says why we build the app, who it is for and what it must never do.
Read it with `tech-stack.md` (how we build) and `roadmap.md` (in which order).

**Tags.** No tag means decided. `[ASSUMPTION]` means we guess it is right.
`[OPEN]` means nobody has decided yet. Never treat a tagged item as decided.

## 1. Our mission

**My Purposeful Life** helps people find out who they are, and then change
their life and career step by step.

It is a phone app for iOS and Android. People do short exercises at their own
pace. Each exercise leaves them with something they can keep, such as a
purpose statement.

## 2. Who it is for

- Adults aged **18 and over**.
- People who feel stuck, face a change, or want to live with more intention.
- Busy people. They have a few minutes at a time, and they get interrupted.
- The first language is English. The first markets are Switzerland and wider
  Europe.

## 3. What people get

1. **Clarity.** They see their story, their values and what links them.
2. **Words for it.** They leave with a purpose statement that is theirs.
3. **A next step.** Later paths help them set goals, try small experiments and
   recover from setbacks.

## 4. The journey

We use these four words in all specs:

| Word | Meaning | Example |
|---|---|---|
| **Journey** | The whole experience | A path to purposeful, whole life |
| **Step** | One of 3 big parts | Start with yourself |
| **Path** | A set of exercises inside a step | Know Thyself |
| **Exercise** | One short activity | Your life timeline |

Older docs say "step" where we now say "path". "Step 1" there means the path
Know Thyself.

| Step | Paths | First MVP |
|---|---|---|
| **1. Start with yourself** | Know Thyself | **Built** |
| | Know your now | Visible, "Coming soon" |
| **2. Experiment in action** | Set your mindset | Visible, "Coming soon" |
| | Prepare to act | Visible, "Coming soon" |
| **3. Generate impact at scale** | Design in motion | Visible, "Coming soon" |
| | One more path `[OPEN]` | Not shown |

### The first path: Know Thyself

| # | Exercise | What the person does | What they keep |
|---|---|---|---|
| 1 | Your life timeline | Adds up to **5 events** to each of 8 life stages | Their life story |
| 2 | Your values | Picks up to **10 values** | Their values |
| 3 | The red thread | Finds the patterns in their story and values | Their patterns |
| 4 | My purpose | Writes or generates a statement, then makes it their own | Their purpose statement |

People can open the exercises in any order. If something is missing, the app
says so kindly. `[ASSUMPTION]`

## 5. What we believe

When two ideas compete, these rules decide.

1. **A guide, not a chatbot.** We offer clear exercises. There is no open chat.
2. **One main action per screen.** Reflection needs space.
3. **Small sessions.** Each exercise takes 5 to 15 minutes and says so.
4. **Work is not lost.** The app saves after every change. People can stop and
   come back to the same place.
5. **People own their words.** They can edit everything. We never replace their
   text without asking.
6. **Kind, not pushy.** No guilt and no pressure.
7. **Private by default.** We collect as little as we can.
8. **Coaching, not therapy.** We say this clearly. If someone seems in distress,
   we show a calm message and where to find help.
9. **Our own words.** We write our own exercises and definitions.
10. **Simple first.** We build what we need today, not what we may need later.

## 6. Our promises on privacy

- In the first MVP, there are no accounts. Answers are saved **only on the
  phone**. They are kept out of iCloud and Google backups.
- We say this **before** people write anything personal. If they delete the app
  or lose the phone, their answers are gone.
- Text leaves the phone in one case only: the person chooses AI and says yes.
- The app hides names and contact details before it sends text. People can see
  the text first. We never claim this makes the text fully anonymous.
- Our server passes the text on to the AI. It does not store or log it.
- When accounts arrive, saved content is hosted in **Switzerland**. Phone
  answers are uploaded only after a clear yes.

## 7. Our promises on AI

- AI does two jobs only: it suggests **patterns** and a **purpose statement**.
- The app asks for permission when the person first uses AI, not at the start.
  It says what is sent, who gets it, and that it may leave Switzerland and the
  EU. In the MVP the AI is Claude, made by Anthropic.
- People can say no, and can change their mind at any time.
- **Writing by hand is an equal choice.** It is just as visible, and it leads to
  the same result. It sends nothing to AI.
- AI text is always marked: "Suggested by AI. Edit freely."

## 8. The first MVP

The first MVP is **one complete path, Know Thyself**. A small group will test
it. It is **not a public launch**.

**In:**

- The 4 welcome screens, as drawn in Figma
- Home with all 5 paths. Four of them say "Coming soon".
- The 4 exercises, each with autosave and resume
- AI help for patterns and purpose, with permission, and the hand-written way
- "Inspiring people" cards with names, photos and statements, as in Figma
- The success screen
- The **You** tab: saved work, AI settings, privacy and "Delete all my data"
- Share the purpose statement as an image
- A gentle reminder on the phone
- A calm message with sources of help for people in distress

**Not in the first MVP, but needed before public launch:**

- Accounts, sign-in, cloud backup and sync
- Final checks: law, store rules, photo rights, help lines

**Later:** a PDF summary · the other paths · the Learn tab and videos · more
languages · dark mode · community features · payments · a web app.

**Never:** open AI chat · medical or therapy claims · selling personal data or
using it for ads `[ASSUMPTION]`.

## 9. Look and voice

- **Look:** calm, warm and grounded, as in our Figma design system.
- **Voice:** warm and simple. We say "you". We encourage and never judge.
- **For everyone:** text is easy to read, can be enlarged, and works with screen
  readers.

Figma leads on **look and layout**. These specs lead on **rules and scope**. If
they clash, stop and ask.

## 10. Success

`[OPEN]` We will set the success criteria later, before public launch.

Until then, "done" means that the MVP checklist in `roadmap.md` is complete.
Do not add tracking to measure success before we agree on what to measure.
