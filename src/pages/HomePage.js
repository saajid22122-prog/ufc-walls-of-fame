// Home Page - TOP 10 Fights Grid

import fights from '../data/fights.js';
import { initCardEffects, animateCardsIn } from '../animations/cardEffects.js';
import router from '../router.js';
import '../styles/home.css';

export async function renderHomePage() {
  const app = document.getElementById('app');

  // Debug: Log the number of fights
  console.log('🥊 Rendering home page with', fights.length, 'fights');
  console.log('Fights data:', fights);

  const html = `
    <div class="home-page">
      <div class="home-hero">
        <h1>WALL OF FAME</h1>
        <p>Relive the most legendary battles in UFC history through the eyes of the fighters</p>
      </div>
      
      <div class="fights-grid">
        ${fights.map((fight, index) => `
          <div class="fight-card" data-fight-id="${fight.fightId}">
            <div class="fight-card-rank">#${index + 1}</div>
            <img 
              src="${fight.images.poster}" 
              alt="${fight.fighterA.name} vs ${fight.fighterB.name}"
              class="fight-card-image"
              onerror="this.src='https://via.placeholder.com/400x250/141414/d20a0a?text=${encodeURIComponent(fight.fighterA.name + ' vs ' + fight.fighterB.name)}'"
            />
            <div class="fight-card-content">
              <h3 class="fight-card-title">
                ${fight.fighterA.name} vs ${fight.fighterB.name}
              </h3>
              <div class="fight-card-event">${fight.event}</div>
              <div class="fight-card-year">${fight.year} • ${fight.location}</div>
              <div class="fight-card-meta">
                <span class="fight-card-weight">${fight.weightClass}</span>
                <span class="fight-card-cta">WATCH STORY →</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  app.innerHTML = html;

  // Add click handlers
  const cards = document.querySelectorAll('.fight-card');
  cards.forEach(card => {
    // Ensure cards are visible initially
    card.style.opacity = '1';

    card.addEventListener('click', () => {
      const fightId = card.dataset.fightId;
      router.navigate(`/fight/${fightId}`);
    });
  });

  // Initialize animations after a longer delay to ensure DOM is ready
  setTimeout(() => {
    initCardEffects();
    animateCardsIn();
  }, 300);
}
