import { useState } from "react";
import { Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Food Critic",
    text: "Absolutely phenomenal! The ribeye was cooked to perfection, and the ambiance made for an unforgettable evening. Steaky has set the bar incredibly high.",
  },
  {
    name: "James Anderson",
    role: "Regular Guest",
    text: "I've been coming here for years, and the quality never disappoints. The staff treats you like family, and every meal feels like a special occasion.",
  },
  {
    name: "Emily Rodriguez",
    role: "Wine Enthusiast",
    text: "Not only is the steak exceptional, but their wine selection is impressive. The sommelier paired my meal perfectly. A true gem of a restaurant.",
  },
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="py-20 bg-secondary overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal className="text-center mb-12 space-y-3">
          <p className="text-primary text-sm font-medium tracking-wider mb-2">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            What Our Regulars Say
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={index}
              delay={index * 120}
              className="bg-primary text-primary-foreground rounded-lg p-8 relative shadow-lg hover:-translate-y-1 transition-transform"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 opacity-30" />
              <p className="text-sm leading-relaxed mb-6 opacity-90">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm opacity-70">{testimonial.role}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Pagination Dots */}
        <Reveal className="flex justify-center gap-2 mt-8">
          {[0, 1].map((dot) => (
            <button
              key={dot}
              onClick={() => setCurrentIndex(dot)}
              className={`w-3 h-3 rounded-full transition-colors ${
                currentIndex === dot ? "bg-primary" : "bg-primary/30"
              }`}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
};
