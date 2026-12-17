# Portfolio

A dark, minimal personal portfolio built with modern web tooling.

## Tech stack

| | |
|---|---|
| **Framework** | Next.js 16 (App Router, React Server Components, static prerendering) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Animation** | Motion (Framer Motion) — scroll reveals, layout animations, springs |
| **Smooth scroll** | Lenis |
| **Command palette** | cmdk (Ctrl/⌘ + K) |
| **Icons** | Lucide |
| **SEO** | Metadata API, dynamic Open Graph image, sitemap, robots.txt, JSON-LD |
| **Hosting** | Vercel |

## Edit your content

Everything — name, intro, experience, projects, skills, education, certifications, links — lives in
**`src/data/portfolio.ts`**. Put your resume at `public/resume.pdf`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Deploy

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo → **Deploy**.
3. Update `siteUrl` in `src/data/portfolio.ts` to your Vercel URL and push again.
