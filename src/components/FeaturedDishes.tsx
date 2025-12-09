import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import ribeyeImage from "@/assets/dish-ribeye.jpg";
import salmonImage from "@/assets/dish-salmon.jpg";
import tenderloinImage from "@/assets/dish-tenderloin.jpg";
import { Reveal } from "./Reveal";

const dishes = [
  {
    name: "Ribeye Steak",
    description: "Prime ribeye with garlic butter, served with seasonal vegetables",
    price: "$58",
    image: ribeyeImage,
  },
  {
    name: "Pan-Seared Salmon",
    description: "Fresh Atlantic salmon with lemon herb sauce and roasted potatoes",
    price: "$42",
    image: salmonImage,
  },
  {
    name: "Beef Tenderloin",
    description: "Tender filet mignon with red wine reduction and truffle mash",
    price: "$65",
    image: tenderloinImage,
  },
  {
    name: "Truffle Risotto",
    description: "Creamy arborio rice finished with parmesan and black truffle",
    price: "$38",
    image: salmonImage,
  },
  {
    name: "Charred Lamb Chops",
    description: "Herb-marinated lamb with mint chimichurri and roasted carrots",
    price: "$52",
    image: ribeyeImage,
  },
  {
    name: "Seared Scallops",
    description: "Brown butter scallops over pea purée with crispy pancetta",
    price: "$47",
    image: tenderloinImage,
  },
];

export const FeaturedDishes = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-12 space-y-3">
          <p className="text-primary text-sm font-medium tracking-wider mb-2">Signature Selection</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Our Favourite Dishes
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </Reveal>

        <div className="relative">
          <button
            onClick={scrollPrev}
            aria-label="Previous dish"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={scrollNext}
            aria-label="Next dish"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-6 md:gap-8 px-3 md:px-4">
              {dishes.map((dish, index) => (
                <Reveal
                  key={dish.name}
                  delay={index * 80}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] min-w-0 group glass-card rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 tilt-on-hover"
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-xl font-semibold text-card-foreground">
                        {dish.name}
                      </h3>
                      <span className="text-primary font-bold">{dish.price}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="text-center mt-10">
          <Button asChild variant="outline" className="relative overflow-hidden shine-border">
            <Link to="/menu">View All</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
};
