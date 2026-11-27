import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DifferentSection from "@/components/DifferentSection";
import WhoWeHelpSection from "@/components/WhoWeHelpSection";
import ServicesSection from "@/components/ServicesSection";
import PricingSection from "@/components/PricingSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <DifferentSection />
      <WhoWeHelpSection />
      <ServicesSection />
      <HowItWorksSection />
      <PricingSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <MobileCtaBar />

    </div>
  );
};

export default Index;
