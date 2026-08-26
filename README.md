# SkillVerse

A cinematic, mobile-first, single-page 3D experience — three slides
(Explore / Discover / Build) plus a Case Studies section — built with
Next.js, React Three Fiber, GSAP ScrollTrigger, and Framer Motion.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **React Three Fiber** + **drei** + **@react-three/postprocessing** — the 3D scene (glass/emissive category objects, particle field, bloom + vignette)
- **GSAP ScrollTrigger** — drives the continuous scroll choreography of the 3D scene
- **Framer Motion** — UI reveals, the category info panel, staggered card animations
- **Tailwind CSS** — layout and styling

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Build for production

```bash
npm run build
npm run start
```

## Deploy

This is a standard Next.js app — the easiest path is
[Vercel](https://vercel.com): push this folder to a GitHub repo and
import it, or run `npx vercel` from inside this folder.

## Editing content

- `lib/data.ts` — the four skill categories and the four case studies
  (title, summary, outcomes, tools, and a `href` link). Swap in real
  project write-ups, screenshots, or links here.
- `components/Scene3D.tsx` — the 3D scene and the scroll keyframes
  (`STATES` / `CAMERA_STATES`) that choreograph how the floating
  objects move across Hero → Universe → Projects → Career.
- `components/Hero.tsx`, `Universe.tsx`, `Projects.tsx`, `Career.tsx`
  — the four sections' copy and layout.
- Contact number lives in `components/Career.tsx` (`tel:` link).

## Notes

- Particle count and geometry detail automatically drop on mobile /
  coarse-pointer devices for performance.
- `prefers-reduced-motion` disables the ambient bobbing/rotation and
  shortens reveal transitions.
- The case studies in `lib/data.ts` are placeholders — edit them with
  real project details whenever you're ready.
