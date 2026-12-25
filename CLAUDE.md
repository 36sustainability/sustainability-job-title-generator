# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React web application that generates sustainability job titles via an interactive slot machine interface. Combines three components (Qualifier + Specialization + Role) to create about 3,100 unique titles.

## Commands

All commands must be run from the `sustainability-job-generator/` directory:

```bash
cd sustainability-job-generator

npm install          # Install dependencies
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Production build to dist/
npm run lint         # ESLint
npm run preview      # Preview production build
```

## Architecture

```text
sustainability-job-generator/src/
├── App.jsx                      # Root component, manages result state + background-aware images
├── main.jsx                     # Entry point, wraps App with BackgroundProvider
├── contexts/
│   └── BackgroundContext.jsx    # Background category state (eco/social/business), localStorage persistence
├── styles/
│   └── global.css               # Global CSS variables (unified color scheme)
├── data/
│   ├── jobTitleComponents.js    # Parses src/begriffe/*.txt, generateJobTitle()
│   └── backgroundImages.js      # 15 images with category property + helper functions
└── components/
    ├── SlotMachine/
    │   ├── SlotMachine.jsx      # Orchestrates 3 reels, handles spin state
    │   └── SlotReel.jsx         # Individual animated reel (Framer Motion)
    ├── ResultDisplay/
    │   └── ResultDisplay.jsx    # Shows generated title, copy/share buttons
    └── BackgroundSwitcher/
        ├── BackgroundSwitcher.jsx  # Leaf/Heart/Briefcase icon buttons
        └── BackgroundSwitcher.css  # Switcher styling
```

**Data flow:** App holds result state → SlotMachine generates random title via `generateJobTitle()` → waits for all 3 SlotReels to complete (staggered timing) → calls `onResultGenerated` → ResultDisplay shows the title.

**Background system:** BackgroundContext manages background category state (eco/social/business), sets `data-background` attribute on document root, persists to localStorage. Random category selected on first visit. `nextBackground()` in backgroundImages.js picks the photo, App swaps it once it is loaded.

**Key timing mechanism:** SlotMachine tracks `completedReels` count. Each SlotReel has different `spinDuration` (1200/1500/1800ms) and `delay` (0/150/300ms). Result only propagates to parent when all 3 reels finish. Total animation time ~2.1s.

## Tech Stack

- React 19 + Vite 7
- Framer Motion for animations
- Lucide React for icons
- CSS (co-located with components)

**Current Design:**

Unified light/bright slot machine design that works across all backgrounds:

- **Slot machine:** Semi-transparent white (`rgba(255,255,255,0.82)`) with dark text for contrast
- **Background switcher:** Changes only background images (eco/social/business categories)
- **Fixed width:** 700px on desktop, responsive on mobile

Three background categories (via BackgroundSwitcher):

- **Eco:** Nature/forest backgrounds
- **Social:** Community/people backgrounds
- **Business:** Architecture/urban backgrounds

Typography: Fraunces (display headings) + DM Sans (body)

**Accessibility Features:**

- `prefers-reduced-motion` support (disables animations)
- ARIA live regions for screen reader announcements
- `.sr-only` utility class for visually hidden content
- Focus-visible outlines on interactive elements
- Reduced animation duration (~2s total vs previous ~3.6s)

## Deployment

Netlify, configured in `netlify.toml`, served from the domain root.

## Initiative and sharing

- UI in German, job titles in English. Sender is 36sustainability; name, year, hashtag and the shared address (`SHARE_URL`) live in `src/config.js`.
- `src/utils/shareImage.js` draws the share image on a canvas (photo, title, sender, address, brand flag).
- `src/utils/shareText.js` holds the post texts. Bluesky allows 300 characters.
- LinkedIn and Bluesky accept no image by link: `SharePanel.jsx` copies it to the clipboard (PNG), phones use the system share sheet (JPEG). The Instagram button on phones opens the same sheet with the image only and copies the text.
- `public/og-image.jpg` is the link preview.

## Terms and sources

- The three levels are plain text files in `src/begriffe/` (`1-haltung.txt`, `2-fachgebiet.txt`, `3-rolle.txt`), one term per line. `quellen.txt` holds one shared source list (`title | link`), no evidence per term.
- The separate page `/begriffe/` shows terms, sources and a note on AI use (`begriffe/index.html`, `src/begriffe.jsx`, `components/Sources`). Terms are researched by the research agent.

## Mobile first

- Most visitors come from social media on a phone. Check 360x640 first: spin button visible without scrolling, touch targets at least 44px.

---

## Code Guidelines

### Investigation First

Always read and understand relevant files before proposing code edits. Do not speculate about code you have not inspected. If the user references a specific file/path, open and inspect it before explaining or proposing fixes. Be rigorous and persistent in searching code for key facts. Thoroughly review the style, conventions, and abstractions of the codebase before implementing new features.

Never make claims about code before investigating. Give grounded, hallucination-free answers.

### Iterative Approach

After receiving tool results, reflect on their quality and determine optimal next steps before proceeding. Plan and iterate based on new information, then take the best next action.

### Avoid Over-Engineering

Only make changes that are directly requested or clearly necessary. Keep solutions simple and focused.

- Don't add features, refactor code, or make "improvements" beyond what was asked
- A bug fix doesn't need surrounding code cleaned up
- A simple feature doesn't need extra configurability
- Don't add error handling, fallbacks, or validation for scenarios that can't happen
- Trust internal code and framework guarantees
- Only validate at system boundaries (user input, external APIs)
- Don't use backwards-compatibility shims when you can just change the code
- Don't create helpers, utilities, or abstractions for one-time operations
- Don't design for hypothetical future requirements
- The right amount of complexity is the minimum needed for the current task
- Reuse existing abstractions where possible and follow the DRY principle

### Frontend Aesthetics

Avoid generic "AI slop" aesthetics. Make creative, distinctive frontends that surprise and delight.

**Typography:** Choose beautiful, unique fonts. Avoid generic choices (Arial, Inter, Roboto, system fonts). Opt for distinctive typefaces that elevate the design.

**Color & Theme:** Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes. Draw from IDE themes and cultural aesthetics for inspiration.

**Motion:** Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use Framer Motion for React. Focus on high-impact moments: one well-orchestrated page load with staggered reveals creates more delight than scattered micro-interactions.

**Backgrounds:** Create atmosphere and depth rather than defaulting to solid colors. Layer CSS gradients, use geometric patterns, or add contextual effects that match the overall aesthetic.

**Avoid:**

- Overused font families (Inter, Roboto, Arial, system fonts)
- Clichéd color schemes (particularly purple gradients on white backgrounds)
- Predictable layouts and component patterns
- Cookie-cutter design that lacks context-specific character

Think outside the box. Vary between light and dark themes, different fonts, different aesthetics. Avoid converging on common choices (Space Grotesk, etc.) across generations.

---

## Unsplash API Integration

### Credentials (stored in `.env`)
- **Application:** Claude Code
- **Application ID:** 855717
- **Rate Limits:** 50 requests/hour (demo), 5,000/hour (production)
- **Access Key:** In `.env` file (gitignored)
- **Secret Key:** In `.env` file (gitignored)

### Production Checklist (for 5,000 requests/hour)
To apply for production rate limits, ensure:
1. **Hotlink photos** - Photos must link to original Unsplash URL
2. **Trigger downloads** - Call download endpoint when photo is used
3. **No Unsplash branding** - App doesn't use Unsplash logo or similar name
4. **Accurate description** - App name/description clearly explains purpose
5. **Attribution** - "Photo by [Name] on Unsplash" with proper links

### Current Implementation

- 15 background images stored locally in `public/backgrounds/` (5 per category, WebP format, optimized <800KB each)
- Image metadata in `src/data/backgroundImages.js` with category property
- Attribution displayed in footer with photographer name + Unsplash links
- `nextBackground(category)`: random order per visit, every click on a category icon (also the active one) shows the next photo
- Page `/fotos/` (`fotos/index.html`, `src/fotos.jsx`, `components/Photos`): thumbnails linked to the photographer's page. A new photo also needs a 320x320 WebP with the same file name in `public/backgrounds/thumbs/`
- Background switcher in footer (Leaf/Heart/Briefcase icons)

### API Endpoints (for future use)

```text
GET /photos/random?query=forest,nature&orientation=landscape
Authorization: Client-ID {ACCESS_KEY}
```

---

## Future Improvements (Open Items)

Potential enhancements that were identified but not yet implemented:

- **History feature:** Store previously generated titles in localStorage
- **Keyboard controls:** Allow spacebar to trigger spin
- **Sound effects:** Optional slot machine sounds (with mute toggle)
- **Analytics:** Track most popular generated combinations
