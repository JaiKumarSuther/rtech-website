import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CursorTrail from '@/components/CursorTrail';
import AnimatedBackground from '@/components/AnimatedBackground';
import FloatingParticles from '@/components/FloatingParticles';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import AboutSection from '@/components/AboutSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <CursorTrail />
      <AnimatedBackground />
      <FloatingParticles />
      
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
