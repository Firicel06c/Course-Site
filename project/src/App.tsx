import StickyHeader from './components/StickyHeader';
import MobileStickyCTA from './components/MobileStickyCTA';
import HeroSection from './components/HeroSection';
import SocialProofBar from './components/SocialProofBar';
import PainSection from './components/PainSection';
import CurriculumSection from './components/CurriculumSection';
import FeaturedTestimonial from './components/FeaturedTestimonial';
import TestimonialsSection from './components/TestimonialsSection';
import DarkCTABanner from './components/DarkCTABanner';
import PricingSection from './components/PricingSection';
import Footer from './components/Footer';

function App() {
  const scrollToPricing = () => {
    const section = document.getElementById('pricing-section');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white">
      <StickyHeader onEnrollClick={scrollToPricing} />
      <MobileStickyCTA onEnrollClick={scrollToPricing} />

      <main className="pb-24 sm:pb-0">
        <HeroSection onEnrollClick={scrollToPricing} />
        <SocialProofBar />
        <PainSection />
        <CurriculumSection />
        <FeaturedTestimonial />
        <TestimonialsSection />
        <DarkCTABanner onEnrollClick={scrollToPricing} />
        <div id="pricing-section">
          <PricingSection onEnrollClick={scrollToPricing} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
