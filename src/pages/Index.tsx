import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FacilitiesSection } from "@/components/FacilitiesSection";
import { FeaturedDishes } from "@/components/FeaturedDishes";
import { RatingsSection } from "@/components/RatingsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FacilitiesSection />
      <FeaturedDishes />
      <RatingsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
};

export default Index;
