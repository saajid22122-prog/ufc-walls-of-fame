// UFC 101 Educational Page with Parallax Storytelling

import { createScrollReveal, createBackgroundParallax, cleanupScrollTriggers } from '../animations/parallax.js';
import { createBackButton } from '../components/Navigation.js';
import router from '../router.js';
import '../styles/ufc101.css';

export async function renderUFC101Page() {
    const app = document.getElementById('app');

    const html = `
    <div class="ufc101-page">
      <!-- Hero Section -->
      <section class="ufc101-hero">
        <img 
          src="/images/octagon/octagon-aerial.jpg" 
          alt="UFC Octagon" 
          class="ufc101-hero-bg"
          onerror="this.src='https://via.placeholder.com/1920x1080/0a0a0a/d20a0a?text=UFC+Octagon'"
        />
        <div class="ufc101-hero-content">
          <h1>WHAT IS UFC?</h1>
          <p>The Ultimate Fighting Championship - Where the world's elite mixed martial artists compete</p>
        </div>
      </section>
      
      <!-- What is UFC -->
      <section class="ufc101-section">
        <div class="ufc101-content">
          <div class="ufc101-text">
            <h2>The Ultimate Fighting Championship</h2>
            <p>
              The UFC is the world's premier mixed martial arts organization, featuring the best fighters 
              from around the globe competing at the highest level. Founded in 1993, the UFC has grown 
              from a controversial spectacle to a globally recognized sport with millions of fans worldwide.
            </p>
            <p>
              The UFC showcases multiple weight classes and fighting styles, creating a dynamic and 
              unpredictable competition where technique, strategy, and heart determine the victor.
            </p>
          </div>
          <img 
            src="/images/octagon/ufc-logo-history.jpg" 
            alt="UFC History" 
            class="ufc101-image parallax-image"
            onerror="this.src='https://via.placeholder.com/600x400/141414/d20a0a?text=UFC+History'"
          />
        </div>
      </section>
      
      <!-- What is MMA -->
      <section class="ufc101-section">
        <div class="ufc101-content reverse">
          <div class="ufc101-text">
            <h2>Mixed Martial Arts (MMA)</h2>
            <p>
              MMA is a full-contact combat sport that allows a wide variety of fighting techniques from 
              different martial arts and combat sports. Fighters can use striking (punches, kicks, elbows, knees) 
              and grappling (wrestling, submissions, ground control).
            </p>
            <p>
              The beauty of MMA lies in its diversity. A fighter might be a Brazilian Jiu-Jitsu specialist, 
              a wrestler, a kickboxer, or a master of all disciplines. The most successful fighters blend 
              multiple martial arts into a complete fighting system.
            </p>
          </div>
          <img 
            src="/images/octagon/mma-disciplines.jpg" 
            alt="MMA Disciplines" 
            class="ufc101-image parallax-image"
            onerror="this.src='https://via.placeholder.com/600x400/141414/d20a0a?text=MMA+Disciplines'"
          />
        </div>
      </section>
      
      <!-- The Octagon -->
      <section class="ufc101-section">
        <div class="ufc101-content">
          <div class="ufc101-text">
            <h2>The Octagon</h2>
            <p>
              The UFC's iconic eight-sided cage is 30 feet in diameter and surrounded by a fence 
              approximately 5 feet 6 inches high. The octagonal shape was designed to prevent fighters 
              from being trapped in corners, promoting more dynamic and exciting fights.
            </p>
            <p>
              The cage serves multiple purposes: it keeps the action contained, prevents fighters from 
              falling out, and can be used strategically by fighters for takedowns, submissions, and 
              striking positions.
            </p>
          </div>
          <img 
            src="/images/octagon/octagon-diagram.jpg" 
            alt="Octagon Diagram" 
            class="ufc101-image parallax-image"
            onerror="this.src='https://via.placeholder.com/600x400/141414/d20a0a?text=The+Octagon'"
          />
        </div>
      </section>
      
      <!-- Weight Classes -->
      <section class="ufc101-section">
        <div class="ufc101-content" style="grid-template-columns: 1fr;">
          <div class="ufc101-text">
            <h2>Weight Classes</h2>
            <p>
              The UFC features multiple weight divisions to ensure fair competition. Fighters compete 
              against opponents of similar size and weight, creating more balanced matchups.
            </p>
            
            <div class="weight-classes">
              <div class="weight-class-card">
                <div class="weight-class-name">Flyweight</div>
                <div class="weight-class-limit">125 lbs (56.7 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Bantamweight</div>
                <div class="weight-class-limit">135 lbs (61.2 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Featherweight</div>
                <div class="weight-class-limit">145 lbs (65.8 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Lightweight</div>
                <div class="weight-class-limit">155 lbs (70.3 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Welterweight</div>
                <div class="weight-class-limit">170 lbs (77.1 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Middleweight</div>
                <div class="weight-class-limit">185 lbs (83.9 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Light Heavyweight</div>
                <div class="weight-class-limit">205 lbs (93.0 kg)</div>
              </div>
              <div class="weight-class-card">
                <div class="weight-class-name">Heavyweight</div>
                <div class="weight-class-limit">265 lbs (120.2 kg)</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- How Fights Work -->
      <section class="ufc101-section">
        <div class="ufc101-content reverse">
          <div class="ufc101-text">
            <h2>How Fights Work</h2>
            <p>
              UFC fights consist of three 5-minute rounds for regular bouts, or five 5-minute rounds 
              for championship fights and main events. Between rounds, fighters have 1 minute to rest 
              and receive coaching from their corner.
            </p>
            <ul>
              <li>Fighters can win by knockout (KO), technical knockout (TKO), submission, or decision</li>
              <li>Referees can stop fights if a fighter is unable to intelligently defend themselves</li>
              <li>Fighters can submit by tapping out or verbally submitting</li>
              <li>If the fight goes the distance, three judges score each round</li>
            </ul>
          </div>
          <img 
            src="/images/octagon/fight-action.jpg" 
            alt="UFC Fight Action" 
            class="ufc101-image parallax-image"
            onerror="this.src='https://via.placeholder.com/600x400/141414/d20a0a?text=Fight+Action'"
          />
        </div>
      </section>
      
      <!-- Scoring System -->
      <section class="ufc101-section">
        <div class="ufc101-content">
          <div class="ufc101-text">
            <h2>The Scoring System</h2>
            <p>
              UFC uses the 10-point must system, where the winner of each round receives 10 points 
              and the loser receives 9 or fewer. Judges score based on:
            </p>
            <ul>
              <li><strong>Effective Striking:</strong> Clean, powerful strikes that cause damage</li>
              <li><strong>Effective Grappling:</strong> Takedowns, submission attempts, and control</li>
              <li><strong>Octagon Control:</strong> Dictating the pace and position of the fight</li>
              <li><strong>Aggression:</strong> Moving forward and engaging the opponent</li>
            </ul>
            <p>
              A dominant round might be scored 10-8, while a very close round could be 10-10. 
              After all rounds, the fighter with the most points wins by decision.
            </p>
          </div>
          <img 
            src="/images/octagon/judges.jpg" 
            alt="UFC Judges" 
            class="ufc101-image parallax-image"
            onerror="this.src='https://via.placeholder.com/600x400/141414/d20a0a?text=Scoring+System'"
          />
        </div>
      </section>
    </div>
  `;

    app.innerHTML = html;

    // Add back button
    const backBtn = createBackButton(() => router.navigate('/'));
    app.appendChild(backBtn);

    // Initialize parallax animations
    setTimeout(() => {
        const parallaxImages = document.querySelectorAll('.parallax-image');
        parallaxImages.forEach(img => createBackgroundParallax(img, 0.3));

        const sections = document.querySelectorAll('.ufc101-section');
        sections.forEach(section => {
            const textElements = section.querySelectorAll('.ufc101-text h2, .ufc101-text p, .ufc101-text ul');
            createScrollReveal(textElements, { direction: 'up', stagger: 0.1 });
        });
    }, 100);
}
