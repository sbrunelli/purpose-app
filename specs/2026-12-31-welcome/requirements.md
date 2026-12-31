# Phase 4: Welcome. Requirements

This file says **what** we build and **why**. `plan.md` says how to build it.
`validation.md` says how to check it.

**Tags.** No tag means decided. `[OPEN]` means that something is still missing.

## 1. The goal

From the roadmap:

> The 4 Figma screens work. They appear on first launch only. Remove the test line
> from Phase 3.

After this phase, a new person learns what the app offers before they start.

## 2. Context

- **Today.** The app shows only the first Welcome screen. Its button saves the setting
  "welcome seen" and changes a test line. It does not open another screen.
- **Why.** The Welcome screens explain the 3 steps of the journey. People need this
  once, not each time they open the app.
- **Next.** Phase 5 adds the content files. Phase 6 builds the real Home.

**Words to know:**

| Word | Meaning |
|---|---|
| **Setting** | A small fact that the app saves on the phone, such as "welcome seen". |
| **Stand-in screen** | A very simple screen that holds the place of Home until Phase 6. |
| **Go back** | The swipe from the left edge on iPhone, or the back button or gesture on Android. |

## 3. What we build

1. **Four Welcome screens**, with the look of Figma.
2. **Moving** between them, forward and back.
3. **Showing them only once.**
4. **A stand-in screen** after the last Welcome screen.
5. **A second button style**, "Secondary". It is light with a violet outline.

We also **remove the test line** "Saved on this phone".

### The four screens

Each screen has, from top to bottom: a picture, a small label (not on screen 1), a
title, a text and one button.

Figma counts from 0. This spec counts from 1.

| | Screen 1 | Screen 2 | Screen 3 | Screen 4 |
|---|---|---|---|---|
| Name in Figma | Welcome 0 | Welcome 1 | Welcome 2 | Welcome 3 |
| Figma node | 95:694 | 95:732 | 95:766 | 95:793 |
| Background | `yellowLight` | `mintLight` | `peachLight` | `canvas` |
| Picture | Rainbow | Coral | Sea sun | Eye |
| Label | – | STEP 1 | STEP 2 | STEP 3 |
| Title | Design a meaningful life | Start with yourself | Experiment in action | Generate impact at scale |
| Button | What to expect? | Next | Next | I'm ready to start! |
| Button style | Primary | Secondary | Secondary | Primary |

### The texts

Use exactly these words:

- **Screen 1:** "Welcome to this deeply transforming journey designed to change your
  life and career into one full of purpose! (new line) This app offers you the most
  effective coaching methods right in your pocket."
- **Screen 2:** "True transformation happens when we go to the root of who we are, who
  are born to be and who we want to become. Through a series of self-reflection
  exercises you'll design your life's purpose."
- **Screen 3:** "Many life plans go unfulfilled because of fear, perfectionism,
  overwhelm. Leveraging the power of your community and embracing experimentation
  you'll overcome any blocker and get into action."
- **Screen 4:** "Your change can have a ripple effect, with the great clarity reached
  and the confidence of getting into action, you'll be ready to grow your circle of
  influence beyond yourself and put your purpose in service of a bigger community."

They are the Figma texts, with three mistakes fixed:

| Screen | Figma says | The app says |
|---|---|---|
| 2 | Trough a series | Through a series |
| 3 | Many life's plan go unfulfilled | Many life plans go unfulfilled |
| 4 | at service of | in service of |

### What the person sees

| Moment | What happens |
|---|---|
| They open the app for the first time | Screen 1 shows |
| They tap the button on screen 1, 2 or 3 | The next screen opens |
| They go back on screen 2, 3 or 4 | The screen before shows |
| They go back on screen 1 | Android leaves the app. iPhone does nothing |
| They tap "I'm ready to start!" | The app saves "welcome seen" and opens the stand-in screen |
| They go back on the stand-in screen | The Welcome screens do **not** return |
| They close the app on screen 1, 2, 3 or 4, and open it again | Screen 1 shows again |
| They finish, close the app and open it again | The stand-in screen shows at once |

### Rules

- All parts of a screen fit on the phone without scrolling. The picture and the gaps
  shrink on small phones. With very large text, the screen may scroll.
- The app never shows the wrong screen first. While it reads the setting, it shows only
  an empty background.
- A fast double tap opens the next screen only once.
- **If the app cannot read the setting**, it shows the Welcome screens. Nothing is lost.
- **If the app cannot save the setting**, the person can still go on. They see the
  Welcome screens again at the next start.
- Screen readers skip the pictures. They read the title as a heading.

### The stand-in screen

- One title: "A path to purposeful, whole life". Style Title, colour `black`,
  background `yellowLight`.
- It has no button and no other text.
- It is **not in Figma**. Phase 6 replaces it with the real Home.

## 4. What we do not build

| Not in this phase | When |
|---|---|
| The real Home and the tabs | Phase 6 |
| Texts in JSON content files | Phase 5 |
| The note "answers live only on this phone" | Phase 13 |
| A field for the person's name | Not in the first MVP |
| A "Skip" button, progress dots or free swiping | Not planned. They are not in Figma |
| A way to see the Welcome screens again | Not planned |
| Sign-in | After the first MVP |

Do not add these now, even if they look easy.

## 5. Decisions

The owner confirmed these on 2026-12-31:

| Decision | Reason |
|---|---|
| We fix **only the three language mistakes** from section 3. | All other words stay as in Figma. |
| **"Your community" stays** on screen 3. We check it again before public launch. | It can also mean the person's own friends and family. |
| **"I'm ready to start!" saves "welcome seen".** This replaces the Phase 3 rule, where the first button saved it. | A person who stops halfway still sees all four screens. |
| A **simple stand-in screen** follows the last Welcome screen. | Home comes in Phase 6. |
| People move with **the buttons and the phone's own back**. | It is simple and works as people expect. |
| There is **no "Skip"**. | Figma has none, and the screens show only once. |
| We test on the **iPhone simulator and Android emulator**. | This phase saves nothing personal. |
| **The owner checks the look** with side-by-side pictures. | The owner made the design. |

These are small technical choices. The owner can still change them:

- We add **no package**.
- The pictures are PNG files in three sizes, as in Phase 2.
- The texts stay in the code for now. Phase 5 decides which texts move to JSON.

## 6. Open items

| Item | Status | Needed by |
|---|---|---|
| **The colours of three pictures.** Our saved SVG files for Coral, Sea sun and Eye do not have the colours of the saved Figma screens. For example, the coral is red in the file and green on the screen. We follow the screens, so we need new files. | `[OPEN]` The owner exports them. | Task group 1 |
| **Is Figma still the same?** Our saved Figma screens may be out of date. | `[OPEN]` The owner confirms. | Task group 1 |

## 7. What we need from people

**The owner:**

1. Opens the frames Welcome 1, Welcome 2 and Welcome 3 in Figma. Selects **the picture
   on each frame**, and exports it as SVG. Do not export it from the library page. The
   colours there may be different.
2. Says if anything changed on the four Welcome frames. If yes, exports the changed
   frames as PNG.
3. Looks at the side-by-side pictures at the end, and says yes or no.
4. Fixes the three language mistakes in Figma, when there is time. We do not wait for
   this.

**The person who builds** has the Mac set up from Phase 1.

## 8. Privacy and security

- The app saves one yes/no setting and the time it changed, as in Phase 3.
- Nothing leaves the phone. Nothing is written to a log.
