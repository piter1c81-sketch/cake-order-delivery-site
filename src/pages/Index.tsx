import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import CatalogSection from '@/components/sections/CatalogSection';
import ConstructorSection from '@/components/sections/ConstructorSection';
import ProcessSection from '@/components/sections/ProcessSection';
import AboutSection from '@/components/sections/AboutSection';
import GallerySection from '@/components/sections/GallerySection';
import ReviewsSection from '@/components/sections/ReviewsSection';
import BlogSection from '@/components/sections/BlogSection';
import DeliverySection from '@/components/sections/DeliverySection';
import FAQSection from '@/components/sections/FAQSection';
import ContactsSection from '@/components/sections/ContactsSection';
import PromotionsSection from '@/components/sections/PromotionsSection';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CatalogSection />
        <PromotionsSection />
        <ConstructorSection />
        <ProcessSection />
        <AboutSection />
        <GallerySection />
        <ReviewsSection />
        <BlogSection />
        <DeliverySection />
        <FAQSection />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
