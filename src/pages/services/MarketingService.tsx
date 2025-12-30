import { Megaphone } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";

const MarketingService = () => {
  const offerings = [
    {
      title: "Meta Advertising",
      description: "Strategic Facebook and Instagram campaigns that reach your ideal customers and drive measurable results.",
      icon: "📱",
    },
    {
      title: "Performance Marketing",
      description: "Data-driven campaigns across Google, LinkedIn, and TikTok focused on ROI and customer acquisition.",
      icon: "📈",
    },
    {
      title: "Lead Nurturing",
      description: "Automated email sequences and retargeting campaigns that convert prospects into loyal customers.",
      icon: "🎯",
    },
    {
      title: "Ad Automation",
      description: "AI-powered ad optimization that continuously improves performance while reducing manual work.",
      icon: "🤖",
    },
  ];

  const edges = [
    {
      title: "Data-Driven Strategy",
      description: "Every campaign is backed by analytics and insights, ensuring your budget delivers maximum impact.",
    },
    {
      title: "AI Optimization",
      description: "Machine learning algorithms continuously optimize your campaigns for better results over time.",
    },
    {
      title: "Measurable ROI",
      description: "Transparent reporting with clear attribution so you know exactly what's working and why.",
    },
  ];

  const portfolio = [
    {
      title: "SaaS Lead Generation",
      description: "Generated 500+ qualified leads per month for a B2B SaaS company with 40% lower CAC.",
      tags: ["LinkedIn", "B2B", "Lead Gen"],
    },
    {
      title: "E-Commerce Scale-Up",
      description: "Scaled a DTC brand from $50K to $500K monthly revenue through Meta and Google Ads.",
      tags: ["Meta Ads", "Google Ads", "DTC"],
    },
    {
      title: "Local Business Growth",
      description: "Helped a chain of restaurants increase foot traffic by 150% through geo-targeted campaigns.",
      tags: ["Local SEO", "Geo-targeting", "Restaurant"],
    },
  ];

  return (
    <ServicePageLayout
      serviceName="Digital Marketing"
      serviceTagline="Strategic campaigns that deliver real results"
      serviceDescription="Reach your target audience with precision marketing campaigns that combine human creativity with AI-powered optimization for maximum ROI."
      ServiceIcon={Megaphone}
      gradient="from-secondary to-primary"
      offerings={offerings}
      edges={edges}
      portfolio={portfolio}
    />
  );
};

export default MarketingService;
