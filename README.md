# Joel Sam Donkor — 3D Portfolio

A modern, dark/neon 3D portfolio built with **Next.js (App Router)**, **react-three-fiber + drei** (Three.js), **Tailwind CSS**, and **Framer Motion**.

## Features

- Interactive 3D hero scene (distorted core blob, floating satellites, starfield, mouse parallax)
- Dark neon theme with glassmorphism and animated gradient text
- Scroll-reveal animations (Framer Motion)
- Sections: About, Experience timeline, Projects, Skills, Contact
- Fully responsive + mobile menu
- All content lives in one place: `data/content.js`

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Editing your content

Everything (bio, jobs, projects, skills, contact) is in **`data/content.js`** — change text there and the whole site updates. No need to touch the components.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → New Project → import the repo.
3. Framework preset auto-detects **Next.js** → click Deploy.

Or from the CLI:

```bash
npm i -g vercel
vercel
```

## Tech

| Area      | Tool                         |
| --------- | ---------------------------- |
| Framework | Next.js 14 (App Router)      |
| 3D        | react-three-fiber, drei      |
| Styling   | Tailwind CSS                 |
| Animation | Framer Motion                |
| Deploy    | Vercel                       |
