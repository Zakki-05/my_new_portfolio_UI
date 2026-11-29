import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Section Reveal ───────────────────────────────────────────────────────────

export function revealSection(element: Element) {
  return gsap.fromTo(
    element,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        end: 'top 50%',
        toggleActions: 'play none none reverse',
      },
    }
  );
}

// ─── Stagger children ─────────────────────────────────────────────────────────

export function revealStagger(
  parent: Element,
  selector: string,
  stagger = 0.1,
  delay = 0
) {
  const children = parent.querySelectorAll(selector);
  if (!children.length) return;

  return gsap.fromTo(
    children,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger,
      delay,
      scrollTrigger: {
        trigger: parent,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  );
}

// ─── Horizontal slide ────────────────────────────────────────────────────────

export function slideInLeft(element: Element, delay = 0) {
  return gsap.fromTo(
    element,
    { opacity: 0, x: -40 },
    {
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: 'power2.out',
      delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
}

export function slideInRight(element: Element, delay = 0) {
  return gsap.fromTo(
    element,
    { opacity: 0, x: 40 },
    {
      opacity: 1,
      x: 0,
      duration: 0.7,
      ease: 'power2.out',
      delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
}

// ─── Scale up ────────────────────────────────────────────────────────────────

export function scaleIn(element: Element, delay = 0) {
  return gsap.fromTo(
    element,
    { opacity: 0, scale: 0.9 },
    {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'back.out(1.4)',
      delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    }
  );
}

// ─── Gradient text shimmer ────────────────────────────────────────────────────

export function shimmerText(element: Element) {
  return gsap.fromTo(
    element,
    { backgroundPosition: '200% center' },
    {
      backgroundPosition: '-200% center',
      duration: 4,
      ease: 'none',
      repeat: -1,
    }
  );
}

// ─── Floating animation (hero elements) ──────────────────────────────────────

export function floatElement(element: Element, amplitude = 10, duration = 3) {
  return gsap.to(element, {
    y: `+=${amplitude}`,
    duration,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
}

// ─── Cleanup helper ───────────────────────────────────────────────────────────

export function killAll() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  gsap.killTweensOf('*');
}

export { gsap, ScrollTrigger };
