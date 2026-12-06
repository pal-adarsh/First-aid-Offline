# First Aid Help — Offline-First Emergency PWA

An **offline-first Progressive Web Application (PWA)** that delivers step-by-step medical emergency guidance, interactive first-aid training, emergency contact shortcuts, and one-tap GPS SOS sharing—even without an internet connection.

---

## Key Features

- **Offline-First PWA**: Pre-renders all 14 emergency guidance routes at build time (`generateStaticParams`) and caches core assets via Service Worker (`public/sw.js`).
- **14+ Emergency Scenarios**: Step-by-step action cards with Do's, Don'ts, and kit checklists for Snake Bite, Burns, Heart Attack, Choking, Fractures, Electric Shock, Drowning, Heatstroke, Bleeding, Stroke, Seizures, Fainting, Dehydration, and Fatigue.
- **Multi-Language Support**: Instant switching between **English (`en`)**, **Hindi (`hi`)**, and **Marathi (`mr`)** with persisted preference.
- **Text-to-Speech (TTS)**: Hands-free audio guidance with adjustable playback speed.
- **One-Tap SOS & Location Sharing**: Share live GPS coordinates via WhatsApp, SMS, or clipboard, plus direct `tel:` dialing (`112`, `102`, `100`).
- **Interactive Learning & Quiz (`Knowledge Forge`)**: Searchable learning hub and category-based quizzes with explanations.
- **First-Aid Kit Tracker**: Filterable supply checklist with persistent packed-item tracking in `localStorage`.
- **Accessible & Battery-Conscious UI**: `100dvh` responsive layouts (`max-w-7xl`), safe-area support, `prefers-reduced-motion` compliance, custom `404` (`not-found.tsx`), and root/global error boundaries (`error.tsx`, `global-error.tsx`).

---

## Routes Overview

| Route | Purpose |
| --- | --- |
| `/` | Landing page with Canvas 2D pulse hero, offline benefits, features, and trust disclaimer |
| `/home` | Central app hub with live online/offline status, stats, quick-access cards, and 112 dialer |
| `/emergency` | Searchable emergency scenario selector with panic protocol & direct helplines |
| `/emergency/[type]` | Pre-rendered step-by-step guidance with TTS, Do/Don't tabs, and kit checklist |
| `/learn` | Searchable educational library across all 14 first-aid scenarios |
| `/quiz` | Interactive 10-question quizzes by topic or full challenge |
| `/kit` | First-aid kit planner with category filters and persistent packed state |
| `/contacts` | Local trusted emergency contacts with direct WhatsApp location sharing |
| `/share-location` | Dedicated SOS location broadcaster (WhatsApp, SMS, Copy) |
| `/settings` | Language, TTS speed, high-contrast/font preferences, and data reset |
| `/_offline` | Offline fallback page when an uncached route is requested |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion (with `useReducedMotion()`) + Canvas 2D
- **Icons**: Lucide React
- **Offline & Storage**: Service Worker (`public/sw.js`), Web App Manifest (`public/manifest.json`), `localStorage`

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
git clone https://github.com/pal-adarsh/First-aid-Offline.git
cd First-aid-Offline
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Note:** On Windows environments where native SWC bindings fall back to WASM, run `npx next dev --webpack`.

### Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create optimized production build & static SSG routes |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint checks |
| `npm run test:offline` | Run offline readiness checks (`scripts/test-offline.js`) |

---

## Medical Disclaimer

**First Aid Help** is an educational and emergency-support tool and does not replace professional medical care. In any life-threatening emergency, contact local emergency services immediately (e.g., **112** in India, **911** in the US, **999** in the UK).
