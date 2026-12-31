# Open questions, assumptions and items to verify

Consolidated register of everything not yet decided. The v0.4 document
referred to an open-questions section (§21) that was not included, so this
file replaces it.

When a question is answered: record the answer here, update the tag in the
relevant document, and update `architecture/decisions/decision-register.md`.

---

## Answers from the owner (2026-12-31)

These answers win over the older text below and in the feature specs. The
constitution in `specs/` already uses them.

| ID | Answer |
|---|---|
| Q1 | 18+ for launch. |
| Q2 | User content, accounts, backups and server functions in Zurich. Logs without user text may be in the EU. AI runs abroad, after consent. |
| Q4 | Phone data stays out of iCloud and Google backups. If the phone is lost, the data is lost. |
| Q5 | SQLite only. No MMKV, Zustand or TanStack Query in the first MVP. |
| Q15 | PDF summary is not in the first MVP. |
| Q21 | My Purposeful Life. |
| Q25 | The Figma design system is the visual direction. |

V1 is checked: Supabase lists Zurich (`eu-central-2`) for projects and for Edge
Functions. Functions run near the user unless each call asks for a region.
Supabase logs are stored in the EU.

---

## A. Critical — resolve before generating the constitution

| ID | Question | Why it matters | Where it shows up |
|---|---|---|---|
| Q1 | **Is the target audience 16+ or 18+?** The target group says 16+, the store age rating assumes 18+. | Safeguarding, consent age, privacy law, store rating, distress resources (e.g. youth lines). | README §2, `compliance/privacy-security.md` |
| Q2 | **Is Swiss hosting mandatory for *all* backend data and services** (auth, functions, logs, backups, crash reporting), or only the registered-user database? Is the Supabase Zurich region confirmed? | Drives infrastructure selection; may rule out vendors. | `compliance/privacy-security.md`, `proposed-architecture.md` §1 |
| Q3 | **Is Claude the only MVP AI provider?** Is the provider abstraction only architectural readiness (one adapter, a thin interface), or is provider switching per user an MVP requirement? (The data model includes `ai_mode = eu_only`; v0.4 §13 says the provider "can change per user setting"; §7.2 puts the Swiss/EU-only mode out of the MVP.) | Determines real AI integration scope and settings UI. | `requirements.md` §4.1, `mvp-scope.md` |
| Q4 | **What exactly are the anonymous-user persistence and recovery guarantees?** E.g. behaviour on OS backup/restore, device migration, app update, storage pressure; is export the only recovery route? | Fundamental to the local data architecture and to honest user messaging. | `requirements.md` §2 |
| Q5 | **What is the responsibility split between Zustand, TanStack Query, SQLite and MMKV** — and are all four needed? | Prevents unnecessary architectural complexity. | `proposed-architecture.md` §1 |

## B. Important — resolve early (affects design of core flows)

| ID | Question | Notes |
|---|---|---|
| Q6 | How does ongoing sync (proposed last-write-wins per exercise response) relate to the decided "ask each time" account-linking rule? Which applies when, e.g., the same account is used on two phones? | Linking moment = ask; ongoing sync = ? |
| Q7 | Do steps unlock sequentially? `[ASSUMPTION]` | `user-journey.md` §3 |
| Q8 | Can users open Step 1 exercises out of order, with only a gentle prompt for missing prerequisites? `[ASSUMPTION]` | `user-journey.md` §3 |
| Q9 | Completion rules: ≥3 timeline events, ≥3 values? `[ASSUMPTION]` | exercise specs |
| Q10 | Keep the "Key defining moment of fulfillment" field as one optional field after the stages? `[ASSUMPTION]` | `exercises/life-timeline.md` |
| Q11 | Values: allow a free-text custom value; no ranking in MVP? `[ASSUMPTION]` | `exercises/top-values.md` |
| Q12 | Regeneration round resets only when chips change, plus a server-side daily cap? What is the cap? `[ASSUMPTION]` | `exercises/purpose-statement.md` |
| Q13 | Minimal anonymous server session for AI rate limiting — acceptable? `[ASSUMPTION]` | `requirements.md` §2.4 |
| Q14 | Sign-in methods: email, Apple, Google? `[ASSUMPTION]` | `requirements.md` §2.5 |
| Q15 | Is the PDF "Know Thyself summary" export in the MVP? `[TBD]` | `requirements.md` §3 |
| Q16 | Distress detection approach (keyword list vs classifier; on-device vs within the consented AI call)? `[TBD]` | `compliance/privacy-security.md` |
| Q17 | Server-side field-level encryption of free text: yes or no? Local database encryption? `[TBD]` | `compliance/privacy-security.md` |
| Q18 | Manual-mode UI for Red Thread and Purpose (exact screens). `[TBD later]` | exercise specs |
| Q19 | Hamburger-menu contents move to the You tab? `[ASSUMPTION]` | `navigation.md` |
| Q20 | Which NFR thresholds are hard acceptance gates vs aspirational targets (cold start 2.5 s, 60 fps, 500 ms autosave)? | `requirements.md` §6 |

## C. Can wait for the relevant feature spec

| ID | Question |
|---|---|
| Q21 | App name. |
| Q22 | Exact launch country list. |
| Q23 | Final focus-area list (Step 4) and whether users can add their own. |
| Q24 | "Coming soon" copy for locked steps. |
| Q25 | Mood / visual direction confirmation. |
| Q26 | Android minimum API level. |
| Q27 | Which additional languages and when (German / French / Italian). |
| Q28 | Appendix A (placeholder list of 100 values) — **missing from the provided PDF**; needs to be supplied. |
| Q29 | Original section §13.3 is referenced (AI processing location "depends on the chosen mode and provider (13.3)") but missing — presumably described AI modes. Confirm whether any content was lost. |

## D. External facts to verify `[VERIFY]`

| ID | Item |
|---|---|
| V1 | Supabase Swiss region (Zurich) availability and which services run there. |
| V2 | Current App Store rule on Sign in with Apple when other social logins are offered. |
| V3 | nDSG/FADP and GDPR obligations — privacy review by a professional. |
| V4 | Data-processing agreement and transfer safeguards with each AI provider; provider's no-training terms. |
| V5 | EU AI Act disclosure obligations as of launch. |
| V6 | Swiss crisis resources (143, 147, 144, 112) and per-country equivalents for other launch markets. |
| V7 | The Carl Jung quote and its attribution on the completion screen. |
| V8 | Apple requirement for in-app account deletion and data export. |

## E. Figma and docs disagree

Found on 2026-12-31. Resolve each one in the phase that builds the screen.

| ID | Issue | Phase in `specs/roadmap.md` |
|---|---|---|
| F1 | Life stage ages differ: docs say Infancy 0–1, Figma says 0–3 and 0–5. The docs are used until this is fixed. | 8 |
| F2 | White text on the mid-green timeline card fails WCAG AA (2.4:1). | 8 |
| F3 | The tip says "at least five" experiences. The completion rule assumes 3 (Q9). | 11, 12 |
| F4 | Patterns: docs have three groups, Figma has one list. | 17 |
| F5 | Figma shows a Learn tab. The docs hide it (D006). The docs are used. | 6 |
| F6 | The success screen says "STEP 1 COMPLETED" after one path. Step 1 now holds two paths (D015). | 30 |
| F7 | The welcome text mentions "your community". There is no community in the MVP. | 4; again before public launch |
| F8 | The welcome screens have no name field. The docs have an optional one. The first MVP does not ask for a name. | 4 |
| F9 | Titles differ: "Design a meaningful life" / "Meaningful life" vs "A path to purposeful, whole life" (D001). | 4, 6 |
| F10 | Typos in Figma: "red threat", "Frienship", "complete all tree", "Trough", "Congratulation"; "Authenticity" appears twice. | When each screen is built |
| F11 | "Step 3: Generate impact at scale" needs one more path. | After the first MVP |
| F12 | Photos and statements of real people need rights and a source, best before testers see them. | 25 |
