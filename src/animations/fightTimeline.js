// Fight timeline scroll animations

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Section 1: Fighter entrance from left and right
export function animateFaceoff(section) {
    const fighterLeft = section.querySelector('.fighter-left');
    const fighterRight = section.querySelector('.fighter-right');
    const centerText = section.querySelector('.faceoff-text');

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: 'top center',
            end: 'center center',
            scrub: 1,
        },
    });

    tl.from(fighterLeft, {
        x: -500,
        opacity: 0,
        duration: 1,
    })
        .from(fighterRight, {
            x: 500,
            opacity: 0,
            duration: 1,
        }, '<')
        .from(centerText, {
            scale: 0,
            opacity: 0,
            duration: 0.5,
        });
}

// Section 2: Timeline drawing animation
export function animateTimeline(section) {
    const timelineLine = section.querySelector('.timeline-line');
    const timelineItems = section.querySelectorAll('.timeline-item');

    gsap.from(timelineLine, {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1,
        scrollTrigger: {
            trigger: section,
            start: 'top center',
            end: 'center center',
            scrub: 1,
        },
    });

    timelineItems.forEach((item, index) => {
        gsap.from(item, {
            x: index % 2 === 0 ? -100 : 100,
            opacity: 0,
            duration: 0.5,
            scrollTrigger: {
                trigger: item,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
            },
        });
    });
}

// Section 3: Round-by-round animations
export function animateRound(section) {
    const roundNumber = section.querySelector('.round-number');
    const roundContent = section.querySelector('.round-content');
    const fighterImages = section.querySelectorAll('.round-fighter-img');

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: 'top center',
            toggleActions: 'play none none reverse',
        },
    });

    tl.from(roundNumber, {
        scale: 0,
        rotation: 360,
        opacity: 0,
        duration: 0.5,
    })
        .from(roundContent, {
            y: 50,
            opacity: 0,
            duration: 0.5,
        })
        .from(fighterImages, {
            scale: 0.8,
            opacity: 0,
            stagger: 0.2,
            duration: 0.5,
        });
}

// Section 4: Coolest moment zoom effect
export function animateCoolestMoment(section) {
    const image = section.querySelector('.moment-image');
    const text = section.querySelector('.moment-text');

    gsap.from(image, {
        scale: 1.5,
        opacity: 0,
        duration: 1.5,
        scrollTrigger: {
            trigger: section,
            start: 'top center',
            end: 'center center',
            scrub: 1,
        },
    });

    gsap.from(text, {
        y: 100,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
            trigger: text,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
        },
    });
}

// Section 5: Victory animation
export function animateResult(section) {
    const winner = section.querySelector('.winner-name');
    const details = section.querySelectorAll('.result-detail');
    const confetti = section.querySelector('.confetti');

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: 'top center',
            toggleActions: 'play none none reverse',
        },
    });

    tl.from(winner, {
        scale: 0,
        rotation: -10,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
    })
        .from(details, {
            y: 30,
            opacity: 0,
            stagger: 0.1,
            duration: 0.5,
        })
        .from(confetti, {
            opacity: 0,
            scale: 0,
            duration: 0.5,
        });
}

// Pin fight sections for scroll-based storytelling
export function pinFightSection(section, duration = 2) {
    ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${window.innerHeight * duration}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
    });
}
