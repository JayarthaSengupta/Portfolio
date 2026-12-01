# Jayartha Sengupta · Portfolio

Next.js (App Router) · TypeScript · Tailwind v4. No animation libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # deploy: push to GitHub, import in Vercel, no config needed
```

## Where to edit

- `lib/content.ts`: links, resumes, projects, per-technology popover text, technical landscape. Every `#` and lorem is a placeholder.
- `public/intro/lid-base.svg` + `lid-stickers.svg`: placeholder lid and plain white stickers. Replace with your own images (any format) at the same aspect ratio and keep the two layers pixel-aligned. Update the two `href`s in `components/intro.tsx` and the `W`/`H` constants if the ratio changes.
- `public/resume-sde.pdf`, `public/resume-aiml.pdf`: drop your PDFs here.
- Feel knobs: `R`, `K`, `GAP` in `components/intro.tsx` (reveal size, drag, tail stretch). `SPREAD`, `STEP_VH`, `TURN_RATE` in `components/projects-showcase.tsx` (cylinder size, scroll per card, smoothing).
