# Sajoo website

Marketing site for [Sajoo](https://sajoo.framer.website/), built with Next.js 16, React 19 and Tailwind CSS v4.

## Getting started

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run check` | Lint, typecheck and production build |
| `npm run preview` | Build, then serve the site in Cloudflare's local runtime |
| `npm run deploy` | Build and deploy to Cloudflare by hand |

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for social sharing links. Set it at build time |

## Deployment

The site is exported as static files to `out/` and hosted on Cloudflare Workers (`wrangler.jsonc`).
With the repository connected in Cloudflare, merges into `main` deploy automatically:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build variable | `NEXT_PUBLIC_SITE_URL` |

Static export means no server features: API routes, server actions and on-demand rendering will not work.

## Editing content

Copy, links and image names live in `src/content/`. Colours and type sizes live in `src/app/globals.css`.

## Credits

Project scaffolding is based on [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT).
