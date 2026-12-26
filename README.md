# Carlos Acosta — Portfolio

My personal portfolio features projects in backend and web development. I built it with the Next.js App Router, React, TypeScript, and Tailwind CSS, with Geist Serif for typography.

[Visit the portfolio](https://carlosaac23.me/)

![Carlos Acosta, Backend Developer, with his illustrated avatar](./app/og-image.png)

## Local development

Install Node.js and the pnpm version pinned in `package.json`. CI runs on Node.js 26.

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Local development requires no environment variables.

## Build and checks

```bash
pnpm lint
pnpm fmt:check
pnpm build
```

`pnpm build` checks types and writes the production build to `.next/`. Run `pnpm start` to serve that build locally.

## Project structure

```text
app/
├── layout.tsx         # Site metadata and shared layout
├── page.tsx           # Homepage
├── globals.css        # Tailwind CSS and global styles
├── icon.png           # Site icon and profile illustration
└── og-image.png       # Social preview shared with this README
components/            # Footer, contact links, and project list and cards
data/
├── projects.ts        # Curated project entries
└── links.ts           # Contact and profile links
types/                  # Shared TypeScript types
next.config.ts          # Next.js configuration
```

## Updating projects

Edit [`data/projects.ts`](data/projects.ts) to add, remove, or reorder entries in **Projects**. Each entry includes a name, description, repository URL, and technologies. Add the optional `demoUrl` field to show a **Live demo** link.
