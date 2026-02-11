import { Button } from "@/components/ui/button";
import { Building, MapPin, Train, Landmark, Droplets, Ship, Star, Phone, Mail } from "lucide-react";
import type { HotelLocation } from "@/lib/types";
import hotelExterior from "@assets/601-E-Avenue-A-Robstown-TX-Building-Photo-2-Large.jpg";

const locations: HotelLocation[] = [
  {
    id: "robstown",
    name: "Hotel Brendle",
    address: "601 East Avenue A",
    city: "Robstown",
    state: "Texas",
    phone: "(361) 236-7726",
    email: "brendleflats@gmail.com",
    description: "The original 1914 landmark featuring distinctive brick parapet, red tile roof, and the iconic semi-circular arch entrance. A testament to early 20th-century railroad town architecture and Texas heritage.",
    features: ["Historic Railroad Junction Location", "Weekly & Monthly Rates Available", "Texas Historic Landmark Since 1984"],
    established: "1914",
    historicalMarker: true
  }
];

export default function Locations() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="locations" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-historic text-3xl md:text-4xl text-foreground mb-4">
            OUR LOCATION
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed italic">
            A historic landmark in the heart of Robstown, Texas, serving travelers with distinction since 1914.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {locations.map((location) => (
            <div key={location.id} className="bg-card rounded-lg overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow duration-300">
              {/* Location image */}
              <div className="h-96 relative overflow-hidden">
                <img 
                  src={hotelExterior}
                  alt={`${location.name} exterior view`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                {location.historicalMarker && (
                  <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Historic Landmark
                  </div>
                )}
              </div>
              
              <div className="p-8">
                <div className="flex items-center mb-4">
                  {location.id === "robstown" ? (
                    <Building className="text-primary mr-3 w-6 h-6" />
                  ) : (
                    <Droplets className="text-primary mr-3 w-6 h-6" />
                  )}
                  <h3 className="font-serif text-2xl font-semibold text-foreground">{location.name}</h3>
                </div>
                
                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{location.address}, {location.city}, {location.state}</span>
                </div>
                
                <p className="text-foreground mb-6 leading-relaxed">
                  {location.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  {location.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-muted-foreground">
                      {location.id === "robstown" ? (
                        <>
                          {featureIndex === 0 && <Train className="text-primary mr-3 h-4 w-4" />}
                          {featureIndex === 1 && <MapPin className="text-primary mr-3 h-4 w-4" />}
                          {featureIndex === 2 && <Landmark className="text-primary mr-3 h-4 w-4" />}
                        </>
                      ) : (
                        <>
                          {featureIndex === 0 && <Droplets className="text-primary mr-3 h-4 w-4" />}
                          {featureIndex === 1 && <Building className="text-primary mr-3 h-4 w-4" />}
                          {featureIndex === 2 && <Ship className="text-primary mr-3 h-4 w-4" />}
                        </>
                      )}
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 mb-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-2">
                    <Phone className="w-4 h-4 mr-2" />
                    <span>{location.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 mr-2" />
                    <span>{location.email}</span>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    onClick={() => scrollToSection("rooms")}
                    className="flex-1 btn-heritage"
                  >
                    View Rooms
                  </Button>
                  <Button 
                    onClick={() => scrollToSection("contact")}
                    variant="outline"
                    className="flex-1 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                  >
                    Make Reservation
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
