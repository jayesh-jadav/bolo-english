# Cloud accounts & sync — Supabase setup

Login/register + cross-device progress sync are **optional**. Without the two
env vars below, the app runs exactly as before: anonymous, localStorage-only,
no account UI. Add them to turn on accounts.

## 1. Create a project

1. Sign up at [supabase.com](https://supabase.com) (free tier is enough).
2. Create a new project. Wait for it to provision.

## 2. Create the table

Open **SQL Editor** in the Supabase dashboard, paste the contents of
[`supabase/schema.sql`](../supabase/schema.sql), and run it. This creates one
`user_state` table (six JSONB columns, one per localStorage store) with
row-level security so each user can only touch their own row.

## 3. Enable sign-in methods

- **Email**: Authentication → Providers → Email is on by default. For the
  smoothest demo, turn **off** "Confirm email" (Authentication → Providers →
  Email) so sign-up logs the user in immediately. Leave it on for production.
- **Google**: Authentication → Providers → Google → enable, and paste a Google
  OAuth Client ID/secret (from Google Cloud Console). Add your app origin to the
  provider's redirect allow-list and to **Authentication → URL Configuration →
  Site URL / Redirect URLs** (e.g. `http://localhost:3000`).

## 4. Add the keys

Project Settings → API → copy **Project URL** and the **anon / public** key into
`.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Restart `npm run dev`. A **Log in** button appears in the nav.

## How sync works

- The app is client-only; the browser Supabase client handles auth + all
  reads/writes (secured by RLS with the user's JWT). No server session, no
  service-role key.
- **On sign-in:** if your account already has saved progress, it's pulled and
  applied (restores your progress on a new device). If the account is new/empty,
  your current guest progress is **migrated up**.
- **While signed in:** a snapshot of your six stores is pushed on a 20s interval
  and on tab-hide/close (no-op writes skipped via a content hash).
- **Source of truth** stays local on the device you're using; the server is the
  cross-device backup.

### Known limits (v1)

- No field-level merge: on a fresh login, the account's saved state wins over
  local guest progress (expected "log in and get my stuff" behaviour). A
  smarter max/merge (e.g. keep highest XP) is a future upgrade.
- The anon key is public by design (safe — RLS enforces per-user access). Never
  put the **service_role** key in `NEXT_PUBLIC_*`.
