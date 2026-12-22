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
| `npm start` | Serve the production build |

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for social sharing links. Set it at build time |

## Editing content

Copy, links and image names live in `src/content/`. Colours and type sizes live in `src/app/globals.css`.

## Credits

Project scaffolding is based on [ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT).
