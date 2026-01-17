// Fight card hover effects using GSAP

import { gsap } from 'gsap';

export function initCardEffects() {
    const cards = document.querySelectorAll('.fight-card');

    if (!cards || cards.length === 0) {
        console.warn('No fight cards found for hover effects');
        return;
    }

    console.log(`✅ Initializing hover effects for ${cards.length} cards`);

    cards.forEach(card => {
        // Tilt effect on mouse move
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            gsap.to(card, {
                duration: 0.3,
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                ease: 'power2.out',
            });
        });

        // Reset on mouse leave
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.5,
                rotateX: 0,
                rotateY: 0,
                ease: 'power2.out',
            });
        });

        // Glow effect on hover
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                duration: 0.3,
                boxShadow: '0 0 40px rgba(210, 10, 10, 0.8), 0 10px 40px rgba(0, 0, 0, 0.8)',
                scale: 1.05,
                ease: 'power2.out',
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                duration: 0.3,
                boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
                scale: 1,
                ease: 'power2.out',
            });
        });
    });
}

export function animateCardsIn() {
    const cards = document.querySelectorAll('.fight-card');

    if (!cards || cards.length === 0) {
        console.warn('No fight cards found for entrance animation');
        return;
    }

    console.log(`✅ Animating ${cards.length} cards entrance`);

    gsap.from(cards, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
    });
}
