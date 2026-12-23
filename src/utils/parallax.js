import { useEffect, useRef, useState } from 'react';

/**
 * Checks if the user prefers reduced motion.
 */
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Drives smooth scroll-based parallax via CSS custom properties on a target container
 * using requestAnimationFrame and passive scroll listeners (no React re-renders on scroll).
 */
export function useScrollParallax(containerRef, resetKey = '') {
  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const isTouch =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches;
    const lerpFactor = isTouch ? 1 : 0.22;

    let rafId = null;
    let currentY = window.scrollY;
    let targetY = window.scrollY;

    const update = () => {
      // Direct 1:1 tracking on touch screens for crisp mobile scroll; gentle lerp on desktop
      if (lerpFactor >= 1) {
        currentY = targetY;
      } else {
        currentY += (targetY - currentY) * lerpFactor;
        if (Math.abs(targetY - currentY) < 0.35) {
          currentY = targetY;
        }
      }

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, currentY / maxScroll));

      el.style.setProperty('--scroll-y', `${currentY.toFixed(2)}px`);
      el.style.setProperty('--scroll-raw', currentY.toFixed(2));
      el.style.setProperty('--scroll-progress', progress.toFixed(4));

      // Per-section normalized values:
      // --sec-offset: -1.5 to 1.5 around viewport center (0 when centered)
      // --sec-progress: 0 when section top hits viewport bottom, 1 when bottom leaves viewport top
      const sections = el.querySelectorAll('[data-parallax-section]');
      const vh = window.innerHeight || 800;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1.5, Math.min(1.5, centerOffset));
        sec.style.setProperty('--sec-offset', clamped.toFixed(4));

        const totalTravel = rect.height + vh;
        const traveled = vh - rect.top;
        const secProgress = Math.max(0, Math.min(1, traveled / Math.max(1, totalTravel)));
        sec.style.setProperty('--sec-progress', secProgress.toFixed(4));
      });

      if (lerpFactor < 1 && Math.abs(targetY - currentY) >= 0.35) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = null;
      }
    };

    const onScroll = () => {
      targetY = window.scrollY;
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    // Initial pass
    update();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [containerRef, resetKey]);
}

/**
 * Intersection Observer hook for scroll-triggered entrance animations.
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => prefersReducedMotion() || typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: options.threshold ?? 0.16,
        rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, options.rootMargin, options.threshold]);

  return [ref, isVisible];
}
