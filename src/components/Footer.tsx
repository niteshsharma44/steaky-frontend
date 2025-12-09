import { Link } from "react-router-dom";
import { UtensilsCrossed, MapPin, Phone, Mail, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-foreground">
                <UtensilsCrossed className="w-5 h-5 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold">STEAKY</span>
                <span className="text-xs opacity-80 tracking-wider">High Quality Grill</span>
              </div>
            </Link>
            <p className="text-sm opacity-80 leading-relaxed">
              Experience the finest cuts of premium steaks, prepared with passion and served in an elegant atmosphere.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "Gallery", "Menu", "About Us", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : item === "About Us" ? "/about" : `/${item.toLowerCase()}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 opacity-80" />
                <span className="opacity-80">123 Gourmet Street, Culinary District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 opacity-80" />
                <span className="opacity-80">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 opacity-80" />
                <span className="opacity-80">info@steakyrestaurant.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-3 text-sm">
                <Clock className="w-4 h-4 flex-shrink-0 opacity-80" />
                <div className="opacity-80">
                  <p>Mon - Fri: 12:00 PM - 11:00 PM</p>
                  <p>Sat - Sun: 11:00 AM - 12:00 AM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-sm opacity-80">
            Created by <span className="font-semibold"><a target="_blank" href="https://nitesh44.netlify.app">Nitesh</a></span> • © {new Date().getFullYear()} Steaky Restaurant. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
