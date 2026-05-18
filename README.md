# NovaMesh Frontend

This repository contains the frontend for NovaMesh — an AI agent marketplace built on Stellar.

Quick start

1. Install dependencies

```bash
# From repo root
npm install

# For mobile app
cd mobile && npm install
```

2. Run web dev server

```bash
npm run dev
```

3. Run mobile (Expo)

```bash
npm run mobile
```

What we scaffolded

- Vite + React + TypeScript web app
- Tailwind CSS configuration
- Redux Toolkit store with a simple auth slice
- Freighter integration helpers (`src/lib/freighter.ts`)
- Basic pages and components
- Expo mobile skeleton under `mobile/`

Next steps

- Install and configure shadcn/ui per its docs
- Implement OAuth and embedded wallet flows
- Add search, agent listings, and payments integration
- Add CI, tests, and linting
