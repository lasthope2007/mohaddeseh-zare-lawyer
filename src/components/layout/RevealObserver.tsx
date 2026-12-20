'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Subtle reveal-on-scroll for elements marked with [data-reveal].
 *
 * Content is visible by default. Only elements below the first screen are
 * hidden (after hydration) and then animated in when they enter the viewport.
 * The hero and first screen are never hidden, so LCP and the no-JS view are
 * always intact. Re-runs on client-side navigation.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (elements.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    const timers: number[] = [];

    const reveal = (element: HTMLElement) => {
      element.classList.add('reveal-done');
      timers.push(
        window.setTimeout(() => {
          element.classList.remove('reveal-pending', 'reveal-done');
        }, 1300)
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' }
    );

    const viewportHeight = window.innerHeight;
    for (const element of elements) {
      const rect = element.getBoundingClientRect();
      const alreadyVisible = rect.top < viewportHeight * 0.95 && rect.bottom > 0;
      if (alreadyVisible) continue;
      element.classList.add('reveal-pending');
      observer.observe(element);
    }

    // Safety net: if the observer missed anything that is on screen, show it.
    const fallback = window.setTimeout(() => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal].reveal-pending:not(.reveal-done)')
        .forEach((element) => {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) reveal(element);
        });
    }, 2500);
    timers.push(fallback);

    return () => {
      observer.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pathname]);

  return null;
}
