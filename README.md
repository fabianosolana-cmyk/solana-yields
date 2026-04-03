# Solana Stablecoin Yield Explorer

A production-ready Next.js app for exploring stablecoin yield strategies on Solana.

## Getting started

```bash
# Install dependencies
npm install

# Run locally
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm start
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Done. Your site is live.

## Updating data

All strategy data lives in one file:

```
src/data/strategies.ts
```

To update APYs, add new strategies, or change links — just edit that file. Each strategy has:

- `proto` — protocol name
- `strategy` — strategy name
- `category` — lending | lp | fixed | loop | ybs | delta
- `assets` — array of stablecoin names
- `apy` — current APY
- `incentivized` / `incentivePct` — for Kamino incentivized yield split
- `risk` / `riskLabel` — 1-4 + Low/Medium/High/Very high
- `desc` — short description
- `points` — array of points program names (empty = no badge)
- `url` — direct link to the strategy page
- `rd` — risk detail: audit, multisig, il, liquidation, depeg

## Adding logos

Put logo images in `public/logos/` named after the protocol (e.g. `Kamino.png`).
Then update `StrategyCard.tsx` to use `<Image src={/logos/${s.proto}.png} ... />` instead of the initials fallback.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Fonts** — Syne + DM Mono
