# Phase 1: The app starts. Plan

This file says **how** to build the phase. Read `requirements.md` first.

- Do the task groups in order.
- Each group ends with **Done when**. Do not go on before that is true.
- Run all commands from the top folder of the repository, unless a step says
  otherwise.
- Work on the branch `phase-01-app-starts`. It already exists.
- Commit only when the owner is happy. Push to `fork`, never to `origin`.

---

## 1. Prepare the Mac

You do this once per Mac. Skip what you already have.

1. Check Node with `node -v`. You need version 24.
2. Install **Xcode** from the App Store. Version 26.4 or newer is needed. Open it
   once, and install an iOS simulator when it asks.
3. Install **Java 17**:

   ```sh
   brew install --cask zulu@17
   ```

4. Install **Android Studio** from <https://developer.android.com/studio>. Choose
   the "Standard" setup.
5. In Android Studio, open **Settings > Languages & Frameworks > Android SDK**.
   - In **SDK Platforms**, tick "Show package details". Then choose
     **Android SDK Platform 37.0**.
   - In **SDK Tools**, check that **Android SDK Build-Tools** and
     **Android Emulator** are installed.
6. Add these lines to `~/.zshrc`. Then open a new terminal window.

   ```sh
   export JAVA_HOME=/Library/Java/JavaVirtualMachines/zulu-17.jdk/Contents/Home
   export ANDROID_HOME=$HOME/Library/Android/sdk
   export PATH=$PATH:$ANDROID_HOME/emulator:$ANDROID_HOME/platform-tools
   ```

7. In Android Studio, open **Device Manager**. Create one virtual phone and start
   it.

If something fails, see Expo's guide:
<https://docs.expo.dev/get-started/set-up-your-environment/>. Choose "Development
build", and build on your own computer.

**Done when:** `java -version` shows 17, `adb --version` shows a version, and
both the iPhone simulator and the Android emulator open.

## 2. Create the app

1. Create a new project in a **temporary folder**, not in this repository. The
   tool adds its own `README.md`, Git data and other files. They must not replace
   ours.

   ```sh
   cd "$(mktemp -d)"
   npx create-expo-app@latest purpose-app --template blank-typescript@sdk-58
   ```

2. Copy only these into the repository: `package.json`, `package-lock.json`,
   `app.json`, `tsconfig.json` and the `assets/` folder. Do not copy `README.md`,
   `AGENTS.md`, `CLAUDE.md`, `.claude/` or `.git/`.
3. Replace the content of our `.gitignore`. Today it is made for Python, and it
   hides every folder called `lib/`. Use the `.gitignore` from the new project.
   Then make sure that it contains these lines:

   ```
   node_modules/
   .expo/
   dist/
   expo-env.d.ts
   /ios
   /android
   .DS_Store
   .env
   .env.*
   ```

   `.DS_Store` is a Mac system file that was saved in Git by mistake. Stop tracking
   it with `git rm --cached .DS_Store`. The file stays on your Mac.

4. Run `npm install`.
5. Add Expo Router:

   ```sh
   npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
   ```

6. In `package.json`, set `"name"` to `"purpose-app"` and `"main"` to
   `"expo-router/entry"`.
7. In `app.json`, inside `"expo"`, set these values. Keep the icon settings that
   are already there.

   | Setting | Value |
   |---|---|
   | `name` | `My Purposeful Life` |
   | `slug` | `purpose-app` |
   | `scheme` | `purposeapp` |
   | `platforms` | `["ios", "android"]` |
   | `orientation` | `portrait` |
   | `userInterfaceStyle` | `light` |
   | `ios.bundleIdentifier` | `com.mypurposefullife.app` |
   | `android.package` | `com.mypurposefullife.app` |
   | `plugins` | must include `"expo-router"` |

8. In `tsconfig.json`, check that `"strict"` is `true`.
9. Create a file called `.nvmrc` that contains only `24`. It tells people and
   GitHub which Node version to use.

**Done when:** `npx expo-doctor` finds no problems, and `git status` does not list
`node_modules/`, `ios/` or `android/`.

## 3. Build the screen

1. Create `app/_layout.tsx`. It sets up Expo Router and hides the default top bar.
2. Create `app/index.tsx`. It shows "My Purposeful Life" in the middle.
   - Use the safe area, so that the text stays clear of the camera and the clock.
   - Mark the text as a heading with `accessibilityRole="header"`.
   - Do not turn off text scaling.
3. Do not create a theme file or shared components. Phase 2 does that.
4. In `package.json`, set these scripts:

   ```json
   "start": "expo start",
   "ios": "expo run:ios",
   "android": "expo run:android"
   ```

5. Run `npm run ios`. If Expo asks to install CocoaPods, say yes. This is a tool
   that iOS builds may need.
6. Start the Android emulator. Then run `npm run android`.

The first build is slow. Later, `npm start` is enough if you change only
TypeScript files. Build again after you change `app.json` or add a package with
native code.

**Done when:** the app name shows on the iPhone simulator and on the Android
emulator.

## 4. Add the checks

1. Set up lint by running `npx expo lint`. Say yes when it offers to install
   ESLint.
2. Install the test tools:

   ```sh
   npx expo install jest-expo jest @types/jest --dev
   ```

3. Install **React Native Testing Library**, version 14 or newer. Expo Router
   needs this version in SDK 58. Follow its quick start, because it also needs a
   helper package:
   <https://callstack.github.io/react-native-testing-library/docs/start/quick-start>
4. In `package.json`, add `"jest": { "preset": "jest-expo" }`.
5. In `tsconfig.json`, add `"types": ["jest"]` to `compilerOptions`.
6. Create `__tests__/index.test.tsx`. Never put tests inside `app/`, because Expo
   Router treats every file there as a screen. The test:
   - opens the app at `/` with `renderRouter` from `expo-router/testing-library`
   - checks that there is a heading with the text "My Purposeful Life".
7. In `package.json`, add these scripts:

   ```json
   "typecheck": "tsc --noEmit",
   "lint": "expo lint",
   "test": "jest",
   "check": "npm run typecheck && npm run lint && npm test"
   ```

**Done when:** `npm run check` passes. It must also fail when you change the text
on the screen. Try this once, then undo it.

## 5. Run the checks on GitHub

1. Create `.github/workflows/checks.yml`. It must:
   - run on every push and every pull request
   - have read-only access (`permissions: contents: read`)
   - use the Node version from `.nvmrc`
   - run `npm ci`, and then `npm run check`.
2. Do not add secrets.
3. Open the **Actions** tab of the `fork` repository on GitHub. If GitHub asks,
   allow workflows to run.
4. When the owner is happy with the work so far, commit and push to `fork`.

**Done when:** the push shows a green check mark on GitHub.

## 6. Update the documents

1. In `README.md`, add a section called "Run the app". Include:
   - what to install, with a link to task group 1 of this plan
   - `npm install`, `npm run ios`, `npm run android`, `npm start` and
     `npm run check`, with one sentence about each
   - how to run the app on a real Android phone (see `validation.md`).
2. In `docs/architecture/decisions/decision-register.md`:
   - set D051 (Expo Router) to Decided
   - split D060. GitHub Actions, Jest and React Native Testing Library become
     Decided. EAS, Maestro and Sentry stay Proposed.
3. In `specs/tech-stack.md`, remove `[PROPOSED]` from Expo Router, Jest, React
   Native Testing Library and GitHub Actions. Keep it on the others.

**Done when:** the documents agree with section 5 of `requirements.md`.

## 7. Check and finish

1. Do every check in `validation.md`.
2. Show the app to the owner.
3. Tick off phase 1 in `specs/roadmap.md`, and commit.
4. Merge any new changes from `origin/main` into the branch. Run `npm run check`
   again.
5. Open the pull request only when the owner says so.

**Done when:** everything in "Ready to merge" in `validation.md` is ticked.
