import { useEffect, useRef } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
}

/**
 * Hook that applies scroll-based appearing/disappearing animations to elements
 * with the class "scroll-animate" inside the provided ref container.
 */
export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const { threshold = 0.1, rootMargin = '0px 0px -50px 0px' } = options;
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll('.scroll-animate, .scroll-animate-scale, .scroll-animate-left, .scroll-animate-right');
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('scroll-animate-visible');
            entry.target.classList.remove('scroll-animate-hidden');
          } else {
            entry.target.classList.remove('scroll-animate-visible');
            entry.target.classList.add('scroll-animate-hidden');
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => {
      // Set initial state
      el.classList.add('scroll-animate-hidden');
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [threshold, rootMargin]);

  return containerRef;
}
