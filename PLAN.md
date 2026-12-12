# Portfolio v2: Next.js + Tailwind + Motion

## Stack
- **Next.js (App Router, TypeScript)**: pages, `next/image`, `next/font`, metadata/SEO
- **Tailwind CSS v4**: design tokens as CSS variables (light/dark)
- **Motion** (`motion/react`): reveals, page transitions, shared-element (`layoutId`), animated filters
- **next-themes**: theme toggle with no flash on load
- **cmdk**: ⌘K command palette
- **lucide-react**: icons
- **Resend** (or Formspree) in a Route Handler: working contact form
- **Vercel**: hosting

## Pages (structure based on the reference)
| Route | Sections |
|---|---|
| `/` | Hero with photo · stat cards (count-up) · featured projects · skills strip · CTA |
| `/about` | Intro + portrait · "what I do" cards · education timeline (B.E. marked *Completed 2026*) · skills by category (tabs) |
| `/projects` | Hero · filter tabs (All / Full-stack / Academic / ML / Frontend) · alternating zig-zag timeline with screenshots |
| `/projects/[slug]` | **New, not in the reference:** a case study for each project with problem → approach → stack → screenshots → links |
| `/gallery` | Certificates · masonry photo grid with filters (College / Events / Pokhara / Work) · lightbox |
| `/contact` | Contact info · form (validated, actually sends) · FAQ accordion · socials |

Footer on every page: sitemap + socials + email. The full form appears **only** on `/contact`, not repeated on every page like the reference.

## Interactions (subtle: 150–400 ms, ease-out)
- Page transitions: a short fade and slight lift between routes
- Scroll reveal with stagger, done once per element
- Stat count-up when in view
- Project card → case-study page using a shared-element image transition (`layoutId`)
- Filters: cards re-flow with `layout` animation instead of jumping
- Gallery lightbox opens from the clicked thumbnail, with keyboard and swipe support
- Image hover: gentle zoom; buttons: small lift
- ⌘K palette, theme toggle, Pokhara clock (kept from v1)
- Everything respects `prefers-reduced-motion`

## Content model
All content lives in `src/content/*.ts` (projects, education, skills, gallery, certificates, socials), so adding a project means editing data, not JSX.
Images go in `public/images/{profile,projects,gallery,certificates}/`.

## Taken from the reference / left behind
**Taken:** multi-page structure, stat cards, zig-zag project timeline + filters, education timeline with status badges, tools tabs, certificates + filtered gallery + lightbox, FAQ, contact info list.
**Left behind:** Bootstrap, the three unrelated accent gradients (green hero / purple title / blue underline), 7–8 px text (`.45rem`), filler copy, the contact form duplicated on every page, the form that doesn't send, gradient boxes standing in for photos, and the reference's images and text (structure only, nothing copied).

## Build phases
1. Scaffold, design tokens, fonts, layout (nav, footer, theme, page transitions); move v1 into `legacy/`
2. Home
3. Projects + case-study pages
4. About
5. Gallery + certificates + lightbox
6. Contact (form + email sending)
7. Polish: SEO / Open Graph image, accessibility, Lighthouse, deploy to Vercel

## Needed from Abiral
- Profile photo(s): one portrait, one casual
- Screenshots of each project (especially Lovely Kastha Udhog, Seat Plan, Classroom Monitoring)
- Gallery photos and certificate images (if any)
- GitHub, LinkedIn and other handles; live URLs for deployed projects
- Visual direction decision (see below)

## Status (2026-12-12)
- Phases 1–6 built in JavaScript (no TypeScript): all pages, case studies, gallery + lightbox, contact form + `/api/contact`.
- Photos are placeholders; GitHub (abrl7) linked. LinkedIn/Instagram hidden until URLs are added.
- Case-study pages stream their content inside `<Suspense>` (Next 16 instant navigation), so the image morph from card → case study doesn't run; page cross-fades and the skeleton → content slide do.
- Still to do: real photos, LinkedIn/other handles, live/repo URLs per project, Resend API key, phase 7 (OG image, Lighthouse, deploy to Vercel).
