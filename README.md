# WaterTouch UAE — Landing Page & Backend Scaffold

Static Next.js + Tailwind CSS landing page modeled on the reference video design and populated with WaterTouch UAE (`watertouch.ae`) products, specifications, finishes, and Dubai showroom details, plus a ready-to-wire Node.js + Express + MongoDB API scaffold in `server/`.

## Project Structure

- `src/app/` — Next.js App Router layout, global styles, and static `HomePage` (`output: "export"`).
- `src/data/watertouch.ts` — Strongly typed WaterTouch products, water moods, engineering steps, finishes, services, and Dubai contact info.
- `src/components/ui/` — Reusable UI primitives (`PillButton`, `ProductCard`, `SectionHeading`, `StarburstBadge`, `DoodleDecor`, `TapIllustration`).
- `src/components/sections/` — Landing page sections (`HeroSection`, `PopularSection`, `MoodMarqueeSection`, `WhyWaterTouchSection`, `ProductShowcaseSection`, `ProcessSection`, `ServicesAndFooterSection`).
- `src/components/modals/` — Interactive `SearchModal` and `QuoteDrawer`.
- `server/` — Node.js + Express.js + Mongoose (MongoDB) API scaffold for Phase 2 dynamic catalog & quote submissions.

## Run Static Frontend

```bash
npm install
npm run dev
```

Build static export (`out/`):

```bash
npm run build
```

## Phase 2: Backend API (`server/`)

```bash
cd server
npm install
MONGO_URI="mongodb://127.0.0.1:27017/watertouch" npm run dev
```
