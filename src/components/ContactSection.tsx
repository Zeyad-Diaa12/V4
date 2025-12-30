import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "info@hexaz.net" },
    { icon: Phone, label: "Phone", value: "+201111676128" },
    { icon: MapPin, label: "Location", value: "Global - Remote First" },
  ];

  return (
    <section id="contact" className="relative min-h-screen py-8 md:py-16 overflow-hidden flex items-center">
      {/* Background - Smaller */}
      <div className="absolute bottom-0 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute top-0 right-1/4 w-40 h-40 md:w-56 md:h-56 bg-secondary/10 rounded-full blur-3xl animate-float-reverse-slow" />
      
      {/* Blurred Moving Hexagons - Smaller */}
      <div className="absolute top-5 left-5 w-12 h-12 opacity-10 blur-sm animate-float-fast">
        <svg viewBox="0 0 100 100" className="w-full h-full text-primary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 w-10 h-10 opacity-20 blur-md animate-float-reverse-medium">
        <svg viewBox="0 0 100 100" className="w-full h-full text-secondary">
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" fill="currentColor" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <div className="scroll-animate inline-flex items-center gap-2 glass-card px-3 py-1.5 text-xs font-medium tracking-widest text-primary mb-3">
            GET IN TOUCH
          </div>
          <h2 className="scroll-animate text-2xl md:text-3xl font-bold mb-2">
            <span className="text-foreground">Let's Build </span>
            <span className="text-gradient-moving">Together</span>
          </h2>
          <p className="scroll-animate text-muted-foreground text-sm">
            Ready to transform your business? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            <div className="scroll-animate glass-card p-4 md:p-6 space-y-3">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-center gap-3 group">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">{info.label}</div>
                    <div className="font-semibold text-foreground text-sm">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Card */}
            <div className="scroll-animate glass-card p-4 md:p-6 bg-gradient-to-br from-primary/10 to-secondary/10">
              <h3 className="text-base md:text-lg font-bold text-foreground mb-2">Join the Hive</h3>
              <p className="text-muted-foreground text-xs mb-4">
                Get the digital nectar your business needs. We deliver affordable, 
                fast, and transformative solutions.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Automation", "Web Dev", "E-Commerce", "Marketing"].map((tag) => (
                  <span key={tag} className="px-2 py-1 rounded-full bg-muted/50 text-xs font-medium text-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="scroll-animate glass-card p-4 md:p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-foreground mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground text-sm"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground text-sm"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-foreground mb-1">
                  Your Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-3 py-2 rounded-lg bg-muted/50 border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 text-foreground placeholder:text-muted-foreground resize-none text-sm"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full glass-button bg-primary text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-2 py-2.5 text-sm"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
