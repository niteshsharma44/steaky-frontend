import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Award, Clock, Users, Utensils } from "lucide-react";
import interiorImage from "@/assets/restaurant-interior.jpg";
import chefImage from "@/assets/chef.jpg";

const stats = [
  { icon: Clock, label: "Years of Excellence", value: "25+" },
  { icon: Users, label: "Happy Guests", value: "500K+" },
  { icon: Utensils, label: "Dishes Served", value: "2M+" },
  { icon: Award, label: "Awards Won", value: "15" },
];

const team = [
  {
    name: "Marco Rossi",
    role: "Executive Chef",
    bio: "With 20 years of culinary experience across Europe's finest restaurants, Chef Marco brings artistry and precision to every dish.",
    image: chefImage,
  },
  {
    name: "Sofia Chen",
    role: "Head Sommelier",
    bio: "Our wine expert curates an exceptional collection of over 500 labels from renowned vineyards worldwide.",
    image: chefImage,
  },
  {
    name: "David Thompson",
    role: "Restaurant Manager",
    bio: "David ensures every guest receives impeccable service and a memorable dining experience.",
    image: chefImage,
  },
];

const About = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            About Us
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover the story behind Steaky and our passion for exceptional dining experiences.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary text-sm font-medium tracking-wider mb-2">Our Story</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                A Legacy Built on Passion
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 1998, Steaky began as a small family-owned grill house with a simple 
                  mission: to serve the finest steaks in an atmosphere that feels like home.
                </p>
                <p>
                  Over the years, we've grown into one of the city's most beloved steakhouses, 
                  but our commitment to quality and hospitality remains unchanged. Every cut of 
                  meat is hand-selected, dry-aged in our in-house facility, and prepared by our 
                  expert chefs who bring decades of experience to the kitchen.
                </p>
                <p>
                  Today, Steaky continues to honor the traditions that made us who we are, while 
                  embracing innovation in our culinary techniques and guest experience. We're 
                  proud to welcome both long-time regulars and new guests to our table.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src={interiorImage}
                alt="Steaky restaurant interior"
                className="rounded-lg shadow-xl w-full aspect-[4/3] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary rounded-lg -z-10 hidden md:block" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-10 h-10 mx-auto mb-4 opacity-80" />
                <p className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-sm opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-wider mb-2">The People</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="team-item bg-card rounded-lg overflow-hidden shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-card-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-medium tracking-wider mb-2">What Drives Us</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Quality First</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We never compromise on the quality of our ingredients, sourcing only the finest cuts from trusted suppliers.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Guest Experience</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Every guest is treated like family, ensuring memorable experiences that keep people coming back.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Utensils className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground mb-3">Culinary Innovation</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                While respecting tradition, we continuously evolve our techniques to deliver exceptional flavors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
