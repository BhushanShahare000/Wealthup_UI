This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
# WealthUp UI — Frontend Assignment

Live demo: https://wealthup-ui.vercel.app/

## Overview
This is a pixel-accurate implementation of the WealthUp dashboard assignment. Built with:
- :contentReference[oaicite:3]{index=3} (App Router / pages depending on your setup)
- :contentReference[oaicite:4]{index=4} for styling
- Deployed on :contentReference[oaicite:5]{index=5}

## What I implemented
- Score gauge (SVG-based semicircle with gradient + pointer + floating tooltip)
- Financial independence card with “years sooner” badge
- Score breakdown with gradient progress bars
- Personalized roadmap: Step cards (active, critical, locked states) with action buttons
- Fully responsive layout (mobile-first, desktop grid), accessible buttons, semantic HTML
- Minor interactions & polish: button hover states, disabled/locked UI, overflow-safe carousels for recommended funds

## How to run locally
```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run dev
# open http://localhost:3000
