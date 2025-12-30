import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface UseScrollytellingOptions {
  // How long the section stays pinned (in viewport heights)
  scrubDuration?: number;
  // Whether to enable scrubbing (animation follows scroll)
  scrub?: boolean | number;
  // Start position relative to viewport
  start?: string;
  // End position relative to viewport
  end?: string;
  // Animation markers for debugging
  markers?: boolean;
}

/**
 * Hook to create a scrollytelling pinned section with element reveals
 * @param options Configuration for the scrollytelling behavior
 * @returns containerRef to attach to the section container
 */
export const useScrollytelling = (options: UseScrollytellingOptions = {}) => {
  const {
    scrubDuration = 1,
    scrub = 1,
    start = 'top top',
    end,
    markers = false,
  } = options;

  const containerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Find all elements with data-reveal attribute
    const revealElements = container.querySelectorAll('[data-reveal]');
    
    // Calculate end position based on number of elements if not provided
    const calculatedEnd = end || `+=${window.innerHeight * scrubDuration}`;

    // Create the main ScrollTrigger for pinning
    triggerRef.current = ScrollTrigger.create({
      trigger: container,
      start,
      end: calculatedEnd,
      pin: true,
      scrub: scrub,
      markers,
      onUpdate: (self) => {
        const progress = self.progress;
        const numElements = revealElements.length;
        
        revealElements.forEach((el, index) => {
          const element = el as HTMLElement;
          // Calculate when this element should start and end revealing
          const elementStart = index / numElements;
          const elementEnd = (index + 1) / numElements;
          
          // Calculate element's individual progress (0 to 1)
          let elementProgress = 0;
          if (progress >= elementEnd) {
            elementProgress = 1;
          } else if (progress > elementStart) {
            elementProgress = (progress - elementStart) / (elementEnd - elementStart);
          }
          
          // Apply reveal animation
          element.style.opacity = String(elementProgress);
          element.style.transform = `translateY(${(1 - elementProgress) * 30}px)`;
        });
      },
    });

    // Initial state - hide all reveal elements
    revealElements.forEach((el) => {
      const element = el as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'none';
    });

    return () => {
      triggerRef.current?.kill();
    };
  }, [scrubDuration, scrub, start, end, markers]);

  return containerRef;
};

/**
 * Higher-level hook for section-based scrollytelling
 * Pins the section and animates children in sequence
 */
export const useSectionScrollytelling = (options: UseScrollytellingOptions = {}) => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const {
      scrub = 1,
      start = 'top top',
      markers = false,
    } = options;

    // Get all direct children or elements with data-animate
    const animateElements = container.querySelectorAll('[data-animate]');
    
    if (animateElements.length === 0) return;

    // Create timeline for sequenced animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start,
        end: `+=${animateElements.length * 50}%`,
        pin: true,
        scrub,
        markers,
      },
    });

    // Add each element to the timeline
    animateElements.forEach((el, index) => {
      tl.fromTo(
        el,
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        },
        index * 0.5 // Stagger start time
      );
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === container) {
          st.kill();
        }
      });
    };
  }, [options]);

  return containerRef;
};

/**
 * Simple fade-in on scroll without pinning
 * Use this for elements that should just fade in when scrolled into view
 */
export const useScrollFadeIn = () => {
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    gsap.fromTo(
      element,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === element) {
          st.kill();
        }
      });
    };
  }, []);

  return elementRef;
};

export { gsap, ScrollTrigger };
