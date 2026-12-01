# Portfolio

Next.js + TypeScript + Tailwind CSS. Needs Node.js 20.9 or newer.

## Run locally

    npm install
    npm run dev        # http://localhost:3000

Before pushing:

    npm run lint
    npm run build

## Deploy to Vercel

1. Create an empty GitHub repository, then:

       git init
       git add .
       git commit -m "Portfolio"
       git branch -M main
       git remote add origin <your-repo-url>
       git push -u origin main

2. In Vercel: Add New > Project > import the repository > Deploy. Keep the default settings.

No environment variables are required.

## Where to edit

- Text, links, projects, skills, experience: `src/content/site.ts`
- Colours, hero, dock and carousel size: `src/app/globals.css`
- Resume: replace `public/resume/resume.pdf` (keep the name)
- Offline / 408 / 503 pages: `public/*.html` (then bump `VERSION` in `public/sw.js`)
