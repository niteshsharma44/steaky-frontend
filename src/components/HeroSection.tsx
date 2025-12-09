import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-steak.jpg";
import { Reveal } from "./Reveal";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Premium grilled steak"
          className="w-full h-full object-cover animate-pan-slow scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-transparent" />
        <div className="hero-spotlight" />
      </div>
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-2xl space-y-4">
          <Reveal className="inline-flex items-center rounded-full bg-background/10 px-4 py-2 text-secondary text-sm md:text-base font-medium tracking-wider backdrop-blur-sm border border-white/10">
            Premium Steakhouse Experience
          </Reveal>
          <Reveal delay={80} className="space-y-2">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-background leading-tight drop-shadow-2xl">
              Savor the Art of
              <br />
              <span className="text-primary-foreground">Perfect Grilling</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-background/90 text-lg md:text-xl leading-relaxed max-w-lg">
              Indulge in premium cuts prepared to perfection, where every bite tells a story of culinary excellence and passion.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base shadow-lg shadow-primary/30 hover:-translate-y-0.5 transition-transform">
                <Link to="/menu">View Our Menu</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="text-base border border-white/30 bg-background/30 backdrop-blur-sm hover:-translate-y-0.5 transition-transform"
              >
                <Link to="/contact">Reserve a Table</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
