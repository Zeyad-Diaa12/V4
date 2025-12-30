import { ShoppingCart } from "lucide-react";
import ServicePageLayout from "@/components/ServicePageLayout";

const EcommerceService = () => {
  const offerings = [
    {
      title: "Online Stores",
      description: "Custom e-commerce websites with beautiful product displays, easy navigation, and seamless checkout experiences.",
      icon: "🛒",
    },
    {
      title: "Payment Integration",
      description: "Secure payment gateways supporting multiple currencies, cards, and digital wallets for global transactions.",
      icon: "💳",
    },
    {
      title: "Social Commerce",
      description: "Sell directly on Facebook, Instagram, and TikTok with integrated shopping experiences that convert followers to customers.",
      icon: "📣",
    },
    {
      title: "Multi-Channel Selling",
      description: "Unified inventory and order management across your website, marketplaces, and physical stores.",
      icon: "🔄",
    },
  ];

  const edges = [
    {
      title: "Conversion Optimization",
      description: "Every store we build is optimized for conversions with proven UX patterns and A/B tested designs.",
    },
    {
      title: "Secure Payments",
      description: "PCI-compliant payment processing with fraud detection to protect you and your customers.",
    },
    {
      title: "Omnichannel Approach",
      description: "Seamless shopping experience across all channels with unified customer data and inventory.",
    },
  ];

  const portfolio = [
    {
      title: "Fashion Boutique",
      description: "Launched an online fashion store with virtual try-on features and personalized recommendations.",
      tags: ["Shopify", "Fashion", "AR"],
    },
    {
      title: "Grocery Delivery Platform",
      description: "Built a complete grocery e-commerce solution with real-time inventory and same-day delivery.",
      tags: ["Custom", "Grocery", "Logistics"],
    },
    {
      title: "B2B Wholesale Portal",
      description: "Created a B2B e-commerce platform with bulk ordering, tiered pricing, and ERP integration.",
      tags: ["B2B", "Wholesale", "Integration"],
    },
  ];

  return (
    <ServicePageLayout
      serviceName="E-Commerce Solutions"
      serviceTagline="Turn browsers into buyers with powerful online stores"
      serviceDescription="Transform your retail business with comprehensive e-commerce solutions that make selling online effortless and profitable."
      ServiceIcon={ShoppingCart}
      gradient="from-primary to-secondary"
      offerings={offerings}
      edges={edges}
      portfolio={portfolio}
    />
  );
};

export default EcommerceService;
