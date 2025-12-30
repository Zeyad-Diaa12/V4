import { Code } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";

const DevelopmentService = () => {
  const offerings = [
    {
      title: "Custom Websites",
      description: "Beautiful, responsive websites built with modern technologies that captivate visitors and drive conversions.",
      icon: "🌐",
    },
    {
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps for iOS and Android that deliver exceptional user experiences.",
      icon: "📱",
    },
    {
      title: "Progressive Web Apps",
      description: "Fast, reliable, and engaging web applications that work offline and feel like native apps.",
      icon: "⚡",
    },
    {
      title: "API Development",
      description: "Robust, scalable APIs that power your applications and enable seamless third-party integrations.",
      icon: "🔗",
    },
  ];

  const edges = [
    {
      title: "Modern Tech Stack",
      description: "We use cutting-edge technologies like React, Next.js, and Node.js for future-proof solutions.",
    },
    {
      title: "Scalable Architecture",
      description: "Built to grow with your business, our solutions handle increased traffic and complexity with ease.",
    },
    {
      title: "Rapid Delivery",
      description: "Agile development methodology ensures quick iterations and faster time-to-market.",
    },
  ];

  const portfolio = [
    {
      title: "FinTech Dashboard",
      description: "Built a comprehensive financial management platform with real-time analytics and reporting.",
      tags: ["React", "Dashboard", "Finance"],
    },
    {
      title: "Healthcare Mobile App",
      description: "Developed a patient management app with telemedicine features and appointment scheduling.",
      tags: ["React Native", "Healthcare", "Mobile"],
    },
    {
      title: "SaaS Platform",
      description: "Created a multi-tenant SaaS platform serving thousands of business users worldwide.",
      tags: ["Next.js", "SaaS", "Enterprise"],
    },
  ];

  return (
    <ServicePageLayout
      serviceName="Web & App Development"
      serviceTagline="Digital platforms built for performance and scale"
      serviceDescription="From stunning websites to powerful mobile applications, we build digital products that users love and businesses rely on."
      ServiceIcon={Code}
      gradient="from-secondary to-secondary/60"
      offerings={offerings}
      edges={edges}
      portfolio={portfolio}
    />
  );
};

export default DevelopmentService;
