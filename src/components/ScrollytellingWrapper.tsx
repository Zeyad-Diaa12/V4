import { useEffect, useRef, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ScrollytellingWrapperProps {
  children: ReactNode;
}

/**
 * Wrapper component that applies scrollytelling behavior to all sections
 * On DESKTOP: Sections pin and scrub-animate (Scrollytelling).
 * On MOBILE: Sections scroll naturally with simple trigger-based reveals (Standard Scrolling).
 */
const ScrollytellingWrapper = ({ children }: ScrollytellingWrapperProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // Use GSAP matchMedia for robust responsive logic
    const mm = gsap.matchMedia();
    const sections = wrapper.querySelectorAll('section');

    // --- DESKTOP LOGIC ---
    mm.add("(min-width: 769px)", () => {
      sections.forEach((section) => {
        if (section.hasAttribute('data-skip-scrollytelling')) return;

        const revealElements = section.querySelectorAll('[data-reveal]');
        if (revealElements.length === 0) return;

        // Check for Scroll vs Pin mode
        // Tall sections (like Team/Testimonials) benefit from "batch" (standard scroll)
        const mode = section.getAttribute('data-scrolly-mode') || 'pin';

        // Set initial state
        revealElements.forEach((el) => {
          const direction = (el as HTMLElement).dataset.reveal || 'up';
          gsap.set(el, getInitialState(direction));
        });

        if (mode === 'batch') {
          const elements = Array.from(revealElements);
          // Standard Scrolling with ScrollTrigger Batch (Same as Mobile but for Desktop)
          ScrollTrigger.batch(elements, {
           start: "top 95%",
           end: "bottom 5%",
           onEnter: (batch) => gsap.to(batch, { opacity: 1, x: 0, y: 0, scale: 1, stagger: 0.15, duration: 0.8, ease: "back.out(1.7)", overwrite: true }),
           onLeave: (batch) => gsap.to(batch, { opacity: 0, y: -50, stagger: 0.1, duration: 0.6, ease: "power2.in", overwrite: true }),
           onEnterBack: (batch) => gsap.to(batch, { opacity: 1, x: 0, y: 0, scale: 1, stagger: 0.15, duration: 0.8, ease: "back.out(1.7)", overwrite: true }),
           onLeaveBack: (batch) => gsap.to(batch, { opacity: 0, y: 50, stagger: 0.05, duration: 0.4, ease: "power2.in", overwrite: true })
          });
          return;
        }

        // --- PINNING LOGIC (Default) ---
        // Calculate scroll timing based on element count
        const animationScroll = Math.max(revealElements.length * 15, 35);
        const extendedViewTime = 60; 
        const totalScrollDistance = animationScroll + extendedViewTime;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: `+=${totalScrollDistance}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        const animationPortion = animationScroll / (totalScrollDistance || 1);
        
        revealElements.forEach((el, index) => {
          tl.to(
            el,
            { opacity: 1, x: 0, y: 0, scale: 1, duration: 1.5, ease: "power2.out" },
            (index * 0.12) * animationPortion 
          );
        });

        // Pause for viewing
        tl.to({}, { duration: extendedViewTime / 100 });
      });
    });

    // --- MOBILE LOGIC (No Pinning - Simple Batch Reveal) ---
    mm.add("(max-width: 768px)", () => {
      sections.forEach((section) => {
        const revealElements = section.querySelectorAll('[data-reveal]');
        if (revealElements.length === 0) return;

        // Set initial state
        revealElements.forEach((el) => {
          const direction = (el as HTMLElement).dataset.reveal || 'up';
          gsap.set(el, getInitialState(direction));
        });

        // Batch reveal without pinning
        ScrollTrigger.batch(revealElements, {
          start: "top 85%",
          end: "bottom 15%", // Define an active zone
          onEnter: (batch) => {
            gsap.to(batch, {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              stagger: 0.1,
              duration: 0.6,
              ease: "power2.out",
              overwrite: true
            });
          },
          onLeave: (batch) => {
            gsap.to(batch, {
              opacity: 0,
              y: -50,
              stagger: 0.1,
              duration: 0.6,
              ease: "power2.in",
              overwrite: true
            });
          },
          onEnterBack: (batch) => {
             gsap.to(batch, {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              stagger: 0.1,
              duration: 0.6,
              ease: "power2.out",
              overwrite: true
            });
          },
          onLeaveBack: (batch) => {
            gsap.to(batch, {
              opacity: 0, 
              y: 50, 
              stagger: 0.05, 
              duration: 0.4, 
              ease: "power2.in", 
              overwrite: true 
            });
          }
        });
      });
    });

    return () => mm.revert(); // Cleanup matchMedia on unmount
  }, []);

  // Helper for initial states
  const getInitialState = (direction: string): gsap.TweenVars => {
    switch (direction) {
      case 'left': return { opacity: 0, x: -50, y: 0 };
      case 'right': return { opacity: 0, x: 50, y: 0 };
      case 'down': return { opacity: 0, y: -50 };
      case 'scale': return { opacity: 0, scale: 0.9, y: 0 };
      case 'fade': return { opacity: 0 };
      default: return { opacity: 0, y: 50 };
    }
  };

  return (
    <div ref={wrapperRef} className="scrollytelling-wrapper">
      {children}
    </div>
  );
};

export default ScrollytellingWrapper;
