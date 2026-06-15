# My Blog

A blog built with Next.js (App Router), MDX, and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Project Structure

- `content/posts/*.mdx` — blog posts (Markdown + frontmatter)
- `src/lib/posts.ts` — reads and parses posts from `content/posts`
- `src/lib/config.ts` — site name, description, nav links, social links
- `src/app/page.tsx` — homepage with recent posts
- `src/app/blog/page.tsx` — full blog index
- `src/app/blog/[slug]/page.tsx` — individual post page
- `src/app/about/page.tsx` — about page

## Writing a New Post

Create a new file in `content/posts/`, e.g. `content/posts/my-new-post.mdx`:

```md
---
title: "My New Post"
date: "2026-06-20"
description: "A short summary shown on the blog index."
tags: ["nextjs", "thoughts"]
---

Your content here, in Markdown or MDX.
```

The post will automatically appear on the homepage and `/blog`, and be available at `/blog/my-new-post`. No restart needed in dev — just save the file.

## Customizing Site Info

Edit `src/lib/config.ts` to update the site name, description, and social links (GitHub, Twitter, LinkedIn).

## Deploying to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
4. Every push to `main` triggers a production deploy; pull requests get preview deployments automatically.

### Deploying via CLI

```bash
npm i -g vercel
vercel        # preview deploy
vercel --prod # production deploy
```

## Build

```bash
npm run build
npm start
```
