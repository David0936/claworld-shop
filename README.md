# 🛒 Claworld Shop

> Online skin marketplace for Claworld AI Agent — Steam-style trading platform.

## Features

- **Email registration & login** — JWT-based auth, persistent sessions
- **Skin catalog** — Browse, search, filter by category/rarity/sort
- **Skin detail pages** — Full info, purchase flow, download
- **My Library** — View all owned skins, download, sync to local
- **Local sync CLI** — Download skins to `~/.openclaw/skins/` for Claworld panel
- **Steam-style rarity system** — Common → Uncommon → Rare → Epic → Legendary

## Tech Stack

- Next.js 15 + React 19 + TypeScript
- SQLite (`better-sqlite3`) — zero external DB needed
- JWT + bcryptjs — secure auth
- Tailwind-free custom CSS design system

## Getting Started

```bash
# Install
npm install

# Set up env
cp .env.example .env.local
# Edit .env.local — set JWT_SECRET to a random string

# Init DB + seed demo skins
npm run db:init

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Skins (pre-seeded)

- Cyber Samurai (Epic, $9.99)
- Pixel Forest (Common, $4.99)
- Neon Dragon (Legendary, $19.99)
- Arctic Fox (Uncommon, $7.99)
- Midnight Ocean (Common, $3.99)
- Golden Knight (Rare, $14.99)
- Space Station (Epic, $24.99)
- Cherry Blossom (Rare, $11.99)

## Local Sync (CLI)

Connect your Claworld agent panel to the marketplace:

```bash
# Login (saves credentials)
node scripts/sync-to-local.ts --login your@email.com yourpassword

# Sync all purchased skins to ~/.openclaw/skins/
node scripts/sync-to-local.ts
```

This creates `~/.openclaw/skins/manifest.json` — Claworld panel reads this to display owned assets.

## Architecture

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/          # Register, login, logout, me
│   │   │   ├── skins/         # List, detail, categories
│   │   │   ├── purchases/     # Buy, list owned
│   │   │   └── sync/          # Local sync confirmation
│   │   ├── login/
│   │   ├── register/
│   │   ├── library/           # User's owned skins
│   │   └── skin/[id]/         # Skin detail + purchase
│   ├── components/Nav.tsx
│   └── lib/
│       ├── db.ts              # SQLite setup + seed data
│       └── auth.ts            # JWT session management
└── scripts/
    └── sync-to-local.ts       # Local CLI sync tool
```

## Production Deploy

```bash
npm run build
npm start
```

Set `NEXT_PUBLIC_API_URL` to your production domain. The local sync CLI uses `https://shop.claworld.ai` by default — update `API_BASE` in `sync-to-local.ts` if self-hosting.

## License

MIT — David0936 / 安瑞科科创
