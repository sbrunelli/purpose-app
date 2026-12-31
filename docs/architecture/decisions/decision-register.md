# Decision register

Single place to see the status of key decisions. Claude should not infer a
decision's status from scattered prose; it should check here.

> **Owner check needed.** Statuses below are transcribed from the tags in the
> v0.4 requirements. Confirm them with the product owner before the
> constitution treats them as authoritative. Update this file (and add an ADR
> under this folder for significant technical decisions) whenever a status
> changes.

Status values: `Decided` · `Proposed` · `Assumption` · `Open` · `Future` ·
`Rejected`

## Product

| ID | Decision | Status | Rationale / source |
|---|---|---|---|
| D001 | Program title "A path to purposeful, whole life" | Decided | v0.4 §1 |
| D002 | App name "My Purposeful Life" | Decided | Owner, 2026-12-31 |
| D003 | Launch in English; Switzerland and wider Europe | Decided | v0.4 §2; country list open |
| D004 | Target age: 18+ for launch | Decided | Owner, 2026-12-31 — answers Q1 |
| D005 | First MVP = path "Know Thyself" built, not launched publicly; other 4 paths visible with "Coming soon" | Decided | v0.4 §7, §8.3; public launch moved out by Owner, 2026-12-31 |
| D006 | Two tabs in MVP (Path, You); Learn tab hidden | Decided | v0.4 §8 |
| D007 | Step 1 usable without login; login required to unlock Steps 2–5 | Decided, but accounts are not in the first MVP | v0.4 §12; Owner, 2026-12-31 — see D028 |
| D008 | Steps unlock sequentially | Assumption | v0.4 §8.2 |
| D009 | Life Timeline uses Erikson's 8 stages, max **5** events per stage (was 3) | Decided | v0.4 §9 S5; limit changed by Owner, 2026-12-31 |
| D010 | Values: 50 visible by default, expandable, searchable; max **10** (was 5) | Decided | v0.4 §9 S6; limit changed by Owner, 2026-12-31 |
| D011 | Purpose statement: 1 per generation, up to 3 regenerations, editable | Decided | v0.4 §9 S8, §13 |
| D012 | Exercise completion rules (≥3 events, ≥3 values) | Assumption | v0.4 §9 |
| D013 | Step state shown with "in progress" cue; no "Pause path" | Decided | v0.4 §8.1 |
| D014 | Welcome flow = the 4 Figma screens (1 intro + 3 steps); replaces the 2 screens in v0.4 | Decided | Owner, 2026-12-31 |
| D015 | Journey = 3 steps holding paths: Start with yourself (Know Thyself, Know your now); Experiment in action (Set your mindset, Prepare to act); Generate impact at scale (Design in motion + one path to be defined) | Decided | Owner, 2026-12-31 |
| D016 | "Inspiring people" cards with names, photos and statements in the first MVP; clear rights and check texts before public launch | Decided | Owner, 2026-12-31 |
| D017 | First MVP extras: You tab, purpose image, reminder. PDF summary later | Decided | Owner, 2026-12-31 — answers Q15 |
| D018 | Success criteria | Open | Owner will define later |
| D019 | Build order: exercise by exercise, AI included | Decided | Owner, 2026-12-31 |

## Data and accounts

| ID | Decision | Status | Rationale / source |
|---|---|---|---|
| D020 | Anonymous users: all data on device only, nothing on server | Decided | Privacy and ownership — v0.4 §12.1 |
| D021 | Upload of local data on registration only after confirmation | Decided | v0.4 §12.1 |
| D022 | Account-linking conflicts: ask each time; no auto-merge | Decided | v0.4 §12.4 |
| D023 | Minimal anonymous server session for AI rate limiting | Assumption | v0.4 §12.3 |
| D024 | Sign-in methods: email, Apple, Google | Assumption | v0.4 §12.4 |
| D025 | Ongoing sync: last-write-wins per exercise response | Proposed | v0.4 §14.2 — Q6 |
| D026 | User content, accounts, backups and server functions hosted in Zurich; logs without user text may be in the EU; AI abroad after consent | Decided | v0.4 §15; scope set by Owner, 2026-12-31 — answers Q2 |
| D027 | Artefacts versioned; stale on upstream change; never silently overwritten | Decided | v0.4 §11 |
| D028 | Accounts and sync are not in the first MVP; they come before public launch | Decided | Owner, 2026-12-31 |
| D029 | Phone data is kept out of iCloud and Google backups | Decided | Owner, 2026-12-31 — answers Q4 |

## AI

| ID | Decision | Status | Rationale / source |
|---|---|---|---|
| D030 | AI for synthesis only; no open-ended chat | Decided | Principle 1 |
| D031 | AI server-side only; no API key in the app | Decided | v0.4 §13 |
| D032 | Claude (Anthropic) as the MVP AI provider | Decided | v0.4 §7.1 |
| D033 | Multiple AI providers (Mistral, Apertus) / Swiss-EU-only mode | Future | Out of MVP — scope of abstraction is Q3 |
| D034 | Just-in-time AI consent, revocable | Decided | v0.4 §13.2 |
| D035 | Equal-dignity manual path with zero AI transmission | Decided | v0.4 §13.4 |
| D036 | Personal-data scrubbing before AI (on-device + server check) | Decided | v0.4 §13.6 |
| D037 | On-device chip suggestions | Future (Proposed post-MVP) | v0.4 §13.5 |
| D038 | Regeneration "round" resets only when chips change; daily cap | Assumption | v0.4 §13.1 |

## Technical

| ID | Decision | Status | Rationale / source |
|---|---|---|---|
| D050 | React Native + Expo, TypeScript strict | Decided | v0.4 §14.1; Owner, 2026-12-31 |
| D051 | Expo Router | Decided | v0.4 §14.1; Owner, 2026-12-31 |
| D052 | TanStack Query + Zustand | Rejected for the first MVP | Add only on real need — Owner, 2026-12-31, Q5 |
| D053 | SQLite as the only local storage; no MMKV | Decided | Owner, 2026-12-31 — answers Q5 |
| D054 | Supabase (Auth, Postgres, Edge Functions), Zurich region | Decided | Owner, 2026-12-31; region confirmed in Supabase docs — Q2 |
| D055 | Zod for shared schemas | Proposed | v0.4 §14.1 |
| D056 | Content as versioned JSON, validated in CI, bundled for offline | Decided (principle) / Proposed (format) | Principle 7 |
| D057 | Reusable exercise engine | Open | Validate during MVP; extract after real exercises |
| D058 | End-to-end encryption | Rejected for v1 | Would block server-side AI — v0.4 §15 |
| D059 | Server-side field-level encryption of free text | Open | v0.4 §15 |
| D060 | GitHub Actions, Jest, React Native Testing Library | Decided | Owner, 2026-12-31 |
| D061 | EAS, Maestro, Sentry | Proposed | Finalise during setup |
