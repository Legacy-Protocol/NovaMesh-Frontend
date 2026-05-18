# NovaMesh Frontend

NovaMesh is a polished, crypto-native frontend for a next-generation AI agent marketplace, designed to make Stellar-powered agent discovery, payments, and developer monetization feel fast, modern, and trusted.

## Project structure

```text
NovaMesh-Frontend/
├── mobile/                  # Expo mobile app skeleton
├── public/                  # Static web assets
├── src/                     # React frontend source
│   ├── components/          # Shared UI components
│   ├── features/            # Redux slices and domain state
│   ├── lib/                 # integration helpers and utilities
│   ├── pages/               # route pages and views
│   ├── store/               # Redux store configuration
│   ├── App.tsx              # root React app
│   ├── main.tsx             # web entrypoint
│   └── index.css            # Tailwind base styles
├── package.json             # web app dependencies and scripts
├── tailwind.config.cjs      # Tailwind CSS config
├── tsconfig.json            # TypeScript config
├── vite.config.ts           # Vite build config
└── README.md                # this file
```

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
