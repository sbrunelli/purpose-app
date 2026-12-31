# [App name TBD]: Find your whole self

> **Program title:** A path to purposeful, whole life `[DECIDED]`
> **Tagline (working):** Find your whole self.
> **Requirements version:** v0.4, restructured for spec-driven development.

This README is the entry point to the product requirements. It holds the
product definition, the principles and the MVP boundaries. Cross-cutting rules
and feature-level detail live in `docs/`. The original, unabridged
requirements document is at `docs/source/requirements-v0.4.pdf`.

**For Claude Code:** read `CLAUDE.md` first. It explains how to interpret the
status tags and which document wins when two disagree.

---

## Run the app

First prepare your Mac: follow
[task group 1 of the phase 1 plan](specs/2026-12-31-app-starts/plan.md#1-prepare-the-mac).
Then run these commands from the top folder:

- `npm install` downloads the packages.
- `npm run ios` builds the app and opens it on the iPhone simulator.
- `npm run android` builds the app and opens it on the Android emulator.
- `npm start` starts the development server, which is enough after you change only TypeScript files.
- `npm run check` checks the types and code style, and runs the tests.

Build again after you change `app.json` or add a package with native code.

To run the app on a real Android phone, turn on **USB debugging** in the
developer options of the phone. Connect it with a USB cable, then run
`npx expo run:android --device --variant release`. All the steps are in
[validation.md](specs/2026-12-31-app-starts/validation.md#4-real-android-phone).

## Status tags

| Tag | Meaning |
|---|---|
| `[DECIDED]` | Confirmed by the product owner. Binding. |
| `[ASSUMPTION]` | Inferred; needs confirmation. Must not silently become a decision. |
| `[PROPOSED]` | A suggestion to evaluate. |
| `[TBD]` | Undecided. |
| `[VERIFY]` | External fact to check before relying on it. |
| `[IDEA]` | Possible future content; not committed. |
| `[REVIEW]` | Added during the engineering review of v0.4; awaits owner confirmation. |

All open items are consolidated in [`docs/open-questions.md`](docs/open-questions.md).
Key decisions and their status are in the
[decision register](docs/architecture/decisions/decision-register.md).

---

## 1. Vision

A mobile app (iOS and Android) that guides people step by step through
building a purposeful, whole life and transforming their current life and
career. Through short, self-paced, interactive reflection exercises, the user:

1. understands who they are (values, motivators, strengths, purpose),
2. understands where they are now in life and work,
3. prepares a mindset for growth and transformation (breaking limiting
   patterns, raising energy),
4. sets goals and a path in the life areas they choose to focus on (e.g. life
   direction, relationships, wellness, career),
5. sets tiny experiments and actions in motion, tracks progress, learns, and
   keeps improving.

Along the way the app produces saved, editable **artefacts** (e.g. a values
profile, a purpose statement) that the user keeps and builds on.

**Content approach** `[DECIDED]`: the exercises are steps in the app with an
interactive UI that ask guided questions and help the user reflect. They are
inspired by psychology and coaching methods (values clarification,
narrative/life-story reflection, developmental stage theory, mindset and
reframing approaches, goal-setting and experimentation). They are not a
workshop format and are authored specifically for this app.

## 2. Target group

- Adults of pre-working (student) and working age interested in psychology,
  career, life balance and purpose. Stated as **16+** — see the age conflict in
  open questions (Q1). `[TBD]`
- Busy people who want guidance in small bites (minutes), able to stop and
  resume.
- Motivation: at a transition, feeling stuck, or wanting a more intentional life.
- **Launch:** English; Switzerland and wider Europe `[DECIDED]`. Exact country
  list `[TBD]`.

## 3. Value proposition

1. A guided path that goes deeper into your values, motivators and strengths
   to get you ready for change.
2. From deep reflection → setting change in motion → tracking achievements,
   with support to get back on track after setbacks.
3. Practical self-reflection exercises in minutes or daily bites; interrupt and
   resume anytime; everything is saved.
4. Helps you: know yourself, find your purpose, understand where you are now,
   unstick your mindset, focus on what matters, and take action.
5. *(Later, not MVP)* Learning materials in video format, on demand.

## 4. Product principles

These are product constraints that shape almost every later decision.

1. **Guided journey, not a chatbot.** Structured steps and exercises. AI is a
   bounded helper.
2. **One thing per screen.** Reflection needs space. One primary action per
   screen.
3. **Small sessions.** Each exercise states its duration (5 to 15 min).
4. **Nothing is lost** (as far as the device allows): autosave locally on every
   change; sync once the user has an account.
5. **The user owns the output.** AI output is a first draft: always editable,
   regenerable (within limits), exportable.
6. **Progress feels earned, not pushy.** Gentle reminders, no guilt, no
   aggressive gamification.
7. **Content is data, not code.** New exercises and steps come from validated
   content data, not new releases (new exercise *types* still need a release).
8. **Privacy by default and transparency about AI.** Sensitive personal data;
   minimal collection; local-first for anonymous users; Swiss hosting; the user
   always knows when, where and by whom their text is processed by AI, and can
   say no.
9. **Coaching, not therapy.** Clear positioning plus gentle safety handling.
10. **Original content.** Exercise wording, values definitions and prompts are
    written for this app.
11. **Simplicity and maintainability.** `[REVIEW]` Build the simplest
    architecture that supports the current product requirements and
    foreseeable evolution. Avoid speculative abstractions and premature
    generalisation.

## 5. The journey (full vision)

One journey of five steps titled *A path to purposeful, whole life*. Only
Step 1 is built in the MVP. Steps 2–5 inform architectural extensibility but
**do not justify implementing future functionality now.**

| # | Step | Subtitle | Outcome for the user | MVP |
|---|---|---|---|---|
| 1 | Know Thyself | Find your purpose in life | Understand who you are: story, values, patterns, purpose statement | **Built** |
| 2 | Know your now | Audit your life & work | See where you stand across life areas | Locked |
| 3 | Set your mindset | Shift from stuck to creative | Break limiting patterns, raise energy, prepare for change | Locked |
| 4 | Prepare to act | Prioritise what matters | Choose focus areas, set goals and a path to execute them | Locked |
| 5 | Design in motion | Act, reflect, iterate | Tiny experiments and actions; track progress; learn; keep improving | Locked |

Step titles and subtitles come from the mockup and may be refined. Details,
states and later-step ideas: [`docs/product/user-journey.md`](docs/product/user-journey.md).

## 6. MVP scope (v1) — summary

**In:**

- Onboarding (2 welcome screens, optional name)
- Step 1 "Know Thyself" fully built: Life Timeline, Top 5 Values, The Red
  Thread (AI), Purpose Statement (AI, editable)
- Steps 2–5 visible but locked ("Coming soon")
- Optional login, encouraged from the start; required to unlock Steps 2–5
- Anonymous mode with on-device-only storage and clear data-loss warnings
- AI consent flow (Claude only; the user can decline and write manually)
- Autosave; in-progress state per exercise and step; resume where you left off
- Step completion screen with local reminder and next-step prompt
- **You** tab: saved artefacts (view, edit, export), account, AI settings,
  reminders, privacy, data export/deletion
- Illustration + intro text per step (no video)

**Out:** Steps 2–5 content · Learn tab · videos · paywall/subscriptions ·
Swiss/EU-only AI mode · cross-exercise AI insights · on-device chip
suggestions · achievements · additional languages · dark mode · web app ·
social features · open-ended AI chat.

Full scope with rules: [`docs/product/mvp-scope.md`](docs/product/mvp-scope.md).

## 7. Non-negotiable product rules (summary)

The full, tagged rules are in [`docs/product/requirements.md`](docs/product/requirements.md).
The headline constraints are:

- **Anonymous users:** everything stays on the device; nothing is stored on
  the server. Users are warned clearly and in advance that deleting the app
  before creating an account loses their data. `[DECIDED]`
- **Registration:** local data is uploaded only after explicit confirmation;
  conflicts between phone and account data are resolved by asking the user
  every time; nothing is overwritten or deleted without confirmation.
  `[DECIDED]`
- **AI:** synthesis only, server-side only, behind explicit just-in-time
  consent, with an equal-dignity manual path that sends nothing to AI.
  `[DECIDED]`
- **Artefacts:** versioned, editable, never silently overwritten; upstream
  changes mark dependents stale. `[DECIDED]` (fields: `[PROPOSED]`)
- **Exercises:** every exercise supports interruption and resumption; every
  user-generated artefact stays editable; AI-generated content is
  distinguishable from user-written content; AI exercises can be completed
  manually. (Derived from principles 4, 5 and 8.)
- **Data residency:** the registered-user database is hosted in Switzerland.
  `[DECIDED]` AI processing location is separate and disclosed.

## 8. Documentation map

```
README.md                              ← you are here (entry point)
CLAUDE.md                              ← decision authority and workflow for Claude Code
docs/
  open-questions.md                    ← all TBD / ASSUMPTION / VERIFY items, critical ones first
  bootstrap-prompts.md                 ← staged prompts to generate the constitution
  product/
    requirements.md                    ← cross-cutting product rules (data, AI, artefacts, UX, NFRs)
    user-journey.md                    ← 5-step journey, states, ordering, locked steps
    mvp-scope.md                       ← MVP in/out with scope rules
    navigation.md                      ← information architecture and tabs
    screens.md                         ← non-exercise screen specs (S1–S4, S9, S10, still-to-design)
    exercises/
      life-timeline.md                 ← S5
      top-values.md                    ← S6
      red-thread.md                    ← S7 (AI Feature A)
      purpose-statement.md             ← S8 (AI Feature B)
  architecture/
    proposed-architecture.md           ← stack, exercise-engine idea, data model hypothesis
    decisions/
      decision-register.md             ← status of key decisions
      0000-adr-template.md             ← template for future ADRs
  compliance/
    privacy-security.md                ← privacy, security, safety, store compliance
  source/
    requirements-v0.4.pdf              ← original unabridged requirements (reference only)
```

**Constitution files (`vision.md`, `tech-stack.md`, `roadmap.md`) are not here
yet.** Claude Code generates them in stages; see `CLAUDE.md`.

## 9. Critical open questions

Resolve these before generating the constitution (details in
[`docs/open-questions.md`](docs/open-questions.md)):

1. Is the target audience 16+ or 18+? (target group says 16+, age rating assumes 18+)
2. Is Swiss hosting mandatory for *all* backend data and services, and is the
   Supabase Zurich region confirmed?
3. Is Claude the only MVP AI provider, with multi-provider support limited to
   architectural readiness?
4. What exactly are the anonymous-user persistence and recovery guarantees?
5. What is the responsibility split between Zustand, TanStack Query, SQLite
   and MMKV (and are all four needed)?

### Original → new section mapping

| v0.4 section | New location |
|---|---|
| 1 Vision, 2 Target group, 3 Value proposition, 6 Principles | README §1–4 |
| 7 Journey + MVP | README §5–6, `user-journey.md`, `mvp-scope.md` |
| 8 Information architecture | `navigation.md`, `user-journey.md` |
| 9 Screen specifications | `screens.md`, `exercises/*` |
| 10 Exercise engine | `proposed-architecture.md` |
| 11 Artefacts | `requirements.md` (behaviour), `proposed-architecture.md` (fields) |
| 12 Accounts and data | `requirements.md` (rules), `proposed-architecture.md` (sync) |
| 13 AI features | `requirements.md` (rules), `exercises/red-thread.md`, `exercises/purpose-statement.md`, `proposed-architecture.md` (gateway) |
| 14 Technical architecture | `proposed-architecture.md` |
| 15 Safety, privacy, compliance | `compliance/privacy-security.md` |
| 16 Design system, 17 NFRs | `requirements.md` |
