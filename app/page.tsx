import Hero from '@/components/sections/Hero';
import CashbackBanner from '@/components/sections/CashbackBanner';
import Features from '@/components/sections/Features';
import PopularServices from '@/components/sections/PopularServices';
import Testimonials from '@/components/sections/Testimonials';
import MapSection from '@/components/sections/MapSection';
import CTASection from '@/components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CashbackBanner />
      <Features />
      <PopularServices />
      <Testimonials />
      <MapSection />
      <CTASection />
    </>
  );
}