# UFC Greatest Fights - Cinematic Website

A fan-made educational project showcasing the TOP 10 greatest UFC fights of all time through immersive scroll-based storytelling with parallax effects and cinematic animations.

## 🥊 Features

- **TOP 10 Fights Grid**: Interactive cards with hover effects showcasing legendary UFC battles
- **UFC 101 Page**: Educational parallax storytelling explaining UFC, MMA, rules, and scoring
- **Fight Timelines**: Cinematic 5-section scroll experience for each fight:
  - Face-off & Buildup
  - Fight Booking Story
  - Round-by-Round Breakdown
  - Coolest Moment Highlight
  - Final Result & Impact

## 🛠️ Tech Stack

- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - Pure JS, no framework overhead
- **GSAP + ScrollTrigger** - Professional-grade animations
- **Lenis** - Buttery smooth scrolling
- **CSS3** - Dark cinematic theme with UFC-inspired design

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
ufc-website/
├── public/
│   └── images/          # Fight images (to be added)
├── src/
│   ├── animations/      # GSAP animation utilities
│   ├── components/      # Reusable components
│   ├── data/           # Fight data
│   ├── pages/          # Page components
│   ├── styles/         # CSS modules
│   ├── utils/          # Helper functions
│   ├── main.js         # App entry point
│   ├── router.js       # Client-side routing
│   └── style.css       # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Design Philosophy

- **Dark Cinematic Theme**: Inspired by UFC broadcasts
- **Red Accent Color**: UFC's signature color
- **Smooth Animations**: 60fps parallax and scroll effects
- **Mobile Responsive**: Optimized for all devices
- **Performance First**: Lazy loading and optimized assets

## 📸 Adding Images

Replace placeholder images in `/public/images/` with real fight photos:

```
/public/images/
  /fights/          # Fight posters and highlight images
  /fighters/        # Individual fighter photos
  /backgrounds/     # Event backgrounds
  /octagon/         # UFC 101 educational images
```

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build
npm run build

# Deploy dist/ folder to Netlify
```

## ⚖️ Legal Disclaimer

This is a **fan-made educational project** created to showcase web development skills and celebrate UFC history. 

- Not affiliated with or endorsed by UFC®
- All fight data is publicly available information
- No UFC logos or trademarks are used
- For educational and portfolio purposes only

## 🎯 TOP 10 Fights Featured

1. Zhang Weili vs Joanna Jedrzejczyk (UFC 248, 2020)
2. Khabib Nurmagomedov vs Conor McGregor (UFC 229, 2018)
3. Jon Jones vs Alexander Gustafsson I (UFC 165, 2013)
4. Robbie Lawler vs Rory MacDonald II (UFC 189, 2015)
5. Forrest Griffin vs Stephan Bonnar I (TUF 1 Finale, 2005)
6. Israel Adesanya vs Kelvin Gastelum (UFC 236, 2019)
7. Dan Henderson vs Mauricio Rua I (UFC 139, 2011)
8. Michael Chandler vs Charles Oliveira (UFC 262, 2021)
9. Dustin Poirier vs Justin Gaethje (UFC on FOX 29, 2018)
10. Nate Diaz vs Conor McGregor I (UFC 196, 2016)

## 📝 License

MIT License - Free to use for educational purposes

## 🙏 Credits

- Fight data: Publicly available UFC records
- Fonts: Google Fonts (Bebas Neue, Inter)
- Animations: GSAP by GreenSock
- Smooth Scroll: Lenis by Studio Freight

---

**Built with ❤️ for UFC fans and web development enthusiasts**
