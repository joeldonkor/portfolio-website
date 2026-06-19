# Joel Sam Donkor — Portfolio

A clean, fast personal portfolio for a software engineer. Built with **Next.js (App Router)**, **Tailwind CSS**, **Framer Motion**, and **next-themes**, with light/dark mode and tasteful motion throughout.

> **Live:** _add your Render URL here once deployed_ (e.g. `https://portfolio-website.onrender.com`)

## Features

- **Spring-physics cursor trail** that follows the mouse in the accent color
- **Light / dark mode** via `next-themes` (HSL CSS-variable theming, teal accent)
- **Animated navbar** — pill nav with a sliding active indicator driven by a scroll-spy
- **Scroll-animated experience timeline** — ring icons that fill as you scroll
- **3D tilt photo** in the About section (perspective tilt + glare that track the cursor)
- **Swipeable project carousel** with branded placeholder covers (ready for real screenshots)
- **Skill pills** with real tech icons (`react-icons`)
- **Animated mobile menu** with a morphing hamburger
- Fully responsive, accessible, and statically exported

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing your content

Almost everything (bio, experience, projects, skills, contact, links) lives in **`data/content.js`** — edit text there and the whole site updates. No need to touch components.

- **Profile photo:** replace `public/joel.png` (keep the same filename, or update the `src` in `components/About.jsx`).
- **Project images:** add files to `public/`, then add an `images` array to a project in `data/content.js`:
  ```js
  {
    title: "My Project",
    images: ["/myproject-1.png", "/myproject-2.png"], // carousel replaces the placeholder
    // ...
  }
  ```
- **Accent color / theme:** edit the HSL variables in `app/globals.css` (`--accent`, `--background`, etc.).

## Deploy on Render

This repo ships a **`render.yaml`** blueprint for a free **Static Site** (global CDN, no cold starts).

1. Go to https://dashboard.render.com → **New +** → **Blueprint**.
2. Select the repo and click **Apply** — Render reads `render.yaml` and deploys.

Or manually as a **Static Site**: Build Command `npm ci && npm run build`, Publish Directory `out`.

Every push to `main` auto-deploys.

## Build (static export)

```bash
npm run build   # outputs a static site to ./out
```

`next.config.mjs` sets `output: "export"`, so the build produces a fully static `out/` directory.

## Tech

| Area      | Tool                          |
| --------- | ----------------------------- |
| Framework | Next.js 14 (App Router)       |
| Styling   | Tailwind CSS (HSL theming)    |
| Theme     | next-themes (light/dark)      |
| Animation | Framer Motion                 |
| Icons     | react-icons                   |
| Hosting   | Render (static site)          |
