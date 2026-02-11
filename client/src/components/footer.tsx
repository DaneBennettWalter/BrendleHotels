import { Building, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-primary font-bold font-cinzel">BHG</span>
              </div>
              <div>
                <div className="font-playfair text-lg font-bold text-secondary">Brendle Hotel Group</div>
                <div className="text-sm text-secondary font-light">Since 1914</div>
              </div>
            </div>
            <p className="text-sm opacity-80 mb-4">
              Over a century of Texas hospitality, preserving heritage while embracing modern comfort.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-secondary hover:text-secondary/80">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-secondary hover:text-secondary/80">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-secondary hover:text-secondary/80">
                <Twitter className="h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => scrollToSection("home")} className="hover:text-secondary transition-colors">Home</button></li>
              <li><button onClick={() => scrollToSection("heritage")} className="hover:text-secondary transition-colors">Our Heritage</button></li>
              <li><button onClick={() => scrollToSection("locations")} className="hover:text-secondary transition-colors">Locations</button></li>
              <li><button onClick={() => scrollToSection("rooms")} className="hover:text-secondary transition-colors">Rooms</button></li>
              <li><button onClick={() => scrollToSection("gallery")} className="hover:text-secondary transition-colors">Gallery</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="hover:text-secondary transition-colors">Contact</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4 text-secondary">Accommodations</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-secondary transition-colors cursor-pointer">Hotel Brendle - Robstown</li>
              <li className="hover:text-secondary transition-colors cursor-pointer">Single Room - $160/week</li>
              <li className="hover:text-secondary transition-colors cursor-pointer">Double Room - $175/week</li>
              <li className="hover:text-secondary transition-colors cursor-pointer">Weekly Rates Available</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-playfair text-lg font-semibold mb-4 text-secondary">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <Phone className="text-secondary mr-2 h-4 w-4" />
                <span>(361) 236-7726</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-secondary mr-2 h-4 w-4" />
                <span>brendleflats@gmail.com</span>
              </li>
              <li className="flex items-center">
                <MapPin className="text-secondary mr-2 h-4 w-4" />
                <span>Robstown, Texas</span>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-sm mb-2">Newsletter</p>
              <div className="flex">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="flex-1 text-foreground bg-background border-secondary"
                />
                <Button className="ml-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-secondary pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <div className="mb-4 md:mb-0">
              © 2024 Brendle Hotel Group. All rights reserved. | Texas Historic Landmark Est. 1914
            </div>
            <div className="flex space-x-6">
              <button className="hover:text-secondary transition-colors">Privacy Policy</button>
              <button className="hover:text-secondary transition-colors">Terms of Service</button>
              <button className="hover:text-secondary transition-colors">Accessibility</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
