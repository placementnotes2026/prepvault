# PrepVault — Backend Setup Guide (Supabase)

Follow these steps in order. Takes about 15-20 minutes.

---

## STEP 1 — Create a Supabase account
1. Go to https://supabase.com
2. Click **Start your project** → sign in with GitHub or email (free, no card needed).
3. Click **New project**.
   - Name: `prepvault`
   - Database password: pick a strong one and **save it somewhere**.
   - Region: choose the one closest to you (e.g. Mumbai / Singapore).
4. Click **Create new project** and wait ~2 minutes for it to set up.

---

## STEP 2 — Get your API keys
1. In your project, go to **Project Settings** (gear icon) → **API**.
2. Copy two values:
   - **Project URL** (looks like `https://abcd1234.supabase.co`)
   - **anon public key** (a long string under "Project API keys")

---

## STEP 3 — Put keys in your project
1. In the `prepvault` folder, make a copy of `.env.example` and name it `.env`:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` in a text editor and fill in:
   ```
   VITE_SUPABASE_URL=https://abcd1234.supabase.co
   VITE_SUPABASE_ANON_KEY=your-long-anon-key
   VITE_ADMIN_EMAIL=your-real-email@gmail.com
   ```
   ⚠️ `VITE_ADMIN_EMAIL` is the email **you** will sign up with. Only this email can upload notes.

---

## STEP 4 — Create the database table
1. In Supabase, go to **SQL Editor** → **New query**.
2. Open the file `supabase-setup.sql` from your project, copy everything.
3. **IMPORTANT:** before running, replace `ritesh@example.com` (appears twice) with your real admin email from Step 3.
4. Paste into the SQL editor and click **Run**.
   - You should see "Success. No rows returned." That's correct.

---

## STEP 5 — Create the storage bucket (for files)
1. In Supabase, go to **Storage** → **New bucket**.
2. Name it exactly: `notes`
3. Toggle **Public bucket** ON (so notes can be read by logged-in users).
4. Click **Create bucket**.

---

## STEP 6 — Allow uploads to the bucket
1. Still in **Storage**, click your `notes` bucket → **Policies** tab.
2. Click **New policy** → **For full customization**.
3. Make ONE policy for uploads:
   - Policy name: `admin upload`
   - Allowed operation: check **INSERT**
   - Target roles: `authenticated`
   - USING / WITH CHECK expression, paste:
     ```
     (auth.jwt() ->> 'email') = 'your-real-email@gmail.com'
     ```
   - Save.
4. Make a SECOND policy for reading:
   - Policy name: `read notes`
   - Allowed operation: check **SELECT**
   - Target roles: `authenticated`
   - Expression: `true`
   - Save.

---

## STEP 7 — Run the website
```bash
cd ~/Documents/prepvault
npm install
npm run dev
```
Open the link it prints (http://localhost:5173).

---

## STEP 8 — Create your admin account
1. On the website, click **Get started** → **Create account**.
2. Sign up with the **same email** you put in `VITE_ADMIN_EMAIL`.
3. Supabase may send a confirmation email — check inbox and confirm.
   (To skip email confirmation: Supabase → Authentication → Providers → Email → turn OFF "Confirm email".)
4. Log in. You'll see the **ADMIN** badge and the **Upload notes** button.

---

## STEP 9 — Upload your notes
1. Click **＋ Upload notes**.
2. Fill in title, section, subject (and company if it's a company paper).
3. Choose a PDF or image file.
4. Click **Upload**. It appears on the site instantly.

🎉 Done! Your notes are now live and stored online.

---

## STEP 10 — (Later) Put it online for everyone
When you're ready to launch publicly, deploy free on **Vercel**:
1. Push your project to GitHub.
2. Go to https://vercel.com → Import the repo.
3. Add the 3 env variables (same as your `.env`) in Vercel settings.
4. Deploy. You get a free public link like `prepvault.vercel.app`.

(Ask me when you reach this step and I'll guide you.)

---

## Notes
- Sample English notes are still shown alongside your uploads. To remove them, edit `src/data/content.js` and empty the arrays.
- Free tier pauses after 7 days of no activity — just open the Supabase dashboard to wake it up.
