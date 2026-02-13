# 🎬 Dillzy Movies — Premium Movie & Series Download Platform

A Netflix-level premium movie and series download website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- 🎥 **5 API Sources**: Hollywood Movies, Hollywood Series, Bollywood Movies, Netflix, Prime Video
- 🎨 **Premium UI**: Glassmorphism, cinematic gradients, smooth animations
- 🔍 **Search & Filters**: Search across all categories, filter by type/platform/quality
- 📱 **Fully Responsive**: Mobile, Tablet, and Desktop optimized
- ⬇️ **Download Links**: Direct Download, Folder Link, ZIP Download per quality
- 📺 **Series Support**: Expandable season/episode accordions
- 💀 **Skeleton Loading**: Premium loading states
- 🎭 **Framer Motion**: Page transitions, hover effects, accordion animations

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** icons
- **Google Fonts**: Inter, Poppins, Bebas Neue

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd v2

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx            # Root layout with fonts & theme
│   ├── page.tsx              # Home page (server component)
│   ├── HomeClient.tsx        # Home page client interactivity
│   ├── loading.tsx           # Loading skeleton
│   ├── not-found.tsx         # 404 page
│   ├── globals.css           # Global styles, animations, themes
│   └── title/
│       └── [id]/
│           ├── page.tsx      # Details page (server component)
│           └── DetailsClient.tsx  # Details client component
├── components/
│   ├── Navbar.tsx            # Glassmorphism navbar with search & filters
│   ├── Hero.tsx              # Cinematic hero section
│   ├── MediaGrid.tsx         # Responsive media grid
│   ├── MediaCard.tsx         # Premium media card with hover effects
│   ├── DownloadSection.tsx   # Download buttons per quality
│   ├── SeasonAccordion.tsx   # Expandable seasons/episodes
│   └── SkeletonCard.tsx      # Loading skeleton components
├── lib/
│   ├── types.ts              # TypeScript type definitions
│   ├── api.ts                # API fetching with caching
│   └── normalize.ts          # Data parsing & normalization
├── tailwind.config.ts        # Tailwind theme configuration
├── next.config.js            # Next.js configuration
└── package.json
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `/hollywood/movies` | Hollywood Movies |
| `/hollywood/series` | Hollywood Series |
| `/bollywood/movies` | Bollywood Movies |
| `/platform/netflix` | Netflix Movies & Series |
| `/platform/prime` | Prime Video Movies & Series |

Base URL: `https://dillzy-movie.cricketstream745.workers.dev`

## License

This project is for educational purposes only.
