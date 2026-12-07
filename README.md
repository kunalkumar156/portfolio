# kishor-kunal-portfolio

Personal site of Kishor Kunal — product engineer and AI evaluation engineer.
Live at **https://kishor-kunal-portfolio.vercel.app**.

## Stack

Next.js 14 (Pages Router) · React 18 · TypeScript · Tailwind CSS 3.4 · Framer Motion

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Updating content

All copy lives in **`src/data/site.ts`**: profile, stats, projects, experience,
credentials, toolbox and blog posts. Components in `src/components` only handle
layout and motion, so most updates never touch them.

- Project screenshots: `public/work/*.jpg` (1440×900 captures of the live sites)
- Portrait: `public/kishor.png` (background removed)
- Résumé: `public/resume.pdf`
- Social share image: `public/og.png` (1200×630)

If the domain changes, update `SITE_URL` in `src/data/site.ts` so canonical and
Open Graph URLs stay absolute.
