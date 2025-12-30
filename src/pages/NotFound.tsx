import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import FloatingHexagons from "@/components/FloatingHexagons";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <FloatingHexagons />
      
      <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Background Glow Elements */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[hsl(73,100%,57%)]/5 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 text-center px-4">
          {/* 404 Badge */}
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 text-xs font-medium tracking-widest text-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            ERROR 404
          </div>

          {/* Large 404 */}
          <h1 className="text-8xl md:text-9xl font-bold text-gradient-moving text-glow mb-6">
            404
          </h1>

          {/* Catchy Message */}
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            Lost the <span className="text-gradient-moving">Hive</span>?
          </h2>
          
          <p className="text-muted-foreground text-sm md:text-base max-w-md mx-auto mb-8">
            It seems you've wandered off the honeycomb path. 
            The page you're looking for doesn't exist or has been moved.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/"
              className="glass-button bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Back to Hive
            </Link>
            <Link
              to="/contact"
              className="glass-button border-gradient bg-transparent text-foreground px-6 py-3 text-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contact Us
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
