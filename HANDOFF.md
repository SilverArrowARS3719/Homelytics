# Codex workstream handoff

## Branch and scope

- Branch: `work/codex`
- Slice: Family Garden, Personal Companion, Bonus Chore Challenges, Activity Timeline, and Household Rules UI.
- The shared scaffold was merged from `work/claude` commit `1c60cc4` so this branch uses the agreed Next.js app, logo, design tokens, routes, and repository contract.

## Implemented

- Added the Codex feature navigation and responsive shell with Homelytics branding and a persistent preview-mode notice.
- Added responsive Garden and Companion screens with family-wide, encouraging, non-competitive language.
- Added a Challenge creation and completion preview with eligibility, points, deadline, status, and an explicit parent-review step.
- Added a categorized Activity Timeline preview using sample events.
- Added Household Rules controls for review, evidence, extra chores, rewards, challenges, overdue handling, and per-child chore suitability.

## Data and contracts

- Screens currently use labeled sample data and session-only state; changes are not persisted or represented as real household events.
- The shared `HomelyticsRepository` contract has no challenge create/list interface. Challenge completion should be connected to the shared assignment/completion/review/ledger path after Cursor defines the canonical contract.
- The shared app shell does not yet mount a repository provider or active profile/session context. Replace preview fixtures with `useRepository()` data and the selected member once those are available.
- No shared contract, schema, or other agent-owned feature paths were changed by the Codex UI slice.

## Run and checks

- Run: `npm install && npm run dev`
- Checks: not run in this handoff.
- Environment variables: see `.env.example`; the preview UI does not need Supabase credentials.

## Remaining integration

- Wire each screen to the repository and active profile/session context.
- Replace the preview challenge state with the canonical challenge contract and standard parent review/ledger events.
- Replace timeline samples with `listLedger()` results and apply household-scoped, role-appropriate visibility.
- Confirm the parent settings route is incorporated into Claude's parent settings navigation.
