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

## Building and deploying

```bash
npm run build    # static export into ./out
npm run deploy   # build, then upload ./out to Cloudflare
```

The site is a static export (`output: "export"` in `next.config.ts`), so the build fails if a change would need a server. It is deployed with the [`cf` CLI](https://developers.cloudflare.com/cf/) as an assets-only Cloudflare Worker named `jaakko-no`: https://jaakko-no.jaakko-ramo.workers.dev
