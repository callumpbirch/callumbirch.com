# callumbirch.com

Personal website for [callumbirch.com](https://callumbirch.com), built with [Astro](https://astro.build) and deployed via [Cloudflare Pages](https://pages.cloudflare.com).

## Adding a new post

Create a Markdown file in `src/content/blog/<slug>.md`:

```markdown
---
title: "Your post title"
pubDate: 2026-12-25
tags: ["articles"]
---

Your post content here.
```

Push to `main` and Cloudflare Pages rebuilds and publishes automatically.

## Local commands

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build static site into dist/
npm run preview  # Preview production build
```

## Cloudflare Pages settings

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
