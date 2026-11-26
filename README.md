# jaakko.no

Personal portfolio site, built with [Next.js](https://nextjs.org) 16, React 19 and Tailwind CSS 4.

## Editing the content

All of the text on the site is in [`content/profile.ts`](content/profile.ts): name, intro, projects, experience, skills and contact links. Entries marked `example: true` are placeholders and show an "Example" badge on the page until you replace them.

Colours (light and dark) are defined at the top of [`app/globals.css`](app/globals.css).

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Building

```bash
npm run build
```

The page is fully static (`ensureStatic = "navigation"` in `app/page.tsx`), so the build fails if a change would make it render per request.
