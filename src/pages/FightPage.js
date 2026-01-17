// Fight Page - Cinematic Timeline Experience

import fights from '../data/fights.js';
import {
    animateFaceoff,
    animateTimeline,
    animateRound,
    animateCoolestMoment,
    animateResult,
} from '../animations/fightTimeline.js';
import { cleanupScrollTriggers } from '../animations/parallax.js';
import { createBackButton } from '../components/Navigation.js';
import router from '../router.js';
import '../styles/fight.css';

export async function renderFightPage(params) {
    const fightId = parseInt(params[0]);
    const fight = fights.find(f => f.fightId === fightId);

    if (!fight) {
        router.navigate('/');
        return;
    }

    const app = document.getElementById('app');

    const html = `
    <div class="fight-page">
      <!-- Section 1: Face-off & Buildup -->
      <section class="faceoff-section" id="faceoff">
        <img 
          src="${fight.images.backgroundImage}" 
          alt="${fight.event}" 
          class="faceoff-background"
          onerror="this.src='https://via.placeholder.com/1920x1080/0a0a0a/d20a0a?text=${encodeURIComponent(fight.event)}'"
        />
        <div class="faceoff-container">
          <div class="fighter-left">
            <img 
              src="${fight.images.faceoffLeft}" 
              alt="${fight.fighterA.name}" 
              class="fighter-image"
              onerror="this.src='https://via.placeholder.com/400x600/141414/d20a0a?text=${encodeURIComponent(fight.fighterA.name)}'"
            />
          </div>
          
          <div class="faceoff-text">
            <div class="faceoff-vs">VS</div>
            <h1 class="faceoff-event">${fight.event}</h1>
            <div class="faceoff-details">
              ${fight.location} • ${fight.date}<br/>
              ${fight.weightClass}
            </div>
          </div>
          
          <div class="fighter-right">
            <img 
              src="${fight.images.faceoffRight}" 
              alt="${fight.fighterB.name}" 
              class="fighter-image"
              onerror="this.src='https://via.placeholder.com/400x600/141414/d20a0a?text=${encodeURIComponent(fight.fighterB.name)}'"
            />
          </div>
        </div>
      </section>
      
      <!-- Section 2: Fight Booking Story -->
      <section class="booking-section" id="booking">
        <div class="timeline-container">
          <div class="timeline-line"></div>
          
          <div class="timeline-item">
            <div class="timeline-content">
              <h2 class="timeline-title">The Buildup</h2>
              <p>${fight.preFightStory}</p>
            </div>
          </div>
          
          <div class="timeline-item">
            <div class="timeline-content">
              <h2 class="timeline-title">Why This Fight Happened</h2>
              <p>${fight.bookingStory}</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Section 3: Round 1 -->
      <section class="round-section" id="round1">
        <div class="round-container">
          <div class="round-number">ROUND 1</div>
          <div class="round-content">
            <h3 class="round-title">The Opening Round</h3>
            <p class="round-story">${fight.round1Story}</p>
          </div>
        </div>
      </section>
      
      <!-- Section 3: Round 2 -->
      <section class="round-section" id="round2">
        <div class="round-container">
          <div class="round-number">ROUND 2</div>
          <div class="round-content">
            <h3 class="round-title">The Battle Intensifies</h3>
            <p class="round-story">${fight.round2Story}</p>
          </div>
        </div>
      </section>
      
      <!-- Section 3: Round 3 -->
      <section class="round-section" id="round3">
        <div class="round-container">
          <div class="round-number">ROUND 3</div>
          <div class="round-content">
            <h3 class="round-title">The Final Push</h3>
            <p class="round-story">${fight.round3Story || 'The fight concluded before this round.'}</p>
          </div>
        </div>
      </section>
      
      <!-- Section 4: Coolest Moment -->
      <section class="moment-section" id="moment">
        <img 
          src="${fight.images.highlightImage}" 
          alt="Coolest Moment" 
          class="moment-image"
          onerror="this.src='https://via.placeholder.com/1920x1080/0a0a0a/d20a0a?text=Iconic+Moment'"
        />
        <div class="moment-overlay"></div>
        <div class="moment-content">
          <h2 class="moment-title">THE MOMENT</h2>
          <p class="moment-text">${fight.coolestMoment}</p>
        </div>
      </section>
      
      <!-- Section 5: Result -->
      <section class="result-section" id="result">
        <div class="confetti"></div>
        <div class="result-container">
          <h2 class="result-title">AND THE WINNER IS...</h2>
          <div class="winner-name">${fight.result.winner}</div>
          
          <div class="result-details">
            <div class="result-detail">
              <div class="result-detail-label">Method</div>
              <div class="result-detail-value">${fight.result.method}</div>
            </div>
            <div class="result-detail">
              <div class="result-detail-label">Round</div>
              <div class="result-detail-value">${fight.result.round}</div>
            </div>
            <div class="result-detail">
              <div class="result-detail-label">Time</div>
              <div class="result-detail-value">${fight.result.time}</div>
            </div>
          </div>
          
          <div class="result-impact">
            <h3 class="result-impact-title">The Impact</h3>
            <p class="result-impact-text">${fight.postFightImpact}</p>
          </div>
        </div>
      </section>
    </div>
  `;

    app.innerHTML = html;

    // Add back button
    const backBtn = createBackButton(() => router.navigate('/'));
    app.appendChild(backBtn);

    // Cleanup previous ScrollTriggers
    cleanupScrollTriggers();

    // Initialize animations
    setTimeout(() => {
        const faceoffSection = document.getElementById('faceoff');
        const bookingSection = document.getElementById('booking');
        const round1Section = document.getElementById('round1');
        const round2Section = document.getElementById('round2');
        const round3Section = document.getElementById('round3');
        const momentSection = document.getElementById('moment');
        const resultSection = document.getElementById('result');

        animateFaceoff(faceoffSection);
        animateTimeline(bookingSection);
        animateRound(round1Section);
        animateRound(round2Section);
        animateRound(round3Section);
        animateCoolestMoment(momentSection);
        animateResult(resultSection);
    }, 100);
}
