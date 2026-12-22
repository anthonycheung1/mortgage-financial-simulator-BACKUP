# Mortgage & Financial Planning Simulator

A responsive mortgage and financial planning simulator built with React, TypeScript, Vite and CSS.

The application allows users to model interest-rate changes, extra monthly PPOR offset contributions, monthly expense changes and projection horizons against a seeded financial profile. It provides instant summary metrics and a milestone-sampled projection schedule designed for clarity across desktop and mobile screens.

## Live Demo

[View the live application](https://anthonycheung1.github.io/mortgage-financial-simulator)

## Repository

[View the source code](https://github.com/anthonycheung1/mortgage-financial-simulator)

## Features

- Interactive scenario controls for annual interest-rate changes (`-3.00` to `+4.00` percentage points), monthly PPOR offset top-ups, monthly expense changes and projection horizons (`5`, `10`, `20` and `30` years)
- One-click **Reset Demo Data** button to restore the seeded baseline state
- Live summary dashboard displaying gross annual income, net annual income, monthly expenses, total principal, total offset, net debt and projected cumulative interest
- Scannable projection schedule showing yearly milestones (every 12 months) plus the final horizon month without duplicating rows
- Safe `en-AU` currency formatting (`formatAud`) with `Number.isFinite` guards so invalid numeric states never render `NaN` or `Infinity`
- Defensive numeric input parsing (`parseNumberInput`) that clamps extra monthly PPOR offset contributions to `>= 0` while allowing both positive and negative monthly expense changes
- Empty-state fallback when no projection rows are available for a selected horizon
- Responsive layout across desktop and mobile viewports with horizontal table scrolling and `tabular-nums` alignment
- Accessibility polish: semantic `<main>`, `<section>`, `<header>` and `<table>` landmarks, explicit `aria-label` regions, `<label>` associations and visible `:focus-visible` outlines
- Automated unit tests with Vitest and continuous deployment to GitHub Pages via GitHub Actions

## Technologies

- React
- TypeScript
- Vite
- CSS3 (custom properties, CSS Grid, Flexbox)
- Vitest
- GitHub Actions / GitHub Pages

## Project Structure

```text
mortgage-financial-simulator/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── components/
│   │   ├── ProjectionTable.tsx
│   │   ├── ScenarioControls.tsx
│   │   └── SummaryCards.tsx
│   ├── data/
│   │   └── demoState.ts
│   ├── hooks/
│   │   └── useFinancialState.ts
│   ├── types/
│   │   └── finance.ts
│   ├── utils/
│   │   ├── calculations.ts
│   │   └── calculations.test.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── README.md
