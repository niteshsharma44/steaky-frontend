import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const ratings = [
  { platform: "Google", rating: 4.8, reviews: 2340 },
  { platform: "Yelp", rating: 4.7, reviews: 1856 },
  { platform: "TripAdvisor", rating: 4.9, reviews: 3120 },
  { platform: "OpenTable", rating: 4.8, reviews: 985 },
];

export const RatingsSection = () => {
  return (
    <section className="py-16 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-12 space-y-3">
          <p className="text-primary text-sm font-medium tracking-wider mb-2">Recognition</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Our Rating
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {ratings.map((item, index) => (
            <Reveal
              key={index}
              delay={index * 90}
              className="bg-card rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <h3 className="font-semibold text-card-foreground mb-2">{item.platform}</h3>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(item.rating)
                        ? "fill-primary text-primary"
                        : "text-border"
                    }`}
                  />
                ))}
              </div>
              <p className="text-2xl font-bold text-primary mb-1">{item.rating}</p>
              <p className="text-sm text-muted-foreground">{item.reviews.toLocaleString()} reviews</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
