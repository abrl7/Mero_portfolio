# Abiral Shrestha: Portfolio

Next.js 16 (App Router, JavaScript) · Tailwind CSS 4 · Motion · cmdk · lucide-react

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where to edit things

| What | File |
|---|---|
| Name, email, résumé, socials, stats, education, skills, FAQ | `src/content/site.js` |
| Projects and case studies | `src/content/projects.js` |
| Gallery photos and certificates | `src/content/gallery.js` |
| Colors, fonts, animations | `src/app/globals.css` |

### Adding photos
1. Put images in `public/images/...` (e.g. `public/images/projects/lovely-kastha.jpg`).
2. Set the path in the content file, e.g. `image: "/images/projects/lovely-kastha.jpg"`.
   Any image left as `null` shows a styled placeholder.

### Adding LinkedIn and other socials
In `src/content/site.js`, fill in `href` for the entry. Entries with `href: null` are hidden.

## Contact form
Messages are sent by email through [Resend](https://resend.com). Create `.env.local`:

```
RESEND_API_KEY=re_...
# optional
CONTACT_TO_EMAIL=iamabiral007@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

Add the same variables in Vercel → Project → Settings → Environment Variables.
Without a key, the form shows a friendly error with an "email me directly" link.

## Structure

```
src/app/            routes: / · /about · /projects · /projects/[slug] · /gallery · /contact · /api/contact
src/components/     Nav, Footer, CommandPalette (⌘K), ProjectsExplorer, GalleryGrid, ContactForm, …
src/content/        all site content
legacy/             v1 static site (kept for reference)
```

## Notes on this Next.js version
- **Cache Components is on.** Next keeps up to 3 visited pages alive (hidden) instead of unmounting them, so use `useId()` for element ids and reset temporary UI (menus, lightboxes) in a `useLayoutEffect` cleanup.
- Page transitions use React `<ViewTransition>` (see `components/Page.js` and `globals.css`). In-page animation uses Motion.
- Don't read the current time in render (e.g. `new Date()`); do it in an effect (see `PokharaClock`).
