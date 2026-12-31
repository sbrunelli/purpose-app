# Phase 1: The app starts. Validation

This file says how we know that the phase works and can be merged. You do not
need to know the project to follow it.

**Before you start:** prepare your Mac with task group 1 in `plan.md`. Then get
the branch `phase-01-app-starts` and run `npm ci` in the top folder.

If a check fails, do not merge. Fix the problem, then repeat that check.

## 1. Automatic checks

| Do this | You should see |
|---|---|
| Run `npm run check` | Types, lint and tests all pass |
| Run `npx expo-doctor` | No problems found |
| Open the latest run in the **Actions** tab on GitHub | A green check mark |

**Prove that the test works.** In `app/index.tsx`, change "My Purposeful Life" to
another text. Run `npm test`. It must fail. Then undo the change.

## 2. iPhone simulator

1. Run `npm run ios`.
2. Wait until the app opens.

- [ ] The app opens without an error message.
- [ ] "My Purposeful Life" is in the middle of a plain screen.
- [ ] The name under the app icon belongs to our app. A long name may be cut off.
- [ ] After you close the app fully and open it again, it still works.

## 3. Android emulator

1. Start the virtual phone in Android Studio, under **Device Manager**.
2. Run `npm run android`.

- [ ] All four points from section 2 are also true here.

## 4. Real Android phone

This check uses a **release build**. It runs without the Mac, like the final app.

1. On the phone, open **Settings > About phone**. Tap **Build number** seven times.
   This turns on the developer options. The menu names differ between phones.
2. In the developer options, turn on **USB debugging**.
3. Connect the phone to the Mac with a USB cable. Accept the message on the phone.
4. Run `adb devices`. The phone must be in the list, with the word `device`.
5. Run this command, and choose the phone:

   ```sh
   npx expo run:android --device --variant release
   ```

6. Unplug the cable. Turn on flight mode. Close the app fully, and open it again.

- [ ] The app opens without the Mac and without internet.
- [ ] "My Purposeful Life" is in the middle of the screen.

You can turn USB debugging off again after the check.

## 5. Easy to use for everyone

Do this on the real Android phone, and on the iPhone simulator where you can.

- [ ] With the largest text size in the phone settings, the full name can be read.
- [ ] On the Android phone, TalkBack (the screen reader) reads the name and says
  that it is a heading.
- [ ] When the phone is in dark mode, the text can still be read.

## 6. Privacy and scope

Look through the changed files in the pull request.

- [ ] There are no passwords, keys or `.env` files.
- [ ] There are no analytics, crash report or other online services.
- [ ] The app saves no data.
- [ ] `node_modules/`, `ios/` and `android/` are not in Git.
- [ ] Nothing from "What we do not build" in `requirements.md` was added.

## 7. Ready to merge

- [ ] All checks in sections 1 to 6 pass.
- [ ] The owner has seen the app on the iPhone simulator, the Android emulator and
  the real Android phone.
- [ ] Someone followed "Run the app" in `README.md`, and it worked.
- [ ] The decision register and `specs/tech-stack.md` show the confirmed tools.
- [ ] Phase 1 is ticked off in `specs/roadmap.md`.
- [ ] The branch has the latest changes from `origin/main`, and `npm run check`
  still passes.
- [ ] The checks on the pull request are green. The owner of the original
  repository may have to allow the first run.
- [ ] The owner said yes to the merge.

**Not checked in this phase:** a real iPhone. We use the simulator. Phase 3 needs
real phones, because we must prove there that data stays out of backups.
