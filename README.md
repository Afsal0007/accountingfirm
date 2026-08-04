# Client Website — UI + Scroll Animation Port

This is a 1:1 port of the reference site's design and scroll animations into
Next.js 15 (App Router) + Tailwind CSS v4 + GSAP/ScrollTrigger, with all copy
replaced by neutral `[placeholder]` text. Backend layers (Supabase, admin
panel, Tiptap, rate limiting, email) are **not yet wired in** — this is the
frontend-only step, per your instruction to build UI first.

## What was ported

| Reference (Framer Motion)      | This build (GSAP)                          |
|---------------------------------|---------------------------------------------|
| `ScrollAnimate` (whileInView)    | `components/motion/ScrollAnimate.tsx` — ScrollTrigger fade+lift+scale |
| `Parallax` (useScroll/useTransform) | `components/motion/Parallax.tsx` — ScrollTrigger `scrub` |
| `StaggerCards` (staggerChildren) | `components/motion/StaggerCards.tsx` — GSAP `stagger` |
| `MotionButton` (whileHover/whileTap) | `components/motion/MotionButton.tsx` — GSAP hover/press tweens |

Same easing curve throughout (`cubic-bezier(0.22, 1, 0.36, 1)`, registered as
a GSAP `CustomEase` in `lib/gsap.ts`), same timing values (durations, delays,
stagger amounts, parallax offsets) as the original.

Same design tokens as the reference site — oklch colors, warm/gold `--brand`
accent, Sora (display) + Manrope (body) — ported into `app/globals.css` and
wired via `next/font/google` in `app/layout.tsx`.

## Running it

```bash
npm install
npm run dev
```

I wasn't able to run `npm install` / `npm run build` myself (no network
access in this environment) — please run a build locally before deploying to
catch anything TypeScript flags.

## Swapping in the real client's content

Everything text-related lives in **`content/placeholder.ts`**. No component
files need to change — just replace the placeholder strings/arrays with the
real client's copy, phone number, service list, testimonials, etc. Images
currently point to `placehold.co` — swap the URLs for real assets (or, once
Supabase Storage is wired in, for uploaded image URLs).

## Next steps (not yet built)

- Supabase Postgres schema + `/admin` dashboard (auth-protected via middleware + RLS)
- Supabase Storage for image uploads
- Tiptap constrained rich-text editor for admin content fields
- Contact form → Zod validation → Resend email, behind Upstash rate limiting
- Swap `content/placeholder.ts` for a data fetch from Supabase
