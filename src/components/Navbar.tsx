import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import hexazLogo from "@/assets/hexaz-logo-white.png";

interface NavbarProps {
  isVisible?: boolean;
  hideOnWelcome?: boolean;
}

const Navbar = ({ isVisible: externalVisible = true, hideOnWelcome = false }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  
  // Initialize visibility based on real-time scroll position to handle refreshes correctly
  const [visible, setVisible] = useState(() => {
    if (hideOnWelcome) {
       return window.scrollY > window.innerHeight - 10;
    }
    return externalVisible;
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 50);

      if (hideOnWelcome) {
        const threshold = window.innerHeight - 10; 
        setVisible(currentScroll > threshold);
      } else {
        setVisible(externalVisible);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideOnWelcome, externalVisible]);

  const navLinks = [
    { href: "/home", label: "Home", isRoute: true },
    { href: "/about", label: "About", isRoute: true },
    { href: "/services", label: "Services", isRoute: true },
    { href: "/process", label: "Process", isRoute: true },
    { href: "/testimonials", label: "Testimonials", isRoute: true },
    { href: "/contact", label: "Contact", isRoute: true },
  ];

  const contactHref = "/contact";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled ? "glass py-1" : "py-2"
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`}
    >
      <div className="container mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src={hexazLogo} 
            alt="HEXAZ" 
            className="h-16 md:h-18 transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.5)]" 
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            )
          ))}
        </div>

        {/* CTA Button */}
        <Link
          to={contactHref}
          className="hidden md:block glass-button bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1.5 text-xs"
        >
          Join The Hive
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 overflow-hidden transition-all duration-300 bg-background/95 backdrop-blur-xl border-b border-border/50 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container mx-auto px-6 md:px-8 py-3 flex flex-col gap-3">
          {navLinks.map((link) => (
            link.isRoute ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            )
          ))}
          <Link
            to={contactHref}
            className="glass-button bg-primary text-primary-foreground hover:bg-primary/90 text-center py-2 text-xs"
            onClick={() => setIsOpen(false)}
          >
            Join The Hive
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
