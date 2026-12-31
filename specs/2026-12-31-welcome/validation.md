# Phase 4: Welcome. Validation

This file says how we know that the phase works and can be merged. You do not need to
know the project to follow it.

**Before you start:**

1. Prepare your Mac with task group 1 in
   [the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).
2. Get the branch `phase-04-welcome`.
3. In the top folder, run `npm ci`, and then `npx expo prebuild --clean`.
4. Open the pictures `welcome-0.png` to `welcome-3.png` in
   `.claude/skills/figma-ui/references/screens/`. You will compare the app with them.

**The stand-in screen** is the screen after Welcome. It shows only the title "A path to
purposeful, whole life".

If a check fails, do not merge. Fix the problem, then repeat that check.

## 1. Automatic checks

| Do this | You should see |
|---|---|
| Run `npm run check` | Types, lint and tests all pass |
| Run `node .claude/skills/figma-ui/scripts/check-ui.mjs` | It ends with "0 to fix" |
| Run `npx expo-doctor` | No problems found |
| Open the latest run in the **Actions** tab on GitHub | A green check mark |

**Prove that the "only once" test works.** In `app/_layout.tsx`, turn off the call to
`saveWelcomeSeen()` for a moment. Run `npm test`. It must fail. Then undo the change.

## 2. iPhone simulator

Delete the app from the simulator first. Then run `npm run ios`.

**Walk through:**

- [ ] The first screen is "Design a meaningful life". No other screen shows before it.
- [ ] The buttons open the screens in this order: "Start with yourself", "Experiment in
  action", "Generate impact at scale".
- [ ] There is no line "Saved on this phone".
- [ ] A swipe from the left edge goes back one screen at a time, to the first one.
- [ ] Tap "Next" twice, very fast. Only one new screen opens. One swipe goes back to
  where you were.

**Stop halfway:**

- [ ] Go to "Experiment in action". Close the app fully and open it again. The first
  Welcome screen shows.

**Finish:**

- [ ] Tap "I'm ready to start!". The stand-in screen shows.
- [ ] A swipe from the left edge does nothing.
- [ ] Close the app fully and open it again. The stand-in screen shows. No Welcome
  screen shows, not even for a moment.
- [ ] Run `npm run ios` again, without deleting the app. This is like an app update. The
  stand-in screen still shows.

## 3. Android emulator

Delete the app from the emulator first. Then run `npm run android`.

- [ ] All points from section 2 are also true here. Use Android's back button or gesture
  in place of the swipe, and `npm run android` for the update check.
- [ ] Back on the first Welcome screen leaves the app.
- [ ] Back on the stand-in screen leaves the app. It does not open a Welcome screen.

## 4. Small and large phones

**Small Android phone.** Make the emulator as narrow as a small phone:

```sh
adb -e shell wm size 1080x1920
adb -e shell wm density 480
```

Delete the app and install it again, to see the Welcome screens.

- [ ] On all four screens, everything shows at once, without scrolling. Nothing is cut
  off.
- [ ] Each title takes two lines, not three.

Then set it back:

```sh
adb -e shell wm size reset
adb -e shell wm density reset
```

**Large iPhone.** Choose the largest iPhone simulator:

```sh
npx expo run:ios --device
```

- [ ] All four screens look balanced. The pictures are not blurred.

## 5. The look: the owner checks

The person who builds makes one picture for each of the four screens. It shows Figma,
the iPhone simulator and the Android emulator side by side. Do not put these pictures in
Git.

The owner checks each screen:

- [ ] The background and the colours of the picture are the same as in Figma.
- [ ] The label, title, text and button are in the right place.
- [ ] The words are the same as in section 3 of `requirements.md`.
- [ ] "Next" is light with a violet outline. The other two buttons are violet.
- [ ] The owner says yes to all four screens.

The app may break text lines in other places than Figma. That is fine.

## 6. Easy to use for everyone

- [ ] With the largest text size in the phone settings, you can read all the text on all
  four screens, and scroll to the button. No letter is cut off.
- [ ] TalkBack (the Android screen reader) reads the label, the title as a heading, the
  text and the button, in this order. It skips the picture. If you cannot test this,
  write it in the results.
- [ ] In dark mode, the screens look the same as before.

## 7. Privacy and scope

Look through the changed files in the pull request.

- [ ] No package was added.
- [ ] The app saves only `welcome_seen`. The database has no new table.
- [ ] Nothing is written to a log, also when reading or saving fails.
- [ ] Nothing from "What we do not build" in `requirements.md` was added.

## 8. Ready to merge

- [ ] All checks in sections 1 to 7 pass.
- [ ] The results are written at the end of this file: the simulator and emulator, their
  system versions, the date, and what was not checked.
- [ ] The owner has walked through the app, or watched someone do it.
- [ ] The owner said yes to the look (section 5).
- [ ] The documents in task group 7 of `plan.md` are updated.
- [ ] Phase 4 is ticked off in `specs/roadmap.md`.
- [ ] The branch has the latest changes from `origin/main`, and `npm run check` still
  passes.
- [ ] The checks on the pull request are green.
- [ ] The owner said yes to the merge.

**Not checked in this phase:** real phones. We use the simulator and the emulator.
