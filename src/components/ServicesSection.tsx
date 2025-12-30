import { Link } from "react-router-dom";
import { Bot, Code, ShoppingCart, Megaphone, ArrowRight } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Bot,
      title: "Automation Solutions",
      description: "Streamline operations with intelligent automation powered by AI.",
      features: ["AI Sales Agents", "Support Bots", "Workflow Automation", "Data Analytics"],
      gradient: "from-primary to-primary/60",
      link: "/services/automation",
    },
    {
      icon: Code,
      title: "Web & App Development",
      description: "Comprehensive development for robust digital platforms.",
      features: ["Custom Websites", "Mobile Apps", "PWAs", "API Development"],
      gradient: "from-secondary to-secondary/60",
      link: "/services/development",
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Solutions",
      description: "Transform traditional businesses into competitive online enterprises.",
      features: ["Online Stores", "Payment Integration", "Social Commerce", "Multi-Channel"],
      gradient: "from-primary to-secondary",
      link: "/services/ecommerce",
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Strategic marketing combined with automation for real results.",
      features: ["Meta Ads", "Performance Marketing", "Lead Nurturing", "Ad Automation"],
      gradient: "from-secondary to-primary",
      link: "/services/marketing",
    },
  ];

  return (
    <section id="services" className="relative min-h-screen py-8 md:py-16 overflow-hidden flex items-center">
      {/* Background Elements - Smaller */}
      <div className="absolute top-0 right-0 w-48 h-48 md:w-72 md:h-72 bg-secondary/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-0 left-0 w-40 h-40 md:w-60 md:h-60 bg-primary/10 rounded-full blur-3xl animate-float-reverse-slow" />

      {/* Blurred Moving Hexagons - Smaller */}
      <div className="absolute top-1/4 left-5 w-12 h-12 opacity-10 blur-sm animate-float-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[hsl(73,100%,57%)]">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-1/3 right-10 w-10 h-10 opacity-20 blur-md animate-float-reverse-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-4">
            OUR SERVICES
          </div>
          <h2 className="scroll-animate text-2xl md:text-3xl font-bold mb-3">
            <span className="text-foreground">Digital Solutions </span>
            <span className="text-gradient-moving">That Transform</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm">
            Four pillars of excellence designed to address every digital need of modern businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.link}
              className="scroll-animate glass-card p-4 md:p-6 hover-lift group relative block"
            >
              {/* Icon */}
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className="w-5 h-5 md:w-6 md:h-6 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-1.5 text-xs">
                    <div className="w-1 h-1 rounded-full bg-primary" />
                    <span className="text-foreground/80">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Learn More Link */}
              <div className="flex items-center gap-1 text-primary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Learn More
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </div>

              {/* Hover Hexagon */}
              <div className="absolute top-3 right-3 w-12 h-12 opacity-0 group-hover:opacity-20 transition-opacity duration-500">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <polygon
                    points="50,3 93,25 93,75 50,97 7,75 7,25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-primary"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
