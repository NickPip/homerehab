# HomeRehab - Professional Physical Rehabilitation Services

A modern, responsive landing page for home-based physical rehabilitation services, built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🌍 **Language Support** - Georgian (ქართული), Russian (Русский), and English
- 📱 **Mobile-First Design** - Optimized for mobile devices (90% mobile users)
- 🎨 **Modern UI** - Professional design with smooth animations
- ⚡ **Performance** - Optimized with Next.js 14 App Router
- ♿ **Accessible** - WCAG compliant with proper ARIA labels
- 🎯 **Active Navigation** - Highlights current section while scrolling

## Tech Stack

- **Next.js 16** - React framework with App Router
- **Payload CMS 3** - admin panel at `/admin`, blog, products and orders, stored in **PostgreSQL**
- **Docker** - `docker compose up` runs the site and the database; see [DOCKER.md](DOCKER.md)
- **Staging and production** on Vercel - `staging` branch → staging.homerehab.ge, `main` → www.homerehab.ge; see [DEPLOYMENT.md](DEPLOYMENT.md)
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

With Docker (recommended, see [DOCKER.md](DOCKER.md)):

```bash
docker compose up
```

Or directly on your machine, with only the database in Docker:

```bash
cp .env.example .env.local   # then set PAYLOAD_SECRET
npm install
docker compose up -d db
npm run dev
```

The admin panel is at http://localhost:3000/admin; the first account you create there becomes the admin.

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Deployment on Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and deploy

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Project Structure

```
homerehab/
├── app/
│   ├── components/      # React components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Specialist.tsx
│   │   ├── WhyUs.tsx
│   │   ├── Footer.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── contexts/        # React contexts
│   │   └── LanguageContext.tsx
│   ├── hooks/           # Custom hooks
│   │   ├── useActiveSection.ts
│   │   └── useReducedMotion.ts
│   ├── (ka)/            # Georgian routes at the site root
│   ├── (ru)/            # Russian routes under /ru
│   ├── (en)/            # English routes under /en
│   ├── lib/             # Locale paths, metadata, and page copy
│   └── site-layout.tsx  # Shared document layout
├── public/              # Static assets
│   ├── logo.png
│   ├── cover.webp
│   ├── doctor.jpeg
│   └── doctor2.jpeg
└── package.json
```

## Sections

- **Hero** - Main landing section with call-to-action
- **Services** - Rehabilitation programs offered at home
- **Specialist** - Showcase of rehabilitation specialists
- **Why Us** - Key benefits and statistics
- **Contact** - Footer with contact information

## Language Support

| Language | Homepage | Home-visit guide |
| --- | --- | --- |
| Georgian | `/` | `/gamodzaxeba` |
| Russian | `/ru` | `/ru/gamodzaxeba` |
| English | `/en` | `/en/gamodzaxeba` |

Each URL serves its language in the initial HTML. The language switcher links to the equivalent page.

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`). When unset, no analytics script is loaded. |

Copy `.env.example` to `.env.local` for local development. On Vercel, add the variable under **Project → Settings → Environment Variables** and redeploy.

## Analytics

With `NEXT_PUBLIC_GA_ID` set, the site loads Google Analytics 4 via `@next/third-parties` and reports page views automatically. Every "call" link (header, hero, services CTA, footer) also sends a `call_click` event with a `location` parameter, so phone leads can be tracked as conversions in GA4.

## License

Private project - All rights reserved.
