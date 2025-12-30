import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingHexagons from "@/components/FloatingHexagons";
import OurJourneySection from "@/components/OurJourneySection";
import TrustedPartnersSection from "@/components/TrustedPartnersSection";

const About = () => {
  const mainRef = useRef<HTMLElement>(null);

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const hiveRules = [
    { letter: "S", rule: "BEE SMART", desc: "Automation and AI to simplify workflows" },
    { letter: "H", rule: "BEE HEXAZ", desc: "Join the hive. Get the nectar" },
    { letter: "I", rule: "BEE INNOVATIVE", desc: "Cutting-edge web, app, and e-commerce" },
    { letter: "F", rule: "BEE FAST", desc: "Agile development, quick delivery" },
    { letter: "T", rule: "BEE TRANSFORMING", desc: "Digital enterprise transformation" },
    { letter: "G", rule: "BEE GLOBAL", desc: "Freelance-first, borderless, future-ready" },
  ];

  const features = [
    { icon: "🎯", label: "Vision-Driven" },
    { icon: "⚡", label: "Fast Delivery" },
    { icon: "🌍", label: "Global Reach" },
    { icon: "🤖", label: "AI-Powered" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingHexagons />
      
      {/* Navbar - always visible on about page */}
      <Navbar hideOnWelcome={false} />
      
      <main ref={mainRef} className="pt-16">
        {/* Hero Section for About Page */}
        <section className="relative min-h-[60vh] py-16 md:py-24 overflow-hidden flex items-center">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-0 w-48 h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 animate-float-slow" />
          <div className="absolute top-1/2 right-0 w-40 h-40 md:w-56 md:h-56 bg-[hsl(73,100%,57%)]/10 rounded-full blur-3xl -translate-y-1/2 animate-pulse-glow delay-700 animate-float-reverse-slow" />
          
          {/* Blurred Moving Hexagons */}
          <div className="absolute top-10 right-1/3 w-10 h-10 opacity-20 blur-sm animate-float-medium">
            <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
              <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
            </svg>
          </div>
          <div className="absolute bottom-10 left-5 w-12 h-12 opacity-15 blur-md animate-float-reverse-fast">
            <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
              <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
            </svg>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="scroll-animate mb-8">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Home
              </Link>
              <span className="text-muted-foreground mx-2">/</span>
              <span className="text-primary text-sm">About</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-4">
                <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary">
                  ABOUT US
                </div>
                
                <h1 className="scroll-animate text-3xl md:text-5xl font-bold leading-tight">
                  <span className="text-foreground">Built on the </span>
                  <span className="text-gradient-moving">Hive Philosophy</span>
                </h1>
                
                <p className="scroll-animate text-muted-foreground text-sm md:text-base leading-relaxed">
                  HEXAZ is a digital-first technology company built on the hive philosophy—fast, 
                  smart, and collaborative. Inspired by the precision of the hexagon, we create 
                  solutions that help businesses work efficiently and grow confidently.
                </p>
                
                <p className="scroll-animate text-muted-foreground text-xs md:text-sm leading-relaxed">
                  Every tool we build delivers digital nectar that fuels sustained, measurable success. 
                  We position ourselves as Digital Transformers, not merely providing software but 
                  actively reshaping how businesses operate.
                </p>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  {features.map((item) => (
                    <div 
                      key={item.label}
                      className="scroll-animate flex items-center gap-2 glass-card p-3 md:p-4 hover-lift"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="font-medium text-foreground text-sm md:text-base">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Content - Hive Rules */}
              <div className="scroll-animate glass-card p-5 md:p-8 space-y-4">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                  The Hive Rules <span className="text-gradient-moving">(SHIFT-G)</span>
                </h3>
                
                <div className="space-y-3">
                  {hiveRules.map((rule) => (
                    <div
                      key={rule.letter}
                      className="scroll-animate flex items-center gap-4 p-3 md:p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-500 group"
                    >
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-base md:text-lg font-bold text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                        {rule.letter}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground text-sm md:text-base">{rule.rule}</div>
                        <div className="text-xs md:text-sm text-muted-foreground">{rule.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Journey Section */}
        <div className="scroll-animate">
          <OurJourneySection />
        </div>

        {/* Trusted Partners Section */}
        <div className="scroll-animate">
          <TrustedPartnersSection />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
