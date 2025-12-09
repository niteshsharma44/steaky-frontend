import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import ribeyeImage from "@/assets/dish-ribeye.jpg";
import salmonImage from "@/assets/dish-salmon.jpg";
import tenderloinImage from "@/assets/dish-tenderloin.jpg";

const menuCategories = [
  {
    name: "Steaks",
    items: [
      {
        name: "Prime Ribeye",
        description: "16oz USDA Prime ribeye, garlic herb butter, seasonal vegetables",
        price: "$58",
        image: ribeyeImage,
      },
      {
        name: "Filet Mignon",
        description: "8oz center-cut tenderloin, red wine demi-glace, truffle mash",
        price: "$65",
        image: tenderloinImage,
      },
      {
        name: "New York Strip",
        description: "14oz dry-aged strip steak, peppercorn sauce, roasted potatoes",
        price: "$52",
        image: ribeyeImage,
      },
      {
        name: "Tomahawk Ribeye",
        description: "32oz bone-in ribeye, caramelized onions, grilled asparagus",
        price: "$95",
        image: tenderloinImage,
      },
    ],
  },
  {
    name: "Seafood",
    items: [
      {
        name: "Pan-Seared Salmon",
        description: "Fresh Atlantic salmon, lemon herb sauce, roasted vegetables",
        price: "$42",
        image: salmonImage,
      },
      {
        name: "Grilled Lobster Tail",
        description: "Twin lobster tails, drawn butter, herb rice",
        price: "$75",
        image: salmonImage,
      },
      {
        name: "Seared Scallops",
        description: "Jumbo sea scallops, cauliflower puree, crispy pancetta",
        price: "$48",
        image: salmonImage,
      },
    ],
  },
  {
    name: "Appetizers",
    items: [
      {
        name: "Wagyu Beef Tartare",
        description: "Hand-cut wagyu, quail egg, capers, crostini",
        price: "$24",
      },
      {
        name: "Shrimp Cocktail",
        description: "Jumbo chilled shrimp, house-made cocktail sauce",
        price: "$22",
      },
      {
        name: "Burrata Salad",
        description: "Fresh burrata, heirloom tomatoes, basil, balsamic glaze",
        price: "$18",
      },
      {
        name: "French Onion Soup",
        description: "Caramelized onions, beef broth, gruyère cheese",
        price: "$14",
      },
    ],
  },
  {
    name: "Sides",
    items: [
      {
        name: "Truffle Mac & Cheese",
        description: "Creamy three-cheese blend with black truffle",
        price: "$16",
      },
      {
        name: "Creamed Spinach",
        description: "Classic steakhouse style with nutmeg",
        price: "$12",
      },
      {
        name: "Loaded Baked Potato",
        description: "Sour cream, chives, bacon, cheddar",
        price: "$14",
      },
      {
        name: "Grilled Asparagus",
        description: "Lemon zest, parmesan shavings",
        price: "$12",
      },
    ],
  },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("Steaks");

  const currentCategory = menuCategories.find((cat) => cat.name === activeCategory);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Menu
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our carefully curated selection of premium steaks, fresh seafood, and classic sides.
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-2">
            {menuCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category.name
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-8 text-center">
            {activeCategory}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {currentCategory?.items.map((item, index) => (
              <div
                key={index}
                className="menu-item-main-div bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow flex"
              >
                {item.image && (
                  <div className="menu-item-img-div w-32 h-32 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4 flex flex-col justify-center flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg font-semibold text-card-foreground">
                      {item.name}
                    </h3>
                    <span className="text-primary font-bold ml-4">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Menu;
