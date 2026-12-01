# Bespoke Energy Service

> **Notice:** This website was taken down on **27 October 2026** and is no longer live. This repository is kept for reference only.

React + TypeScript single-page frontend for the Bespoke Energy Service website.

## Development

```sh
npm install
npm run dev
```

## Validation and production

```sh
npm run lint
npm run build
npm run start
```

## Source structure

```text
src/
├── components/
│   ├── layout/       # Shared site header, footer, and page shell
│   ├── sections/     # Feature-grouped page sections and section exports
│   └── ui/           # Reusable buttons, cards, icons, and controls
├── data/             # Navigation, page copy, and asset URLs
├── pages/            # Route-level page composition
├── types/            # Shared content and component types
├── App.tsx           # Application entry composition
└── index.css         # Tailwind import and site-wide visual styles
```

`HomePage` composes the landing-page sections in display order. Shared chrome belongs in `SiteLayout`; reusable presentation primitives belong in `components/ui`; and copy or navigation changes belong in `data/siteContent.ts`.
