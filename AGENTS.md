<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Sajoo website

Marketing site for Sajoo, rebuilt in code from https://sajoo.framer.website/. Next.js 16 (App Router),
React 19, TypeScript strict, Tailwind CSS v4.

## Commands

- `npm run dev`: start the dev server
- `npm run check`: lint, typecheck and production build
- `npm run preview`: serve the build in Cloudflare's local runtime

## Structure

- `src/app/`: routes, global styles and design tokens (`globals.css`)
- `src/components/home/`: one file per home page section
- `src/components/content/`: article and legal page building blocks
- `src/components/layout/`: header, footer, smooth scroll
- `src/components/ui/`: shared primitives
- `src/content/`: all copy, links and image names. Edit text here, not in components
- `public/sites/sajoo/`: images and self-hosted fonts

## Conventions

- The site is a static export hosted on Cloudflare: no API routes, server actions or on-demand rendering
- Named exports, 2-space indentation, no `any`
- Breakpoints: `tablet` 810px, `desktop` 1200px. Styles are mobile first
- Use the `type-*` utilities for text and theme tokens for colour, not one-off values
- Match the reference design's spacing, colour and copy exactly
- Entrance animation goes through `Reveal` or `animate-enter`; both respect reduced motion
