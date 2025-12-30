const AboutSection = () => {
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
    <section id="about" className="relative min-h-screen py-8 md:py-16 overflow-hidden flex items-center">
      {/* Background Glow - Smaller */}
      <div className="absolute top-1/2 left-0 w-48 h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 animate-float-slow" />
      <div className="absolute top-1/2 right-0 w-40 h-40 md:w-56 md:h-56 bg-[hsl(73,100%,57%)]/10 rounded-full blur-3xl -translate-y-1/2 animate-pulse-glow delay-700 animate-float-reverse-slow" />
      
      {/* Blurred Moving Hexagons - Smaller */}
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
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-4">
            <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary">
              ABOUT US
            </div>
            
            <h2 className="scroll-animate text-2xl md:text-3xl font-bold leading-tight">
              <span className="text-foreground">Built on the </span>
              <span className="text-gradient-moving">Hive Philosophy</span>
            </h2>
            
            <p className="scroll-animate text-muted-foreground text-sm leading-relaxed">
              HEXAZ is a digital-first technology company built on the hive philosophy—fast, 
              smart, and collaborative. Inspired by the precision of the hexagon, we create 
              solutions that help businesses work efficiently and grow confidently.
            </p>
            
            <p className="scroll-animate text-muted-foreground text-xs leading-relaxed">
              Every tool we build delivers digital nectar that fuels sustained, measurable success. 
              We position ourselves as Digital Transformers, not merely providing software but 
              actively reshaping how businesses operate.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {features.map((item) => (
                <div 
                  key={item.label}
                  className="scroll-animate flex items-center gap-2 glass-card p-2 md:p-3 hover-lift"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-medium text-foreground text-xs md:text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hive Rules */}
          <div className="scroll-animate glass-card p-4 md:p-6 space-y-3">
            <h3 className="text-lg md:text-xl font-bold text-foreground mb-3">
              The Hive Rules <span className="text-gradient-moving">(SHIFT-G)</span>
            </h3>
            
            <div className="space-y-2">
              {hiveRules.map((rule) => (
                <div
                  key={rule.letter}
                  className="scroll-animate flex items-center gap-3 p-2 md:p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-500 group"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-sm md:text-base font-bold text-primary-foreground group-hover:scale-110 transition-transform duration-300">
                    {rule.letter}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-xs md:text-sm">{rule.rule}</div>
                    <div className="text-[10px] md:text-xs text-muted-foreground">{rule.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
