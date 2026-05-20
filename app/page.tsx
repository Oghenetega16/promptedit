import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ToolMarquee from '@/components/ToolMarquee';
import SocialProof from '@/components/SocialProof';
import AssetCarousel from '@/components/AssetCarousel';
import AIToolsShowcase from '@/components/AIToolsShowcase';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import FooterCTA from '@/components/FooterCTA';
import Footer from '@/components/Footer'; // <-- 1. Import the new Footer

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center selection:bg-[#D4FF39]/30 bg-white">
      
      <Navbar />
      <HeroSection />
      <ToolMarquee />
      <SocialProof />
      <AssetCarousel />
      <AIToolsShowcase />
      <Pricing />
      <Testimonials />
      <FAQ />
      
      {/* 8. The Immersive CTA */}
      <FooterCTA />

      {/* 9. The Professional SaaS Footer */}
      <Footer />
      
    </main>
  );
}