# John Michael Francisco: Portfolio

A one-page portfolio built with Next.js and Tailwind, ready to deploy on Vercel.

## Edit your content

Everything on the site (summary, jobs, projects, skills, education, social links) lives in one file:

**`src/data/profile.ts`**

- **Add JobStreet or Indeed:** add a line to the `socials` list, e.g.
  `{ label: "JobStreet", href: "https://...", icon: "jobstreet", handle: "John Michael" },`
  (use `icon: "indeed"` for Indeed).
- **Update your CV:** replace `public/John-Michael-Francisco-CV.pdf` (keep the same name).

## Run it on your computer

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy to Vercel (free)

**Option A: through GitHub (recommended, auto-updates on every push)**
1. Create a new repository on GitHub, e.g. `portfolio`, and upload this folder to it
   (or run `git remote add origin <your repo URL>` then `git push -u origin main`).
2. Go to https://vercel.com/new, sign in with GitHub, pick the repository and click **Deploy**.
   Vercel detects Next.js automatically; no settings needed.
3. You get a link like `john-michael-francisco.vercel.app`. Rename it under
   Project → Settings → Domains.

**Option B: from the command line**
```bash
npm i -g vercel
vercel login
vercel --prod
```

After it's live, put the link in your LinkedIn "Contact info" and Featured section, your GitHub profile, and your JobStreet/Indeed profiles.
