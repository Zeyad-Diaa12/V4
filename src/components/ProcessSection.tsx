const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Discovery",
      description: "We dive deep into understanding your business, goals, and challenges.",
    },
    {
      number: "02",
      title: "Planning",
      description: "Our team designs a comprehensive roadmap with clear milestones.",
    },
    {
      number: "03",
      title: "Development",
      description: "Agile development ensures quick delivery with highest quality.",
    },
    {
      number: "04",
      title: "Launch & Support",
      description: "We deploy your solution and provide continuous support.",
    },
  ];

  return (
    <section id="process" className="relative min-h-screen py-8 md:py-16 overflow-hidden flex items-center">
      {/* Background */}
      <div className="absolute inset-0 hexagon-pattern opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 md:w-80 md:h-80 bg-primary/5 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-0 right-0 w-40 h-40 md:w-56 md:h-56 bg-[hsl(73,100%,57%)]/10 rounded-full blur-3xl animate-pulse-glow delay-500 animate-float-reverse-medium" />
      
      {/* Blurred Moving Hexagons - Smaller */}
      <div className="absolute top-10 left-1/4 w-12 h-12 opacity-15 blur-sm animate-float-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-5 right-1/3 w-16 h-16 opacity-10 blur-md animate-float-reverse-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-3">
            HOW WE WORK
          </div>
          <h2 className="scroll-animate text-2xl md:text-3xl font-bold mb-2">
            <span className="text-foreground">Our </span>
            <span className="text-gradient-moving">Process</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm">
            A proven methodology that delivers results every time.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="scroll-animate relative group"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+1.5rem)] w-[calc(100%-3rem)] h-0.5 bg-gradient-to-r from-primary/50 to-secondary/50" />
              )}
              
              {/* Card */}
              <div className="glass-card p-3 md:p-4 text-center hover-lift h-full">
                {/* Number */}
                <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-3 relative">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform group-hover:rotate-12 transition-transform duration-500">
                    <defs>
                      <linearGradient id={`process-gradient-${step.number}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(220, 100%, 46%)" />
                        <stop offset="100%" stopColor="hsl(255, 60%, 59%)" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="50,3 93,25 93,75 50,97 7,75 7,25"
                      fill={`url(#process-gradient-${step.number})`}
                      className="drop-shadow-lg"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-base md:text-lg font-bold text-primary-foreground">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-sm md:text-base font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-[10px] md:text-xs leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
