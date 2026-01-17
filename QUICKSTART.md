# 🚀 Quick Start Guide

## Running Locally

The development server is already running! Access your website at:

**http://localhost:5174/**

## Available Commands

```bash
# Development server (already running)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 What to Test

### 1. **Home Page** (`http://localhost:5174/`)
- Scroll through the TOP 10 fights grid
- Hover over fight cards to see 3D tilt and glow effects
- Click any fight card to view its timeline

### 2. **UFC 101 Page** (Click "What is UFC?" in nav)
- Scroll through educational sections
- Watch parallax effects on images
- Read about UFC rules, weight classes, and scoring

### 3. **Fight Timeline Pages** (Click any fight card)
- **Section 1:** Fighters enter from left/right
- **Section 2:** Timeline story reveals
- **Section 3:** Scroll through 3 rounds
- **Section 4:** Coolest moment with zoom effect
- **Section 5:** Victory animation and result
- Click "← Back" button to return home

## 📸 Adding Real Images

Replace placeholders in `/public/images/`:

```
/public/images/
  /fights/          # Fight posters and highlights
  /fighters/        # Individual fighter photos
  /backgrounds/     # Event backgrounds
  /octagon/         # UFC 101 images
```

**Image naming matches data in:** `src/data/fights.js`

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🎨 Customization

### Change Colors
Edit `src/style.css`:
```css
--color-accent-red: #d20a0a;  /* Change UFC red */
--color-accent-gold: #d4af37; /* Change gold accent */
```

### Add More Fights
Edit `src/data/fights.js` and add new fight objects.

### Modify Animations
- Card effects: `src/animations/cardEffects.js`
- Parallax: `src/animations/parallax.js`
- Fight timelines: `src/animations/fightTimeline.js`

## ✅ Everything Works!

- ✅ Vite dev server running
- ✅ GSAP animations loaded
- ✅ Lenis smooth scrolling active
- ✅ All 3 pages functional
- ✅ Routing system working
- ✅ Responsive design ready
- ✅ Deployment configured

**Enjoy your cinematic UFC website! 🥊**
