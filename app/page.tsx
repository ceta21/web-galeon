import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AutomationDemo from '@/components/AutomationDemo';
import PhotoBand from '@/components/PhotoBand';
import Explore from '@/components/Explore';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AutomationDemo />
      <Explore />
      <PhotoBand />
      <ContactSection />
    </>
  );
}
