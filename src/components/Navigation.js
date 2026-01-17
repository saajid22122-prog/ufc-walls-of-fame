// Navigation component

import router from '../router.js';

export function createNavigation() {
    const nav = document.createElement('nav');
    nav.className = 'nav';

    nav.innerHTML = `
    <div class="nav-container">
      <a href="#/" class="nav-logo">UFC LEGENDS</a>
      <ul class="nav-links">
        <li><a href="#/" class="nav-link">Home</a></li>
        <li><a href="#/ufc101" class="nav-link">What is UFC?</a></li>
      </ul>
    </div>
  `;

    return nav;
}

export function createBackButton(onClick) {
    const button = document.createElement('button');
    button.className = 'btn btn-outline back-btn';
    button.textContent = '← Back';
    button.style.cssText = `
    position: fixed;
    top: 100px;
    left: 2rem;
    z-index: 999;
  `;

    button.addEventListener('click', onClick);

    return button;
}
