import { useEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import WelcomeSection from "@/components/WelcomeSection";
import HeroSection from "@/components/HeroSection";

import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingHexagons from "@/components/FloatingHexagons";

// Map section names to their IDs
const sectionMap: Record<string, string> = {
  home: "hero",
  hero: "hero",
  services: "services",
  process: "process",
  testimonials: "testimonials",
  contact: "contact",
};

interface IndexProps {
  section?: string;
}

const Index = ({ section }: IndexProps) => {
  const mainRef = useRef<HTMLElement>(null);
  const location = useLocation();

  // Handle section navigation (scrolling to sections based on route or hash)
  useEffect(() => {
    // Check for section prop from route
    if (section && sectionMap[section]) {
      setTimeout(() => {
        const element = document.getElementById(sectionMap[section]);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    // Fallback to hash navigation
    else if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    // If no section specified (root URL "/"), scroll to top (welcome section)
    else if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [section, location]);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const elements = main.querySelectorAll('.scroll-animate');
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
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    elements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingHexagons />
      
      {/* Navbar - hidden on welcome screen */}
      <Navbar hideOnWelcome={true} />
      
      <main ref={mainRef}>
        <WelcomeSection />
        <div className="scroll-animate"><HeroSection /></div>

        <div className="scroll-animate"><ServicesSection /></div>
        <div className="scroll-animate"><ProcessSection /></div>
        <div className="scroll-animate"><TestimonialsSection /></div>
        <div className="scroll-animate"><ContactSection /></div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
