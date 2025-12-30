import { Bot } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";

const AutomationService = () => {
  const offerings = [
    {
      title: "AI Sales Agents",
      description: "Intelligent virtual agents that qualify leads, answer questions, and guide prospects through your sales funnel 24/7.",
      icon: "🤖",
    },
    {
      title: "Support Chatbots",
      description: "Custom-trained chatbots that handle customer inquiries, reduce support tickets, and improve satisfaction scores.",
      icon: "💬",
    },
    {
      title: "Workflow Automation",
      description: "Streamline repetitive tasks across your organization with intelligent automation that saves time and reduces errors.",
      icon: "⚙️",
    },
    {
      title: "Data Analytics",
      description: "Transform raw data into actionable insights with automated reporting and predictive analytics dashboards.",
      icon: "📊",
    },
  ];

  const edges = [
    {
      title: "Custom AI Models",
      description: "We build tailored AI solutions trained specifically on your business data and industry requirements.",
    },
    {
      title: "24/7 Operation",
      description: "Our automation solutions work around the clock, ensuring your business never sleeps.",
    },
    {
      title: "Seamless Integration",
      description: "We integrate with your existing tools and systems for a smooth, disruption-free implementation.",
    },
  ];

  const portfolio = [
    {
      title: "E-Commerce AI Assistant",
      description: "Built an AI-powered shopping assistant for a retail client that increased conversions by 35%.",
      tags: ["AI Agent", "E-Commerce", "NLP"],
    },
    {
      title: "HR Automation Suite",
      description: "Automated employee onboarding and HR workflows, reducing processing time by 60%.",
      tags: ["Workflow", "HR Tech", "Integration"],
    },
    {
      title: "Customer Support Bot",
      description: "Deployed a multi-language support bot handling 80% of inquiries without human intervention.",
      tags: ["Chatbot", "Multi-language", "Support"],
    },
  ];

  return (
    <ServicePageLayout
      serviceName="Automation Solutions"
      serviceTagline="Intelligent automation that works while you sleep"
      serviceDescription="Transform your business operations with cutting-edge AI and automation solutions that reduce costs, eliminate errors, and free your team to focus on what matters most."
      ServiceIcon={Bot}
      gradient="from-primary to-primary/60"
      offerings={offerings}
      edges={edges}
      portfolio={portfolio}
    />
  );
};

export default AutomationService;
