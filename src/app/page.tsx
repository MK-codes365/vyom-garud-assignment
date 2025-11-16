import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import CapabilitiesSection from '@/components/sections/capabilities-section';
import HighlightsSection from '@/components/sections/highlights-section';
import ContactSection from '@/components/sections/contact-section';
import ScrollToTop from '@/components/scroll-to-top';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CapabilitiesSection />
        <HighlightsSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
