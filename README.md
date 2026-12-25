# Sustainability Job Title Generator

An interactive React web application that generates creative job titles for sustainability professionals using a slot machine interface. Combines three components to create about **3,100 unique professional combinations** for the green economy.

Live: https://jobtitel.36s.app (short: https://36sustainability.org/jobtitel)

Eine Initiative von [36sustainability](https://www.36sustainability.org/). Idee: Birgit Gahleitner, Umsetzung: Roman Mesicek.

## Features

- 🎰 Interactive slot machine with staggered spinning reels
- 🌍 About 3,100 combinations
- 🖼️ Three background categories: Eco (nature), Social (community), Business (architecture)
- 🖼️ 15 curated background images from Unsplash (5 per category)
- 📱 Fully responsive design
- 📋 Share result as image (1080x1350): LinkedIn and Bluesky on computers, system share menu on phones, download
- 💾 Background preference persisted via localStorage

## Job Title Formula

```text
[Qualifier] + [Specialization] + [Role]
Example: "Still Optimistic EU Taxonomy Bouncer"
```

**Components:**

- 14 Haltungen (Solar Powered, Caffeinated, Still Optimistic...)
- 16 Fachgebiete (Double Materiality, Green Claims, Scope 3...)
- 14 Rollen (Detective, Bouncer, Sous Chef...)

## Tech Stack

- React 19 + Vite 7
- Framer Motion (animations)
- CSS3 with custom properties

## Development

```bash
cd sustainability-job-generator
npm install
npm run dev      # Start dev server at localhost:5173
npm run build    # Build for production
```

## Deployment

Netlify, configured in `netlify.toml`. The site address for link previews comes from Netlify (`URL`), the address in shared posts from the page itself.

## Project Structure

```text
├── netlify.toml                    # Deployment
└── sustainability-job-generator/   # React application
    ├── index.html                  # Generator
    ├── begriffe/, fotos/           # Pages for terms and photos
    ├── public/backgrounds/         # 15 photos and thumbnails
    └── src/
        ├── begriffe/               # Terms and sources (text files)
        ├── components/             # User interface
        ├── data/, utils/           # Title logic, photos, share image and texts
        └── config.js               # Year, sender, shared address
```

## Begriffe und Quellen

Die drei Ebenen liegen als Textdateien in `sustainability-job-generator/src/begriffe/`, gemeinsam mit `quellen.txt`. Sie stehen auf der eigenen Seite `/begriffe/`.
