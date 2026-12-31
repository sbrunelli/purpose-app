# Phase 4: Welcome. Plan

This file says **how** to build the phase. Read `requirements.md` first.

- Do the task groups in order.
- Each group ends with **Done when**. Do not go on before that is true.
- Run all commands from the top folder of the repository.
- Work on the branch `phase-04-welcome`. It already exists.
- Commit only when the owner is happy. Push to `fork`, never to `origin`.

**Is your Mac new to this project?** First do task group 1 in
[the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).

**The files at a glance:**

| File | Job |
|---|---|
| `app/_layout.tsx` | Reads the setting. Decides: Welcome screens or stand-in screen |
| `app/index.tsx` | The stand-in screen. Phase 6 turns it into Home |
| `app/welcome/index.tsx` | Screen 1 |
| `app/welcome/step-1.tsx`, `step-2.tsx`, `step-3.tsx` | Screens 2, 3 and 4 |
| `src/components/WelcomeScreen.tsx` | The layout that all four screens share |
| `src/components/Button.tsx` | Gets the second style, "Secondary" |
| `src/welcome.ts` | Lets screen 4 tell the app that Welcome is done |
| `assets/illustrations/` | Gets three new pictures |

---

## 1. Get the pictures

1. Run `npm ci` to install the packages.
2. Ask the owner for the items in section 7 of `requirements.md`: three SVG files, and
   a yes that the four frames did not change.
3. If a frame changed, stop. Update `requirements.md` with the owner first.
4. Save the files as `coral.svg`, `sea-sun.svg` and `eye.svg` in
   `assets/illustrations/`. Also replace the old ones in
   `.claude/skills/figma-ui/assets/illustrations/`.
5. Make three PNG sizes of each picture. This works on every Mac:

   ```sh
   cd assets/illustrations
   for name in coral sea-sun eye; do
     sips -s format png --resampleHeightWidth 346 346 $name.svg --out $name.png
     sips -s format png --resampleHeightWidth 692 692 $name.svg --out $name@2x.png
     sips -s format png --resampleHeightWidth 1038 1038 $name.svg --out $name@3x.png
   done
   cd ../..
   ```

6. Open the PNG files. Compare their colours with `welcome-1.png`, `welcome-2.png` and
   `welcome-3.png` in `.claude/skills/figma-ui/references/screens/`.

**Done when:** there are nine new PNG files. Their colours match the Figma screens, and
their background is see-through.

## 2. Add the second button style

1. In `src/components/Button.tsx`, add an optional setting `variant`. It is `'primary'`
   or `'secondary'`. If nobody sets it, it is `'primary'`.
2. Secondary has a `canvas` fill, a 1 wide `violet` outline and `violet` text. Size,
   corners and text style are the same as Primary.
3. The pressed look is the same as for Primary: a little lighter on iPhone, a ripple on
   Android.

**Done when:** `npm run typecheck` passes. The button on screen 1 looks as before.

## 3. Build the shared layout

1. Create `src/components/WelcomeScreen.tsx`. Move the layout from `app/index.tsx` into
   it. Leave out the test line and all code that belongs to it.
2. It takes these values: background, picture, label (optional), title, text, button
   label, button variant, and what to do on a tap.
3. If there is a label, put it above the title, 8 apart. Use style `label` and colour
   `violet`. The gap between title and text stays 16.
4. Change the gaps at the sides of the words. "Generate impact" is 311 wide and must
   stay on one line:

   | Phone width | Left | Right |
   |---|---|---|
   | Less than 390 | 24 | 16 |
   | 390 or more | 48 | 24 |

5. Keep the rest: the picture is at most 346 high and shrinks first. The screen scrolls
   only if large text does not fit.

**Done when:** `npm run typecheck` passes.

## 4. Add the four screens

1. Create the four files in `app/welcome/`. Each one uses `WelcomeScreen`. Take the
   words, colours and pictures from section 3 of `requirements.md`.
2. The buttons on screens 1 to 3 open the next screen:

   ```tsx
   router.navigate('/welcome/step-1');
   ```

   **Watch out:**
   - Use `navigate`, not `push`. With `push`, a fast double tap opens the same screen
     twice.
   - Keep four separate files. With one file for all screens, `navigate` replaces the
     screen, and people cannot go back.

3. Do not add code for going back. The phone does it.

**Done when:** all four files exist, and `npm run typecheck` passes. You can try the
screens after task group 5.

## 5. Show them only once

1. Replace all of `app/index.tsx` with the stand-in screen. Add a comment that Phase 6
   replaces it.
2. In `app/_layout.tsx`, read `getWelcomeSeen()` once, when the app starts. Keep the
   answer in a state called `seen`:
   - Before the answer is there, show an empty view with the background `yellowLight`.
   - If reading fails, use `false`. Do not log the details.
3. Let the answer decide which screens exist:

   ```tsx
   <Stack screenOptions={{ headerShown: false }}>
     <Stack.Protected guard={seen}>
       <Stack.Screen name="index" />
     </Stack.Protected>
     <Stack.Protected guard={!seen}>
       <Stack.Screen name="welcome/index" />
       <Stack.Screen name="welcome/step-1" />
       <Stack.Screen name="welcome/step-2" />
       <Stack.Screen name="welcome/step-3" />
     </Stack.Protected>
   </Stack>
   ```

   When `seen` becomes `true`, Expo Router closes the Welcome screens and opens the
   stand-in screen. People cannot go back to them.
4. Create `src/welcome.ts` with a small React context. It gives screen 4 one function,
   `finishWelcome()`. The function itself lives in `app/_layout.tsx`:
   1. Call `saveWelcomeSeen()` and wait for it.
   2. Set `seen` to `true`, **also if saving failed**. Do not log the details.
5. The button on screen 4 calls `finishWelcome()`. It does not open a screen itself.

**Done when:** on the iPhone simulator and the Android emulator, you can walk from screen
1 to the stand-in screen. After a full restart, the stand-in screen shows at once.

Your simulator may still have "welcome seen" from Phase 3. Delete the app from it first.

## 6. Add the tests

1. Replace the tests in `__tests__/index.test.tsx`. They test the old test line. Rename
   the file to `welcome.test.tsx`.
2. Write these tests:

   | Test | It proves that |
   |---|---|
   | First start | Screen 1 shows, with its picture, title, text and button |
   | Walk forward | Each button opens the next screen, with the right label, title, text and button |
   | Go back | From screen 3, back shows screen 2, and then screen 1 |
   | Double tap | Two fast taps open the next screen once. One step back is enough |
   | Stop halfway | On screens 1 to 3, a tap saves nothing |
   | Finish | "I'm ready to start!" saves the setting and shows the stand-in screen |
   | Back after finish | There is nothing to go back to |
   | Later start | The stand-in screen shows. Welcome does not |
   | Waiting | Before the setting is read, neither Welcome nor the stand-in screen shows |
   | Reading fails | Screen 1 shows |
   | Saving fails | The stand-in screen still shows |

3. In `__tests__/Button.test.tsx`, add a test for the Secondary style.
4. Do not change `__tests__/database.test.ts`. It must still pass.

**Done when:** `npm run check` passes. Also run the design check. It must end with
"0 to fix":

```sh
node .claude/skills/figma-ui/scripts/check-ui.mjs
```

## 7. Update the documents

1. `specs/2026-12-31-phone-remembers/validation.md`: the open backup tests (sections 4
   and 5) use the test line, which is now gone. Add this note at the top of both
   sections:

   > Since Phase 4 there is no test line. **To save "yes"**, tap through to the stand-in
   > screen. **After a new start**, the stand-in screen means "yes" and the first
   > Welcome screen means "no".

2. `docs/architecture/decisions/decision-register.md`: add two rows under "Product", with
   status Decided and source "Owner, 2026-12-31".
   - **D066:** "The last Welcome button, 'I'm ready to start!', saves 'welcome seen'. A
     person who stops halfway sees the Welcome screens again."
   - **D067:** "The Welcome texts follow Figma. Only three language mistakes are fixed.
     'Your community' stays, and is checked again before public launch."
3. `docs/open-questions.md`, section E:
   - **F7:** add "Kept for the first MVP (D067)." Leave only "before public launch" as
     the phase.
   - **F8:** add "Solved: no name field."
   - **F9:** add "The Welcome title follows Figma. Home is still open." Leave only 6 as
     the phase.
   - **F10:** remove "Trough" from the list, because the app has it right.
4. `docs/product/screens.md` (S1 and S2), `docs/product/navigation.md` and `README.md`
   (section 6): replace the two old Welcome screens and the name field with "4 Welcome
   screens, see `specs/2026-12-31-welcome/`".
5. `specs/roadmap.md`, Phase 6: add "Replace the stand-in screen from Phase 4."
6. `.claude/skills/figma-ui/references/components.md`: fill in the "Code" column for the
   button and the pictures. The rainbow is now used in `app/welcome/index.tsx`.
7. `.claude/skills/figma-ui/references/native-patterns.md`: "`app/index.tsx` shows how"
   becomes "`src/components/WelcomeScreen.tsx` shows how".
8. `.claude/skills/figma-ui/references/figma-sync.md`: write down that the three pictures
   were replaced, with the date.

**Done when:** the documents agree with `requirements.md`.

## 8. Check and finish

1. Do every check in `validation.md`.
2. Show the owner the app and the side-by-side pictures.
3. When the owner is happy, commit and push to `fork`. If Git does not know `fork`, add
   it first:

   ```sh
   git remote add fork https://github.com/martaandreoni-design/purpose-app.git
   ```

4. Tick off Phase 4 in `specs/roadmap.md`, and commit.
5. Merge any new changes from `origin/main` into the branch. Run `npm run check` again.
6. Open the pull request only when the owner says so.

**Done when:** everything in "Ready to merge" in `validation.md` is ticked.
