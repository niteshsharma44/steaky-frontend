import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import heroImage from "@/assets/hero-steak.jpg";
import interiorImage from "@/assets/restaurant-interior.jpg";
import ribeyeImage from "@/assets/dish-ribeye.jpg";
import salmonImage from "@/assets/dish-salmon.jpg";
import tenderloinImage from "@/assets/dish-tenderloin.jpg";
import chefImage from "@/assets/chef.jpg";
import privateImage from "@/assets/private-dining.jpg";
import outdoorImage from "@/assets/outdoor-seating.jpg";
import barImage from "@/assets/bar.jpg";

const galleryImages = [
  { src: heroImage, alt: "Signature steak dish", category: "Food" },
  { src: interiorImage, alt: "Restaurant interior", category: "Ambiance" },
  { src: ribeyeImage, alt: "Ribeye steak", category: "Food" },
  { src: privateImage, alt: "Private dining room", category: "Ambiance" },
  { src: salmonImage, alt: "Pan-seared salmon", category: "Food" },
  { src: outdoorImage, alt: "Outdoor terrace", category: "Ambiance" },
  { src: tenderloinImage, alt: "Beef tenderloin", category: "Food" },
  { src: barImage, alt: "Premium bar", category: "Ambiance" },
  { src: chefImage, alt: "Chef at work", category: "Behind the Scenes" },
];

const categories = ["All", "Food", "Ambiance", "Behind the Scenes"];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Gallery
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            A visual journey through Steaky's culinary artistry, elegant spaces, and memorable moments.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg cursor-pointer aspect-[4/3]"
                onClick={() => setSelectedImage(image.src)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-center justify-center">
                  <span className="text-background opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                    View
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-none">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="w-full h-auto rounded-lg"
            />
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </main>
  );
};

export default Gallery;
