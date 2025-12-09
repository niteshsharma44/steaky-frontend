import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import restaurantInterior from "@/assets/restaurant-interior.jpg";
import { Reveal } from "./Reveal";

export const AboutSection = () => {
  return (
    <section className="py-20 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-16 space-y-3">
          <p className="text-primary text-sm font-medium tracking-wider mb-2">Our Story</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            A Legacy of Excellence
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            For over two decades, Steaky has been the premier destination for steak lovers seeking an
            unforgettable dining experience. Our commitment to quality, from sourcing the finest cuts
            to mastering the art of grilling, sets us apart.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal className="relative" delay={80}>
            <img
              src={restaurantInterior}
              alt="Steaky restaurant elegant interior"
              className="rounded-lg shadow-xl w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-lg -z-10 hidden md:block animate-float" />
          </Reveal>
          
          <Reveal className="space-y-6" delay={160}>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                Crafted with Passion
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Every dish at Steaky is a testament to our dedication to culinary excellence. 
                Our chefs bring years of expertise and a genuine love for their craft to every plate.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-3">
                Premium Quality
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                We source only the finest USDA Prime and Wagyu beef, dry-aged to perfection 
                in our in-house aging room to ensure exceptional flavor and tenderness.
              </p>
            </div>
            <Button asChild className="shine-border">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
