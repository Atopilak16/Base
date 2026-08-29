import React, { useState, useCallback } from "react";
import LedgerLoader from "@/components/LedgerLoader";
import MagneticNav from "@/components/MagneticNav";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {!loaded && <LedgerLoader onComplete={handleLoaderComplete} />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.6s ease-in-out",
        }}
      >
        <MagneticNav />
        <HeroSection />
        <ServicesSection />
        <ProcessSection />
        <AboutSection />
        <PricingSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}