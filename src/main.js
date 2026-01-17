// Main application entry point

import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initSmoothScroll } from './utils/smoothScroll.js';
import { createNavigation } from './components/Navigation.js';
import router from './router.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderUFC101Page } from './pages/UFC101Page.js';
import { renderFightPage } from './pages/FightPage.js';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize smooth scrolling
initSmoothScroll();

// Create navigation
const nav = createNavigation();
document.body.insertBefore(nav, document.body.firstChild);

// Create disclaimer
const disclaimer = document.createElement('div');
disclaimer.className = 'disclaimer';
disclaimer.textContent = 'Fan-made educational project • Not affiliated with UFC® • All fight data is publicly available information';
document.body.appendChild(disclaimer);

// Register routes
router.addRoute('/', renderHomePage);
router.addRoute('/ufc101', renderUFC101Page);
router.addRoute('/fight', renderFightPage);

// Add smooth page transitions
const app = document.getElementById('app');
app.style.transition = 'opacity 0.3s ease';

// Log initialization
console.log('🥊 UFC Greatest Fights - Initialized');
console.log('📊 Loaded fights:', 10);
console.log('🎬 GSAP & Lenis ready');
