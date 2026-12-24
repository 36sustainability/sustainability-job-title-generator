# Sustainability Job Title Generator

An interactive React web application that generates creative job titles for sustainability professionals using a slot machine interface. Combines three components to create about **3,100 unique professional combinations** for the green economy.

Eine Initiative von [36sustainability](https://www.36sustainability.org/). Idee: Birgit Gahleitner, Umsetzung: Roman Mesicek.

## Features

- 🎰 Interactive slot machine with staggered spinning reels
- 🌍 About 3,100 combinations
- 🖼️ Three background categories: Eco (nature), Social (community), Business (architecture)
- 🖼️ 15 curated background images from Unsplash (5 per category)
- 📱 Fully responsive design
- 📋 Share result as image (1080x1350): LinkedIn, Bluesky, system share sheet on phones, download for Instagram
- 💾 Background preference persisted via localStorage

## Job Title Formula

```text
[Qualifier] + [Specialization] + [Role]
Example: "Still Optimistic EU Taxonomy Lamplighter"
```

**Components:**

- 14 Haltungen (Solar-Powered, Audit-Ready, Still Optimistic...)
- 16 Fachgebiete (Double Materiality, Green Claims, Heat Pump...)
- 14 Rollen (Detective, Beekeeper, Chimney Sweep...)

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
├── sustainability-job-generator/   # React application
│   ├── src/
│   │   ├── components/            # SlotMachine, ResultDisplay, BackgroundSwitcher
│   │   ├── contexts/              # BackgroundContext (background category state)
│   │   ├── styles/                # Global styles + CSS variables
│   │   └── data/                  # Job titles, background images
│   ├── public/backgrounds/        # 15 background images (5 per category)
│   └── dist/                      # Production build
├── sources-titles-careers/        # Source research documents
└── .github/workflows/             # CI/CD automation
```

## Begriffe und Quellen

Die drei Ebenen liegen als Textdateien in `sustainability-job-generator/src/begriffe/`, gemeinsam mit `quellen.txt` und dem `rechercheprompt.txt`. Auf der Seite stehen sie unter „Woher kommen die Begriffe?“.
