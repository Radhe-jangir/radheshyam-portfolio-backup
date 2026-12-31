# Deploying as a Separate Backup Portfolio (All Features Working)

This repository is set up to deploy **completely separately** from your official `https://radheshyam.is-a.dev` portfolio (`radheshyam-portfolio`) so you can test, customize, and promote it whenever you're ready.

- Search engine indexing is **OFF (`allowIndexing: false`) by default** so this backup URL will not compete with your official portfolio in Google Search.
- When you decide to promote this site to your official domain, toggle **Allow Search Engine Indexing** ON inside `/admin → SEO & Settings`, and point `radheshyam.is-a.dev` (or merge into `radheshyam-portfolio`).

---

## Step 1: Create a Separate GitHub Repository

1. On GitHub, create a **new empty repository** (for example: `radheshyam-portfolio-backup`).
   *(Leave "Add a README" unchecked.)*
2. From `x:\trial portfolio`, push this folder to that new repo:

```powershell
git branch -M main
git remote add origin https://github.com/Radhe-jangir/radheshyam-portfolio-backup.git
git push -u origin main
```

---

## Step 2: Set Up Supabase (Required for Persistent Features on Vercel)

Vercel uses a read-only serverless filesystem. Connecting a free **Supabase** project ensures **every feature works permanently in production**:
- `/admin` edits (Profile, Projects, Experience, Education, Skills, Appearance, Sections, Blog, SEO)
- File uploads (Portrait photo, Resume PDF, Project screenshots, Certificates)
- Contact form submissions → `/admin` Inbox
- Real visit analytics counter
- JSON Backup export & restore

1. Go to https://supabase.com and create a new free project (e.g. `radhe-backup-portfolio`).
2. Open **SQL Editor** → paste the entire contents of `supabase/schema.sql` → click **Run**.
   *(This creates `portfolio_site`, `contact_messages`, `visit_stats`, RLS policies, and the public `portfolio-assets` Storage bucket.)*
3. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` *(keep secret — server-side only!)*

---

## Step 3: Deploy Separately on Vercel

1. Go to https://vercel.com/new and import your new **`radheshyam-portfolio-backup`** repository.
2. Under **Environment Variables**, add:

| Name | Value |
| --- | --- |
| `ADMIN_EMAIL` | Your admin email (e.g. `admin@radheshyam.is-a.dev`) |
| `ADMIN_PASSWORD` | A strong unique password |
| `ADMIN_SESSION_SECRET` | Random 32+ char string (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`) |
| `NEXT_PUBLIC_SUPABASE_URL` | From Supabase API settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | From Supabase API settings |
| `SUPABASE_SERVICE_ROLE_KEY` | From Supabase API settings |
| `NEXT_PUBLIC_SITE_URL` | Your Vercel backup URL (e.g. `https://radheshyam-portfolio-backup.vercel.app`) |

3. Click **Deploy**.
4. Open `https://<your-backup-url>/admin`, sign in with your `ADMIN_EMAIL` and `ADMIN_PASSWORD`, verify the top bar badge reads **`Supabase Connected`**, and test saving & uploading!

---

## Step 4 (Later): Promoting This Backup to Your Official Portfolio

Option A — **Swap Domain on Vercel (Fastest):**
1. Add `radheshyam.is-a.dev` to this Vercel project (or update the DNS record in `is-a.dev`).
2. Update `NEXT_PUBLIC_SITE_URL=https://radheshyam.is-a.dev` in Vercel env vars and redeploy.
3. In `/admin → SEO & Settings`, check **Allow Search Engine Indexing** and click **Save & Publish**.

Option B — **Merge Into Your Official Repo:**
- Export your customized content from `/admin → SEO & Settings → Export JSON Backup`.
- Copy this codebase into a branch of `Radhe-jangir/radheshyam-portfolio` and keep the same Supabase env vars so zero data is lost.
