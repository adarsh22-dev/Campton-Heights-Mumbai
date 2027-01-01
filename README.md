# Campton Heights, Mumbai

A single-page real estate landing site for Campton Heights, built with React and Vite.

## Features

- Hero section with key project highlights
- Home / floor plan listings with pricing
- 360° tour section
- Enquiry form
- Responsive layout with self-hosted fonts

## Getting Started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build production assets to `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```
├── public/
│   ├── fonts/          # Self-hosted Jost font
│   └── images/         # Project imagery
├── src/
│   ├── components/     # Hero, Homes, FloorList, Tour, Enquire, Footer
│   ├── data/           # Project data and pricing
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   └── utils.js
└── index.html
```

## Deployment

The site is configured for Vercel (`.vercel/`). Connect the repository or run `vercel` from the project root; build command `npm run build`, output directory `dist`.
