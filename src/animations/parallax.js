// GSAP parallax effects for immersive scrolling

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Multi-layer parallax effect
export function createParallaxLayers(container, layers) {
    layers.forEach((layer) => {
        const { element, speed = 0.5, direction = 'vertical' } = layer;

        if (direction === 'vertical') {
            gsap.to(element, {
                y: () => window.innerHeight * speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        } else {
            gsap.to(element, {
                x: () => window.innerWidth * speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }
    });
}

// Background parallax effect
export function createBackgroundParallax(element, speed = 0.5) {
    gsap.to(element, {
        yPercent: -50 * speed,
        ease: 'none',
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
        },
    });
}

// Reveal animation on scroll
export function createScrollReveal(elements, options = {}) {
    const {
        direction = 'up',
        distance = 100,
        duration = 1,
        stagger = 0.2,
    } = options;

    const fromVars = {
        opacity: 0,
        y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
        x: direction === 'left' ? distance : direction === 'right' ? -distance : 0,
    };

    gsap.from(elements, {
        ...fromVars,
        duration,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: elements[0] || elements,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
        },
    });
}

// Pinned section animation
export function createPinnedSection(section, options = {}) {
    const { duration = 1, endTrigger = null } = options;

    ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: endTrigger || `+=${window.innerHeight * duration}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
    });
}

// Fade in/out on scroll
export function createFadeScroll(element, options = {}) {
    const { start = 'top center', end = 'bottom center' } = options;

    gsap.to(element, {
        opacity: 0,
        scrollTrigger: {
            trigger: element,
            start,
            end,
            scrub: true,
        },
    });
}

// Cleanup all ScrollTriggers
export function cleanupScrollTriggers() {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
}
