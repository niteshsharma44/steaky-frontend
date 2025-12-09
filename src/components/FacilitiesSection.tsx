import chefImage from "@/assets/chef.jpg";
import privateImage from "@/assets/private-dining.jpg";
import outdoorImage from "@/assets/outdoor-seating.jpg";
import barImage from "@/assets/bar.jpg";
import interiorImage from "@/assets/restaurant-interior.jpg";
import heroImage from "@/assets/hero-steak.jpg";
import { Reveal } from "./Reveal";

const facilities = [
  { name: "Main Dining Hall", image: interiorImage },
  { name: "Private Dining", image: privateImage },
  { name: "Outdoor Terrace", image: outdoorImage },
  { name: "Premium Bar", image: barImage },
  { name: "Open Kitchen", image: chefImage },
  { name: "VIP Lounge", image: heroImage },
];

export const FacilitiesSection = () => {
  return (
    <section className="py-20 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-12 space-y-3">
          <p className="text-primary text-sm font-medium tracking-wider mb-2">Experience</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Our Facilities
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {facilities.map((facility, index) => (
            <Reveal
              key={index}
              delay={index * 90}
              className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer shine-overlay"
            >
              <img
                src={facility.image}
                alt={facility.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-serif text-lg md:text-xl font-semibold text-background">
                  {facility.name}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
