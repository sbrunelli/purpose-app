# Tech stack

This file says what we build with, and why. It follows the promises in
`mission.md`.

**Tags.** No tag means decided. `[PROPOSED]` means it is our plan, but the owner
has not confirmed it. Check it in the phase that first needs it. `[OPEN]` means
nobody has decided yet.

## 1. The short version

| Part | Choice |
|---|---|
| App | React Native with Expo, in strict TypeScript |
| Data on the phone | One SQLite database |
| Server | Supabase, in the Zurich region |
| AI | Claude, called only from our server |
| Accounts and sync | Not in the first MVP |

**Main rule: add a tool only when a real phase needs it.**

## 2. How the parts fit

```
PHONE                                  SERVER (Zurich)            ABROAD
Screens -> Data functions -> SQLite
   |
   '-- only after "yes" to AI
       hide names -> show preview ---> AI function -------------> Claude
                                       checks and limits
       suggestion <------------------- (no text is stored) <-----
```

- **The phone owns the answers.** Everything except AI works offline.
- **The server is small.** In the MVP it runs AI requests and counts them.

## 3. The app

| Need | Choice | Why |
|---|---|---|
| Framework | Expo and React Native | One codebase for both phones |
| Language | TypeScript, strict mode | Finds mistakes early. Also used on the server. |
| Navigation | Expo Router `[PROPOSED]` | Comes with Expo. One file per screen. |
| Data checks | Zod `[PROPOSED]` | One way to check content, saved data and AI replies |
| Screen state | React's own tools | Enough for one path |
| Reminders | expo-notifications `[PROPOSED]` | Works on the phone, with no server |
| Builds | EAS Build `[PROPOSED]` | Makes test builds for iOS and Android |

**Versions.** Start with the newest stable Expo SDK (58 in December 2026). Use the
React Native and TypeScript versions that Expo recommends. Do not pick them by
hand.

**Phones.** iOS: the latest version and the two before it. Android: the oldest
version we support is `[OPEN]`. Expo SDK 58 itself needs Android 7 or newer.

### What we left out

| Tool | Why not now | When to look again |
|---|---|---|
| MMKV | SQLite can also store small settings | If we measure a speed problem |
| Zustand | React state is enough | If many screens share complex state |
| TanStack Query | We load almost nothing from a server | When we add accounts and sync |
| React Hook Form | Our forms have one or two fields | If a long form appears |
| Flutter | Shares no code with our server | Not planned |
| A general "exercise engine" | We do not yet know what exercises share | After all 4 exercises work |

## 4. Data on the phone

**One SQLite database holds everything the person creates.** Screens never talk
to it directly. They use a small set of data functions, such as `saveEvent`.

We store:

- **Answers** for each exercise, with status: not started, in progress, completed
- **Results** (timeline, values, patterns, purpose), with older versions
- **AI permission:** the choice, the date and the version of the text
- **Settings**, such as "welcome screens seen"

Rules:

1. Save within half a second after typing stops. Also save when the app goes to
   the background.
2. Every database change has a tested upgrade step. An app update must never
   lose answers.
3. Each result records who made it: the person, AI, or AI and then edited. Keep
   the original AI text.
4. If an earlier answer changes, mark later results as "may be out of date".
   Offer an update. Never replace them silently.

### Keep it out of backups

- **iPhone:** mark the database folder as "do not back up". Expo may not have a
  setting for this, so we may need a small native add-on. `[PROPOSED]`
- **Android:** turning off backup is not enough. Android 12 and newer can still
  copy data straight to a new phone. We need extra rules to block that too.
- **Proof:** test this on real phones. Do not rely on settings alone.

Extra encryption of the phone database is `[OPEN]`. At first we rely on the
phone's own encryption.

## 5. Content

Content is data, not code. The journey, life stages, values, tips and inspiring
people live in JSON files in `content/`.

- A Zod check runs on every change. Broken content cannot be merged.
- Content ships inside the app, so it works offline.
- In the MVP, new content needs a new build. Loading it from the server comes
  later, if we need it.
- Interface texts sit in one place, ready for translation.

## 6. The server

**Supabase, Zurich region (`eu-central-2`).** Choose the region with care. It
cannot be changed after the project is created.

In the first MVP the server has:

- **One AI function.** It takes two tasks: patterns and purpose.
- **A nameless ID** for each app install, using Supabase anonymous sign-in. We
  need it to limit AI use. It has no name and no email. `[PROPOSED]`
- **One table with counters.** It holds no user text.

**Things to know:**

- Server functions run **near the user** by default, not in Zurich. Each call
  must ask for Zurich. The function must check its region before it calls the AI.
- Supabase keeps its logs in the EU, not in Switzerland. Logs may include
  technical data such as an IP address. **They must never include user text.**
- Supabase support staff can work from other countries. The privacy text must
  not claim that nothing ever leaves Switzerland.

## 7. AI

### The steps of a request

1. The person taps the AI option.
2. The app checks for permission, and asks if there is none.
3. The app hides names and contact details, on the phone.
4. The person can preview and change the text that will be sent.
5. The server checks the permission flag, the limits and the text. It blocks the
   request if it still sees an email, phone number or web address.
6. The server calls Claude.
7. The server checks that the reply has the right shape. It retries once if not.
8. The app shows the suggestion with the AI label.

If any part fails, the person keeps their work and can write by hand.

### Rules

- The Claude key lives only on the server.
- Prompts live on the server, in Git, with a version number.
- Use Claude's structured outputs, and check the reply with Zod as well.
- A person can create 1 statement and then regenerate it up to 3 times. The
  server enforces this. A new round starts only when the patterns change.
  `[PROPOSED]`
- There is a daily limit per install and a spending limit for the whole app. The
  numbers are `[OPEN]`.
- We can turn AI off from the server without a new app build.
- Logs hold only: task, model, prompt version, time taken, token count, and
  success or error.

### Which model

The model name is a server setting. Start with Claude Opus 5.6
(`claude-opus-5-6`) for quality. Then compare it with a cheaper model on the same
test stories. `[PROPOSED]`

Do not use a model that requires 30-day storage of text. Anthropic calls these
"Covered Models". By its docs, other models do not keep the text by default, and
the text is not used for training without our permission. Check this again before
testers use the app.

We build for **one AI provider**. We do not build a switch for others.

### The limits of hiding names

Finding every name in free text is hard. Our rules will miss some. That is why
the preview matters. The MVP does not ask for the person's name, so the app
cannot filter it by exact match.

## 8. Security and privacy checklist

Every phase must respect this list:

- No user text in logs, crash reports or analytics.
- No secrets in the app or in Git.
- Access rules are on for every server table.
- Nothing is sent to AI without a saved "yes".
- "Delete all my data" really clears the phone. It cannot be undone, and says so.
- New services need the owner's approval first.
- Tests and examples use invented stories only.

Crash reporting is `[OPEN]`. Sentry is one option. There is no analytics in the
first MVP.

## 9. Design in code

- Copy colours, type, spacing and corners from Figma into one `theme` file. No
  raw colour values in screens.
- Fonts: **Fraunces** for titles, **Manrope** for everything else.
- Build a component when a screen needs it. Do not build the full library first.
- Support large text, screen readers and reduced motion. Touch areas are at least
  44 × 44 points. Contrast follows WCAG AA.

**Known problem:** white text on the mid-green timeline card (`#7EB39E`) has a
contrast of 2.4 to 1. Normal text needs 4.5 to 1. Dark ink on the same green
reaches 6.6 to 1. Fix this in Figma before we build the timeline.

## 10. Quality

| What | How |
|---|---|
| Rules (limits, status, "out of date") | Unit tests with Jest `[PROPOSED]` |
| Screens | React Native Testing Library `[PROPOSED]` |
| The full path, by hand and with AI | Maestro, on a device `[PROPOSED]` |
| AI quality | A fixed set of invented stories, scored by a person |
| Every change | GitHub Actions runs types, lint, tests and content checks `[PROPOSED]` |

These always need a test: no AI call without permission, no user text in logs,
the server limits, and no data loss after a forced close or an update.

Our targets are a cold start under 2.5 seconds and smooth scrolling. Whether they
block a release is `[OPEN]`.

## 11. Folders `[PROPOSED]`

```
app/         screens and navigation
src/         components, exercises, data functions, theme
content/     JSON content and its checks
shared/      code used by both app and server (hiding names, data shapes)
supabase/    AI function, prompts, database changes
specs/       this constitution, then one folder per phase
docs/        requirements and decision history
```

One repository and one app. No extra monorepo tools.

## 12. How we work

1. Take the next phase from `roadmap.md`.
2. Write a short spec for it in `specs/`.
3. Build it on its own branch, with tests.
4. Show it running on a phone.
5. Merge it, then tick it off.

Record big technical decisions in `docs/architecture/decisions/`.

## 13. Not now, but planned: accounts

Accounts come before public launch. Until then we prepare in two small ways only:
every record has a unique ID and a "last changed" time.

What is already decided:

- Saved content is hosted in Zurich.
- Upload happens only after a clear yes.
- If the phone and the account hold different answers, ask the person. Never
  merge or delete silently.

Still `[OPEN]`: sign-in methods, how two phones stay in sync, and extra encryption
on the server.
