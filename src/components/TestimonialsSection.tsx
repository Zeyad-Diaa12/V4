import { useEffect, useState, useCallback, useRef } from "react";
import { Star, Quote, Circle } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { EmblaCarouselType } from "embla-carousel";
import { useIsMobile } from "@/hooks/use-mobile";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

const TestimonialsSection = () => {
  const [mounted, setMounted] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center", containScroll: "trimSnaps" }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  const onInit = useCallback((emblaApi: EmblaCarouselType) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onInit(emblaApi);
    onSelect(emblaApi);
    
    emblaApi.on("reInit", onInit);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    
  }, [emblaApi, onInit, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "CEO",
      company: "TechFlow Inc.",
      content: "HEXAZ transformed our digital infrastructure. Automation saved us 40 hours/week.",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Operations Director",
      company: "Global Retail Co.",
      content: "The e-commerce platform is exceptional. Online sales tripled in the first quarter!",
      rating: 5,
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Marketing Lead",
      company: "StartupHub",
      content: "Digital marketing automation is a game-changer. 200% increase in qualified leads.",
      rating: 5,
    },
    {
      id: 4,
      name: "David Thompson",
      role: "Founder",
      company: "InnovateNow",
      content: "Seamless collaboration. They delivered beyond expectations with an outstanding app.",
      rating: 5,
    },
    {
      id: 5,
      name: "Lisa Anderson",
      role: "CTO",
      company: "DataSync Solutions",
      content: "AI-powered automation revolutionized our workflow. Support team is responsive!",
      rating: 5,
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Business Owner",
      company: "E-Commerce Plus",
      content: "Transitioned from retail to digital operation with 150% growth in online sales.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="relative min-h-screen py-8 md:py-16 overflow-hidden flex items-center">
      {/* Background Elements - Smaller */}
      <div className="absolute top-1/4 left-0 w-40 h-40 md:w-56 md:h-56 bg-primary/10 rounded-full blur-3xl animate-pulse-glow animate-float-slow" />
      <div className="absolute bottom-1/4 right-0 w-48 h-48 md:w-64 md:h-64 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow delay-500 animate-float-reverse-slow" />
      
      {/* Blurred Moving Hexagons - Smaller */}
      <div className="absolute top-5 left-5 w-10 h-10 opacity-20 blur-sm animate-float-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[hsl(73,100%,57%)]">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-5 w-14 h-14 opacity-15 blur-md animate-float-reverse-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-3">
            <Quote className="w-3 h-3" />
            TESTIMONIALS
          </div>
          <h2 className="scroll-animate text-2xl md:text-3xl font-bold mb-2">
            <span className="text-foreground">What Our </span>
            <span className="text-gradient-moving">Clients Say</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm">
            Real feedback from businesses that transformed with HEXAZ.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="scroll-animate relative max-w-5xl mx-auto px-2 md:px-8">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-2 md:-ml-4 py-6 md:py-10">
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0 pl-2 md:pl-4"
                >
                  <div className="relative group w-full max-w-[220px] mx-auto transition-transform duration-300 hover:-translate-y-1 hover-drop-glow-mix">
                    
                    {/* Unified Hexagon Card - Smaller */}
                    <div className="relative aspect-[1/1.15] w-full filter drop-shadow-lg">
                      
                      {/* Single Unified Shapes Layer */}
                      <svg viewBox="0 0 400 460" className="w-full h-full absolute inset-0 overflow-visible">
                        <defs>
                          <linearGradient id={`hex-grad-${testimonial.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.15" />
                            <stop offset="100%" stopColor="hsl(var(--card))" stopOpacity="0.6" />
                          </linearGradient>
                          
                          {/* Animated Blue-Lime Gradient */}
                          <linearGradient id={`blue-lime-${testimonial.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3b82f6" />
                            <stop offset="50%" stopColor="#84cc16" />
                            <stop offset="100%" stopColor="#3b82f6" />
                            <animateTransform 
                              attributeName="gradientTransform" 
                              type="rotate" 
                              from="0 .5 .5" 
                              to="360 .5 .5" 
                              dur="3s" 
                              repeatCount="indefinite" 
                            />
                          </linearGradient>

                          <filter id={`hex-glow-${testimonial.id}`} x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                          </filter>
                        </defs>
                        
                        {/* 1. Glass Background */}
                        <path 
                          d="M200,5 L395,115 L395,345 L200,455 L5,345 L5,115 Z" 
                          fill={`url(#hex-grad-${testimonial.id})`}
                          className="backdrop-blur-sm"
                        />
                        
                        {/* 2. Border Stroke - Using Animated Gradient */}
                        <path 
                          d="M200,5 L395,115 L395,345 L200,455 L5,345 L5,115 Z" 
                          fill="none" 
                          stroke={`url(#blue-lime-${testimonial.id})`} 
                          strokeWidth="1.5" 
                          strokeOpacity="0.8"
                          className="group-hover:stroke-opacity-100 transition-all duration-500"
                        />
                        
                        {/* Corners Accents */}
                        <circle cx="395" cy="115" r="1.5" fill="hsl(var(--primary))" />
                        <circle cx="5" cy="345" r="1.5" fill="hsl(var(--primary))" />
                      </svg>

                      {/* Content Container (Absoluted over SVG) */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                        {/* Quote Icon */}
                        <div className="mb-2">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                            <Quote className="w-3 h-3 text-primary" />
                          </div>
                        </div>

                        {/* Rating */}
                        <div className="flex gap-0.5 mb-2">
                          {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <Star key={i} className="w-2.5 h-2.5 fill-primary text-primary" />
                          ))}
                        </div>

                        {/* Text */}
                        <p className="text-muted-foreground text-[9px] leading-relaxed mb-3 italic line-clamp-3">
                          "{testimonial.content}"
                        </p>

                        {/* Author */}
                        <div className="pt-2 border-t border-border/10 w-full">
                          <h4 className="font-bold text-foreground text-[10px] mb-0.5">{testimonial.name}</h4>
                          <div className="text-[8px] text-primary font-medium tracking-wide uppercase">
                            {testimonial.role}
                          </div>
                          <div className="text-[7px] text-muted-foreground">
                            {testimonial.company}
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hexagon Indicators */}
          <div className="flex justify-center gap-2 mt-4">
            {scrollSnaps.map((_, index) => {
              const isFilled = selectedIndex > 0 && index < selectedIndex;
              const isActive = index === selectedIndex;
              
              return (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`hexagon-indicator ${isActive ? 'active' : ''} ${isFilled ? 'filled' : ''}`}
                  style={{ width: '18px', height: '21px' }}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <svg viewBox="0 0 100 115" preserveAspectRatio="xMidYMid meet">
                    <defs>
                      <linearGradient id={`testimonial-hex-gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(220, 100%, 46%)" />
                        <stop offset="50%" stopColor="hsl(255, 60%, 59%)" />
                        <stop offset="100%" stopColor="hsl(73, 100%, 57%)" />
                      </linearGradient>
                    </defs>
                    {/* Background hexagon */}
                    <polygon
                      className="hexagon-indicator-bg"
                      points="50,3 93,28 93,87 50,112 7,87 7,28"
                    />
                    {/* Fill hexagon (animated with gradient) */}
                    <polygon
                      key={`fill-${index}-${selectedIndex}`}
                      className="hexagon-indicator-fill"
                      points="50,3 93,28 93,87 50,112 7,87 7,28"
                      fill={`url(#testimonial-hex-gradient-${index})`}
                    />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

