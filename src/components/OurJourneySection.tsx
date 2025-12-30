const OurJourneySection = () => {
  const milestones = [
    {
      year: "2024",
      title: "The Hive Awakens",
      description: "HEXAZ was founded with a vision to transform digital landscapes through innovative technology solutions.",
      icon: "🚀"
    },
    {
      year: "2024",
      title: "First Nectar",
      description: "Secured our first enterprise client and delivered a comprehensive digital transformation project.",
      icon: "🎯"
    },
    {
      year: "2025",
      title: "Hive Expansion",
      description: "Expanded our team and service offerings, adding AI-powered solutions and automation services.",
      icon: "⚡"
    },
    {
      year: "2025",
      title: "Global Reach",
      description: "Extended operations across borders, embracing a freelance-first, borderless business model.",
      icon: "🌍"
    },
    {
      year: "2026",
      title: "Future Ready",
      description: "Continuing to innovate with cutting-edge web, app, and e-commerce solutions for businesses worldwide.",
      icon: "✨"
    },
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 animate-float-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
            OUR STORY
          </div>
          <h2 className="scroll-animate text-2xl md:text-4xl font-bold">
            <span className="text-foreground">Our </span>
            <span className="text-gradient-moving">Journey</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm md:text-base mt-4 max-w-2xl mx-auto">
            From humble beginnings to a thriving digital hive, discover the milestones that shaped HEXAZ into the innovative force it is today.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/30 md:-translate-x-1/2" />

          {/* Milestones */}
          <div className="space-y-8 md:space-y-12">
            {milestones.map((milestone, index) => (
              <div
                key={index}
                className={`scroll-animate relative flex items-start gap-6 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-background md:-translate-x-1/2 z-10 shadow-lg shadow-primary/30" />

                {/* Content Card */}
                <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"}`}>
                  <div className="glass-card p-5 md:p-6 hover-lift group">
                    <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                      <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{milestone.icon}</span>
                      <div>
                        <span className="text-primary text-xs font-semibold tracking-wider">{milestone.year}</span>
                        <h3 className="text-foreground font-bold text-base md:text-lg">{milestone.title}</h3>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurJourneySection;
