import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingHexagons from "@/components/FloatingHexagons";

interface OfferingItem {
  title: string;
  description: string;
  icon: string;
}

interface EdgeItem {
  title: string;
  description: string;
}

interface PortfolioItem {
  title: string;
  description: string;
  tags: string[];
  image?: string;
}

interface ServicePageProps {
  serviceName: string;
  serviceTagline: string;
  serviceDescription: string;
  ServiceIcon: LucideIcon;
  gradient: string;
  offerings: OfferingItem[];
  edges: EdgeItem[];
  portfolio: PortfolioItem[];
}

const ServicePageLayout = ({
  serviceName,
  serviceTagline,
  serviceDescription,
  ServiceIcon,
  gradient,
  offerings,
  edges,
  portfolio,
}: ServicePageProps) => {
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

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingHexagons />
      <Navbar hideOnWelcome={false} />
      
      <main ref={mainRef} className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[50vh] py-16 md:py-24 overflow-hidden flex items-center">
          {/* Background Glow */}
          <div className="absolute top-1/2 left-0 w-48 h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 animate-float-slow" />
          <div className="absolute top-1/2 right-0 w-40 h-40 md:w-56 md:h-56 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 animate-pulse-glow" />
          
          <div className="container mx-auto px-4 relative z-10">
            {/* Breadcrumb */}
            <div className="scroll-animate mb-8">
              <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Home
              </Link>
              <span className="text-muted-foreground mx-2">/</span>
              <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                Services
              </Link>
              <span className="text-muted-foreground mx-2">/</span>
              <span className="text-primary text-sm">{serviceName}</span>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Icon */}
              <div className={`scroll-animate w-20 h-20 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
                <ServiceIcon className="w-10 h-10 md:w-14 md:h-14 text-primary-foreground" />
              </div>
              
              {/* Content */}
              <div className="text-center md:text-left">
                <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
                  SERVICE
                </div>
                <h1 className="scroll-animate text-3xl md:text-5xl font-bold mb-4">
                  <span className="text-foreground">{serviceName.split(' ')[0]} </span>
                  <span className="text-gradient-moving">{serviceName.split(' ').slice(1).join(' ')}</span>
                </h1>
                <p className="scroll-animate text-lg md:text-xl text-primary font-medium mb-2">
                  {serviceTagline}
                </p>
                <p className="scroll-animate text-muted-foreground text-sm md:text-base max-w-2xl">
                  {serviceDescription}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute top-1/4 right-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
                OFFERINGS
              </div>
              <h2 className="scroll-animate text-2xl md:text-4xl font-bold">
                <span className="text-foreground">What We </span>
                <span className="text-gradient-moving">Offer</span>
              </h2>
              <p className="scroll-animate text-muted-foreground text-sm md:text-base mt-4 max-w-2xl mx-auto">
                Comprehensive solutions tailored to your specific needs
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {offerings.map((offering, index) => (
                <div
                  key={index}
                  className="scroll-animate glass-card p-5 md:p-6 hover-lift group"
                >
                  <span className="text-3xl mb-4 block group-hover:scale-110 transition-transform duration-300">
                    {offering.icon}
                  </span>
                  <h3 className="text-foreground font-bold text-base md:text-lg mb-2">
                    {offering.title}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                    {offering.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Edge Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute bottom-1/4 left-0 w-56 h-56 bg-secondary/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
                WHY CHOOSE US
              </div>
              <h2 className="scroll-animate text-2xl md:text-4xl font-bold">
                <span className="text-foreground">Our </span>
                <span className="text-gradient-moving">Edge</span>
              </h2>
              <p className="scroll-animate text-muted-foreground text-sm md:text-base mt-4 max-w-2xl mx-auto">
                What sets us apart from the competition
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
              {edges.map((edge, index) => (
                <div
                  key={index}
                  className="scroll-animate glass-card p-5 md:p-6 hover-lift group text-center"
                >
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <span className="text-xl md:text-2xl font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-foreground font-bold text-base md:text-lg mb-2">
                    {edge.title}
                  </h3>
                  <p className="text-muted-foreground text-xs md:text-sm leading-relaxed">
                    {edge.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-[hsl(73,100%,57%)]/5 rounded-full blur-3xl" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
              <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
                OUR WORK
              </div>
              <h2 className="scroll-animate text-2xl md:text-4xl font-bold">
                <span className="text-foreground">Featured </span>
                <span className="text-gradient-moving">Projects</span>
              </h2>
              <p className="scroll-animate text-muted-foreground text-sm md:text-base mt-4 max-w-2xl mx-auto">
                See how we've helped businesses like yours succeed
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {portfolio.map((project, index) => (
                <div
                  key={index}
                  className="scroll-animate glass-card overflow-hidden hover-lift group"
                >
                  {/* Project Image Placeholder */}
                  <div className="h-40 md:h-48 bg-gradient-to-br from-muted/50 to-muted/20 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-16 h-16 text-primary/30">
                      <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
                    </svg>
                  </div>
                  
                  <div className="p-5 md:p-6">
                    <h3 className="text-foreground font-bold text-base md:text-lg mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-xs md:text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="scroll-animate glass-card p-8 md:p-12 text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                <span className="text-foreground">Ready to Get </span>
                <span className="text-gradient-moving">Started?</span>
              </h2>
              <p className="text-muted-foreground text-sm md:text-base mb-6">
                Let's discuss how our {serviceName.toLowerCase()} can transform your business.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 glass-button bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 text-sm"
              >
                Get In Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ServicePageLayout;
