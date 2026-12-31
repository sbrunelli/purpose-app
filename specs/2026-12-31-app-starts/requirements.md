# Phase 1: The app starts. Requirements

This file says **what** we build and **why**. `plan.md` says how to build it.
`validation.md` says how to check it.

**Tags.** No tag means decided. `[PROPOSED]` means the owner must still confirm
it. `[OPEN]` means nobody has decided yet.

## 1. The goal

From the roadmap:

> An empty app opens on iOS and Android. Automatic checks run on every change.

This phase gives us a safe base. Every later phase builds on it.

## 2. Context

- **The product.** My Purposeful Life is a phone app for iOS and Android. It
  helps people find out who they are, and then change their life step by step.
  See `specs/mission.md`.
- **Today.** The repository holds documents only. There is no code yet.
- **Next.** Phase 2 adds the colours and fonts from Figma. Phase 3 saves the
  first data on the phone.

## 3. What we build

1. **One app** for iOS and Android, made with Expo and strict TypeScript.
2. **One screen.** It shows the text "My Purposeful Life" in the middle of a plain
   screen.
3. **Three checks:** types, code style (lint) and tests. One command runs them all.
4. **Automatic checks.** GitHub runs the same command on every push and every
   pull request.
5. **Instructions** in `README.md`, so that a new developer can run the app.

### Rules for the screen

- The text is exactly "My Purposeful Life".
- The text is marked as a heading for screen readers.
- The text grows when the person chooses larger text on their phone.
- The text never hides behind the camera, the clock or the edges of the screen.
- The app always uses its light look. Dark mode comes later.

## 4. What we do not build

| Not in this phase | When |
|---|---|
| Figma colours, fonts and spacing | Phase 2 |
| Database, or any saved data | Phase 3 |
| Welcome screens | Phase 4 |
| Content files and their check | Phase 5 |
| Tabs and Home | Phase 6 |
| Server or AI | Phase 18 and later |
| Full tests on a device with Maestro | When a phase needs them |
| Cloud builds (EAS) and store accounts | Before Phase 40 |
| Our own app icon and start image | Not planned yet. We keep the Expo defaults. |

Do not add tools or folders for these now.

## 5. Decisions

The owner confirmed these on 2026-12-31:

| Decision | Reason |
|---|---|
| We make **our own build on the Mac**. We do not use Expo Go or EAS. | It is closer to the final app. Phase 3 may need native code, which Expo Go cannot run. |
| The screen shows **only the app name**. | It is easy to see and easy to test. |
| **Expo Router** handles the screens. | It comes with Expo. One file is one screen. |
| **Jest** and **React Native Testing Library** run the tests. | They are the usual tools for Expo. |
| **GitHub Actions** runs the checks. | The code is already on GitHub. |
| The **app ID** is `com.mypurposefullife.app`, for iOS and Android. | Every app needs a unique technical name. It cannot change once the app is in a store. |
| We check Android on **an emulator and a real phone**. | The emulator is easy to repeat. The real phone is the best proof. |

These come from `specs/tech-stack.md`:

- We use Expo SDK 58. Expo chooses the matching versions of React Native and
  TypeScript. Do not pick them by hand.
- The screens live in `app/`, at the top of the repository.

These are small technical choices. The owner can still change them:

- **npm** installs the packages. It comes with Node, so there is no extra tool.
- **Node 24** is used on the Mac and on GitHub. Expo SDK 58 needs 22.13 or newer.
- The `ios/` and `android/` folders are **not saved in Git**. Expo creates them
  from `app.json`. Never edit them by hand, because the changes will be lost.
- GitHub does **not** build the full iOS and Android apps. That is slow. We build
  them on the Mac in this phase.

## 6. Still open

| Item | Status | Needed by |
|---|---|---|
| **Oldest Android version.** Expo SDK 58 needs Android 7 or newer. We keep this default for now. | `[OPEN]` | Does not block this phase |

## 7. What we need from people

- **The owner** has an Android phone (Android 7 or newer) and a USB cable that can
  carry data.
- **The person who builds** has a Mac with Xcode, and installs Java 17 and Android
  Studio. The steps are in `plan.md`.

We do not need an Apple, Google or Expo account in this phase.

## 8. Privacy and security

This phase collects nothing, saves nothing and sends nothing. Keep it that way:

- Do not add analytics, crash reports or any other online service.
- Do not put passwords or keys in Git.
- GitHub's automatic checks need no secrets.
