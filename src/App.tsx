import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import AutomationService from "./pages/services/AutomationService";
import DevelopmentService from "./pages/services/DevelopmentService";
import EcommerceService from "./pages/services/EcommerceService";
import MarketingService from "./pages/services/MarketingService";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<Index section="home" />} />
          <Route path="/services" element={<Index section="services" />} />
          <Route path="/process" element={<Index section="process" />} />
          <Route path="/testimonials" element={<Index section="testimonials" />} />
          <Route path="/contact" element={<Index section="contact" />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/automation" element={<AutomationService />} />
          <Route path="/services/development" element={<DevelopmentService />} />
          <Route path="/services/ecommerce" element={<EcommerceService />} />
          <Route path="/services/marketing" element={<MarketingService />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
