// Lenis smooth scrolling configuration

import Lenis from 'lenis';

let lenis = null;

export function initSmoothScroll() {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return lenis;
}

export function destroySmoothScroll() {
    if (lenis) {
        lenis.destroy();
        lenis = null;
    }
}

export function getLenis() {
    return lenis;
}

export function scrollTo(target, options = {}) {
    if (lenis) {
        lenis.scrollTo(target, options);
    }
}
