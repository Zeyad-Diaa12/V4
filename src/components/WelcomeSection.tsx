import { ChevronDown } from "lucide-react";

const WelcomeSection = () => {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden section-fullscreen py-0 bg-background">
      {/* Dark base with subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-[hsl(222,47%,8%)]" />
      
      {/* Glow Orbs */}
      <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/15 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse-glow delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px]" />
      
      {/* Scattered Hexagon Decorations - Left Side */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] opacity-60">
        <svg viewBox="0 0 400 600" className="w-full h-full">
          <defs>
            <linearGradient id="hex-fill-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 60%, 25%)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="hsl(240, 50%, 20%)" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="hex-stroke-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 80%, 50%)" stopOpacity="0.6" />
              <stop offset="50%" stopColor="hsl(73, 100%, 57%)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(255, 60%, 55%)" stopOpacity="0.4" />
            </linearGradient>
            <filter id="hex-glow-scatter" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Large filled hexagons */}
          <polygon points="80,80 140,115 140,185 80,220 20,185 20,115" fill="url(#hex-fill-grad)" stroke="url(#hex-stroke-grad)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="160,180 220,215 220,285 160,320 100,285 100,215" fill="url(#hex-fill-grad)" stroke="url(#hex-stroke-grad)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="60,280 120,315 120,385 60,420 0,385 0,315" fill="url(#hex-fill-grad)" stroke="url(#hex-stroke-grad)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="180,350 240,385 240,455 180,490 120,455 120,385" fill="url(#hex-fill-grad)" stroke="url(#hex-stroke-grad)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          {/* Medium outline-only hexagons */}
          <polygon points="200,60 250,90 250,150 200,180 150,150 150,90" fill="none" stroke="url(#hex-stroke-grad)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.7" />
          <polygon points="280,150 330,180 330,240 280,270 230,240 230,180" fill="none" stroke="url(#hex-stroke-grad)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.5" />
          <polygon points="300,280 350,310 350,370 300,400 250,370 250,310" fill="none" stroke="url(#hex-stroke-grad)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.6" />
          {/* Small accent hexagons */}
          <polygon points="130,420 160,438 160,474 130,492 100,474 100,438" fill="none" stroke="url(#hex-stroke-grad)" strokeWidth="0.8" filter="url(#hex-glow-scatter)" opacity="0.4" />
          <polygon points="250,450 280,468 280,504 250,522 220,504 220,468" fill="url(#hex-fill-grad)" stroke="url(#hex-stroke-grad)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.5" />
        </svg>
      </div>
      
      {/* Scattered Hexagon Decorations - Right Side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[600px] opacity-60">
        <svg viewBox="0 0 400 600" className="w-full h-full">
          <defs>
            <linearGradient id="hex-fill-grad-r" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 60%, 25%)" stopOpacity="0.4" />
              <stop offset="100%" stopColor="hsl(240, 50%, 20%)" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="hex-stroke-grad-r" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 80%, 50%)" stopOpacity="0.6" />
              <stop offset="50%" stopColor="hsl(73, 100%, 57%)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(255, 60%, 55%)" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {/* Large filled hexagons */}
          <polygon points="320,80 380,115 380,185 320,220 260,185 260,115" fill="url(#hex-fill-grad-r)" stroke="url(#hex-stroke-grad-r)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="240,180 300,215 300,285 240,320 180,285 180,215" fill="url(#hex-fill-grad-r)" stroke="url(#hex-stroke-grad-r)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="340,280 400,315 400,385 340,420 280,385 280,315" fill="url(#hex-fill-grad-r)" stroke="url(#hex-stroke-grad-r)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          <polygon points="220,350 280,385 280,455 220,490 160,455 160,385" fill="url(#hex-fill-grad-r)" stroke="url(#hex-stroke-grad-r)" strokeWidth="1.5" filter="url(#hex-glow-scatter)" />
          {/* Medium outline-only hexagons */}
          <polygon points="200,60 250,90 250,150 200,180 150,150 150,90" fill="none" stroke="url(#hex-stroke-grad-r)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.7" />
          <polygon points="120,150 170,180 170,240 120,270 70,240 70,180" fill="none" stroke="url(#hex-stroke-grad-r)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.5" />
          <polygon points="100,280 150,310 150,370 100,400 50,370 50,310" fill="none" stroke="url(#hex-stroke-grad-r)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.6" />
          {/* Small accent hexagons */}
          <polygon points="270,420 300,438 300,474 270,492 240,474 240,438" fill="none" stroke="url(#hex-stroke-grad-r)" strokeWidth="0.8" filter="url(#hex-glow-scatter)" opacity="0.4" />
          <polygon points="150,450 180,468 180,504 150,522 120,504 120,468" fill="url(#hex-fill-grad-r)" stroke="url(#hex-stroke-grad-r)" strokeWidth="1" filter="url(#hex-glow-scatter)" opacity="0.5" />
        </svg>
      </div>
      
      {/* Flowing River Curves - Left Side */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[350px] h-[700px] opacity-60">
        <svg viewBox="0 0 350 700" className="w-full h-full">
          <defs>
            <linearGradient id="river-left" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="25%" stopColor="hsl(220, 100%, 55%)" />
              <stop offset="50%" stopColor="hsl(73, 100%, 57%)" />
              <stop offset="75%" stopColor="hsl(240, 80%, 60%)" />
              <stop offset="100%" stopColor="hsl(255, 60%, 55%)" />
            </linearGradient>
            <filter id="river-glow-left" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Base river path */}
          <path d="M0,80 Q180,130 100,280 T30,480 Q80,580 0,650" fill="none" stroke="url(#river-left)" strokeWidth="2.5" filter="url(#river-glow-left)" />
          <path d="M0,120 Q150,170 80,320 T20,520 Q60,600 0,680" fill="none" stroke="url(#river-left)" strokeWidth="2" filter="url(#river-glow-left)" opacity="0.7" />
          <path d="M0,160 Q120,200 60,360 T10,560" fill="none" stroke="url(#river-left)" strokeWidth="1.5" filter="url(#river-glow-left)" opacity="0.5" />
          {/* Animated flowing particles */}
          <path d="M0,80 Q180,130 100,280 T30,480 Q80,580 0,650" fill="none" stroke="hsl(220, 100%, 70%)" strokeWidth="3" strokeDasharray="20 80" strokeLinecap="round" filter="url(#river-glow-left)">
            <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M0,120 Q150,170 80,320 T20,520 Q60,600 0,680" fill="none" stroke="hsl(230, 90%, 65%)" strokeWidth="2" strokeDasharray="15 70" strokeLinecap="round" filter="url(#river-glow-left)">
            <animate attributeName="stroke-dashoffset" from="0" to="-85" dur="2.5s" repeatCount="indefinite" />
          </path>
          <path d="M0,160 Q120,200 60,360 T10,560" fill="none" stroke="hsl(250, 70%, 70%)" strokeWidth="2" strokeDasharray="10 60" strokeLinecap="round" filter="url(#river-glow-left)">
            <animate attributeName="stroke-dashoffset" from="0" to="-70" dur="3s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>
      
      {/* Flowing River Curves - Right Side */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[350px] h-[700px] opacity-60">
        <svg viewBox="0 0 350 700" className="w-full h-full">
          <defs>
            <linearGradient id="river-right" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="25%" stopColor="hsl(220, 100%, 55%)" />
              <stop offset="50%" stopColor="hsl(73, 100%, 57%)" />
              <stop offset="75%" stopColor="hsl(240, 80%, 60%)" />
              <stop offset="100%" stopColor="hsl(255, 60%, 55%)" />
            </linearGradient>
            <filter id="river-glow-right" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Base river path */}
          <path d="M350,80 Q170,130 250,280 T320,480 Q270,580 350,650" fill="none" stroke="url(#river-right)" strokeWidth="2.5" filter="url(#river-glow-right)" />
          <path d="M350,120 Q200,170 270,320 T330,520 Q290,600 350,680" fill="none" stroke="url(#river-right)" strokeWidth="2" filter="url(#river-glow-right)" opacity="0.7" />
          <path d="M350,160 Q230,200 290,360 T340,560" fill="none" stroke="url(#river-right)" strokeWidth="1.5" filter="url(#river-glow-right)" opacity="0.5" />
          {/* Animated flowing particles */}
          <path d="M350,80 Q170,130 250,280 T320,480 Q270,580 350,650" fill="none" stroke="hsl(220, 100%, 70%)" strokeWidth="3" strokeDasharray="20 80" strokeLinecap="round" filter="url(#river-glow-right)">
            <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="2s" repeatCount="indefinite" />
          </path>
          <path d="M350,120 Q200,170 270,320 T330,520 Q290,600 350,680" fill="none" stroke="hsl(230, 90%, 65%)" strokeWidth="2" strokeDasharray="15 70" strokeLinecap="round" filter="url(#river-glow-right)">
            <animate attributeName="stroke-dashoffset" from="0" to="-85" dur="2.5s" repeatCount="indefinite" />
          </path>
          <path d="M350,160 Q230,200 290,360 T340,560" fill="none" stroke="hsl(250, 70%, 70%)" strokeWidth="2" strokeDasharray="10 60" strokeLinecap="round" filter="url(#river-glow-right)">
            <animate attributeName="stroke-dashoffset" from="0" to="-70" dur="3s" repeatCount="indefinite" />
          </path>
        </svg>
      </div>
      
      {/* Tech Dots - Bottom Left */}
      <div className="absolute bottom-20 left-10 opacity-40">
        <svg width="200" height="100" viewBox="0 0 200 100">
          <circle cx="10" cy="50" r="3" fill="hsl(220, 100%, 50%)" />
          <circle cx="40" cy="30" r="2" fill="hsl(220, 100%, 50%)" />
          <circle cx="70" cy="60" r="3" fill="hsl(220, 100%, 50%)" />
          <circle cx="100" cy="40" r="2" fill="hsl(255, 60%, 59%)" />
          <circle cx="130" cy="70" r="3" fill="hsl(220, 100%, 50%)" />
          <line x1="10" y1="50" x2="40" y2="30" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="40" y1="30" x2="70" y2="60" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="70" y1="60" x2="100" y2="40" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="100" y1="40" x2="130" y2="70" stroke="hsl(255, 60%, 59%)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>
      
      {/* Tech Dots - Bottom Right */}
      <div className="absolute bottom-20 right-10 opacity-40">
        <svg width="200" height="100" viewBox="0 0 200 100">
          <circle cx="190" cy="50" r="3" fill="hsl(220, 100%, 50%)" />
          <circle cx="160" cy="30" r="2" fill="hsl(220, 100%, 50%)" />
          <circle cx="130" cy="60" r="3" fill="hsl(220, 100%, 50%)" />
          <circle cx="100" cy="40" r="2" fill="hsl(255, 60%, 59%)" />
          <circle cx="70" cy="70" r="3" fill="hsl(220, 100%, 50%)" />
          <line x1="190" y1="50" x2="160" y2="30" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="160" y1="30" x2="130" y2="60" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="130" y1="60" x2="100" y2="40" stroke="hsl(220, 100%, 50%)" strokeWidth="1" opacity="0.5" />
          <line x1="100" y1="40" x2="70" y2="70" stroke="hsl(255, 60%, 59%)" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="space-y-6 animate-fade-in-up">
          {/* Welcome Message - Simplified */}
          <div className="flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-xs font-medium tracking-widest text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              WELCOME TO HEXAZ
            </div>
            
            <h1 className="text-2xl md:text-4xl font-bold">
              <span className="text-foreground">Welcome to the </span>
              <span className="text-gradient-moving">Hive</span>
            </h1>
            
            <p className="text-base md:text-lg text-muted-foreground max-w-md mx-auto">
              Where innovation meets excellence
            </p>
            
            <div className="flex flex-col items-center gap-3 mt-8">
              <p className="text-muted-foreground text-xs tracking-wider uppercase">
                Scroll to Explore
              </p>
              <div className="scroll-indicator">
                <ChevronDown className="w-6 h-6 text-primary/60" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
