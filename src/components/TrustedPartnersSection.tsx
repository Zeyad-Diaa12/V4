const TrustedPartnersSection = () => {
  const partners = [
    { name: "TechFlow", industry: "Technology" },
    { name: "DataNest", industry: "Analytics" },
    { name: "CloudPeak", industry: "Cloud Services" },
    { name: "InnovateCo", industry: "Consulting" },
    { name: "DigitalWave", industry: "Marketing" },
    { name: "SecureNet", industry: "Cybersecurity" },
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/3 right-0 w-56 h-56 bg-[hsl(73,100%,57%)]/10 rounded-full blur-3xl animate-float-reverse-slow" />
      <div className="absolute bottom-1/3 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />

      {/* Blurred Moving Hexagons */}
      <div className="absolute top-20 left-1/4 w-12 h-12 opacity-20 blur-sm animate-float-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-1/4 w-10 h-10 opacity-15 blur-md animate-float-reverse-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
            COLLABORATIONS
          </div>
          <h2 className="scroll-animate text-2xl md:text-4xl font-bold">
            <span className="text-foreground">Trusted </span>
            <span className="text-gradient-moving">Partners</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm md:text-base mt-4 max-w-2xl mx-auto">
            We've had the privilege of working with industry leaders and innovative companies who share our vision for digital excellence.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="scroll-animate glass-card p-6 md:p-8 hover-lift group text-center"
            >
              {/* Partner Logo Placeholder - Hexagon Shape */}
              <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto mb-4">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <defs>
                    <linearGradient id={`partner-grad-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(220, 100%, 46%)" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="hsl(255, 60%, 59%)" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="50,3 93,25 93,75 50,97 7,75 7,25"
                    fill={`url(#partner-grad-${index})`}
                    stroke="hsl(220, 100%, 46%)"
                    strokeWidth="1.5"
                    strokeOpacity="0.4"
                    className="group-hover:stroke-opacity-80 transition-all duration-300"
                  />
                  <text
                    x="50"
                    y="55"
                    textAnchor="middle"
                    fill="hsl(220, 100%, 60%)"
                    fontSize="24"
                    fontWeight="bold"
                    className="group-hover:fill-[hsl(73,100%,57%)] transition-all duration-300"
                  >
                    {partner.name.charAt(0)}
                  </text>
                </svg>
              </div>

              {/* Partner Info */}
              <h3 className="text-foreground font-semibold text-sm md:text-base mb-1 group-hover:text-primary transition-colors duration-300">
                {partner.name}
              </h3>
              <span className="text-muted-foreground text-xs">
                {partner.industry}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="scroll-animate text-muted-foreground text-sm mb-4">
            Interested in partnering with us?
          </p>
          <a
            href="/contact"
            className="scroll-animate inline-flex items-center gap-2 glass-button bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 text-sm"
          >
            Get In Touch
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrustedPartnersSection;
