import { Button } from "@/components/ui/button";
import { ArrowRight, Bed, Car, Bath, UtensilsCrossed } from "lucide-react";
import type { RoomType } from "@/lib/types";

const roomTypes: RoomType[] = [
  {
    id: "single-room",
    name: "Single Room",
    description: "Comfortable private room with furniture and private bathroom. Perfect for individual guests seeking affordable weekly accommodations.",
    price: "$160/week",
    features: ["Single occupancy", "Private bathroom", "Furnished", "Shared kitchen"],
    imageUrl: "",
    location: "robstown"
  },
  {
    id: "double-room",
    name: "Double Room",
    description: "Spacious room with furniture and private bathroom. Ideal for couples or guests who prefer extra space.",
    price: "$175/week",
    features: ["Double occupancy", "Private bathroom", "Furnished", "Shared kitchen"],
    imageUrl: "",
    location: "robstown"
  }
];

export default function Rooms() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="rooms" className="py-20 bg-muted">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-historic text-3xl md:text-4xl text-foreground mb-4">
            ROOMS & RATES
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed italic">
            Simple, comfortable accommodations in our historic building. Each room includes furniture and a private bathroom. Kitchen facilities are shared with other guests.
          </p>
          <p className="text-primary font-semibold mt-4">
            $150 deposit required
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {roomTypes.map((room) => (
            <div key={room.id} className="bg-card rounded-lg overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow duration-300">
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {room.name}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed text-sm">
                  {room.description}
                </p>
                
                <div className="grid grid-cols-2 gap-2 mb-4">
                  {room.features.slice(0, 4).map((feature, index) => (
                    <div key={index} className="flex items-center text-xs text-muted-foreground">
                      <div className="w-1 h-1 bg-accent rounded-full mr-2" />
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-primary font-semibold text-lg font-serif">{room.price}</span>
                  <Button 
                    onClick={scrollToContact}
                    size="sm"
                    className="btn-heritage"
                  >
                    Reserve
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Room Features */}
        <div className="mt-20">
          <h3 className="font-playfair text-3xl font-bold text-primary text-center mb-12">
            What's Included
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-background rounded-lg heritage-shadow">
              <Bed className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h4 className="font-playfair text-xl font-semibold text-primary mb-2">Furnished Rooms</h4>
              <p className="text-foreground">Comfortable furniture in every room</p>
            </div>
            
            <div className="text-center p-6 bg-background rounded-lg heritage-shadow">
              <Bath className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h4 className="font-playfair text-xl font-semibold text-primary mb-2">Private Bathroom</h4>
              <p className="text-foreground">Each room has its own bathroom</p>
            </div>
            
            <div className="text-center p-6 bg-background rounded-lg heritage-shadow">
              <UtensilsCrossed className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h4 className="font-playfair text-xl font-semibold text-primary mb-2">Shared Kitchen</h4>
              <p className="text-foreground">Kitchen facilities available for all guests</p>
            </div>
            
            <div className="text-center p-6 bg-background rounded-lg heritage-shadow">
              <Car className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h4 className="font-playfair text-xl font-semibold text-primary mb-2">Free Parking</h4>
              <p className="text-foreground">Convenient on-site parking available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
