import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CountUp = ({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`count-up-${end}-${suffix.replace(/\W/g, '')}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [end, suffix, hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      if (progress < duration) {
        const nextCount = Math.min(Math.floor((progress / duration) * end), end);
        setCount(nextCount);
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted, end, duration]);

  return <span id={`count-up-${end}-${suffix.replace(/\W/g, '')}`}>{count}{suffix}</span>;
};

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-12 md:py-16">
      {/* Background Glow Elements */}
      
      {/* Gradient Orbs - Smaller */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 md:w-72 md:h-72 bg-primary/20 rounded-full blur-3xl animate-pulse-glow animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 md:w-60 md:h-60 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow delay-500 animate-float-reverse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 bg-[hsl(73,100%,57%)]/10 rounded-full blur-3xl animate-pulse-glow delay-1000 animate-float-medium" />
      
      {/* Blurred Moving Hexagons - Smaller */}
      <div className="absolute top-10 left-10 w-16 h-16 opacity-20 blur-sm animate-float-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 w-20 h-20 opacity-10 blur-md animate-float-reverse-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[hsl(73,100%,57%)]">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      
      {/* Large Hexagon Decoration - Smaller */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] opacity-10 animate-spin-slow">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <defs>
            <linearGradient id="hero-hex-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 100%, 46%)" />
              <stop offset="100%" stopColor="hsl(255, 60%, 59%)" />
            </linearGradient>
          </defs>
          <polygon
            points="50,3 93,25 93,75 50,97 7,75 7,25"
            fill="none"
            stroke="url(#hero-hex-gradient)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="space-y-4 md:space-y-6">
          {/* Tagline Badge */}
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-4 py-1.5 text-xs font-medium tracking-widest text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            YOUR DIGITAL HIVE
          </div>

          {/* Main Heading - Line 1 */}
          <div className="scroll-animate text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Transform Your
          </div>

          {/* Main Heading - Line 2 */}
          <div className="scroll-animate text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gradient-moving text-glow overflow-visible pb-1">
            Business Digitally
          </div>

          {/* Subtitle */}
          <p className="scroll-animate text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            We create automation systems, websites, apps, and e-commerce solutions 
            that help businesses work efficiently and grow confidently.
          </p>

          {/* CTA Buttons */}
          <div className="scroll-animate flex flex-col sm:flex-row gap-3 justify-center items-center pt-2">
            <Link
              to="/services"
              className="glass-button bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 text-sm"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="glass-button border-gradient bg-transparent text-foreground px-6 py-2.5 text-sm"
            >
              Get in Touch
            </Link>
          </div>

          {/* Stats */}
          <div className="scroll-animate grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto">
            {[
              { value: 50, suffix: "+", label: "Projects" },
              { value: 100, suffix: "%", label: "Satisfaction" },
              { value: 24, suffix: "/7", label: "Support" },
            ].map((stat) => (
              <div 
                key={stat.label} 
                className="text-center"
              >
                <div className="text-xl md:text-2xl font-bold gradient-text tabular-nums">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
