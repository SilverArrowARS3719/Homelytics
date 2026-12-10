# Combined app handoff

- Branch: `integrate/combine` (also pushed to `main` for Vercel)
- UI source of truth: `work/claude` (shell, tokens, parent/child screens)
- Supporting screens from `work/codex`: garden, companion, challenges, timeline, household rules, wired into Claude's navigation and demo repository
- Cursor domain/Supabase repository was not swapped in. Its contract differs from the UI repository, so the app runs in demo mode without Supabase keys.

## Run

```bash
npm install
npm run dev
npm run build
```

Env names (optional; demo mode needs none): `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
