import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import coatOfArms from "@assets/Brendle Hotel Group_1_1753998279417.png";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 w-full h-full">
        <iframe
          className="absolute top-1/2 left-1/2 w-[120%] h-[120%] transform -translate-x-1/2 -translate-y-1/2 scale-105"
          src="https://www.youtube.com/embed/M-CxFhqbApk?autoplay=1&mute=1&loop=1&playlist=M-CxFhqbApk&controls=0&showinfo=0&rel=0&start=15&modestbranding=1&iv_load_policy=3"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ pointerEvents: 'none' }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">

          
          <h1 className="font-historic text-4xl md:text-6xl mb-4 leading-tight tracking-wide text-white drop-shadow-lg">
            HOTEL BRENDLE
          </h1>
          
          <div className="text-white/80 font-serif text-lg mb-6 tracking-widest">
            EST. 1914 • HISTORIC LANDMARK
          </div>
          
          <div className="w-32 h-px bg-secondary mx-auto mb-10"></div>
          
          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto leading-relaxed text-white/90 italic">
            "Historic Texas hospitality since 1914. A distinguished landmark 
            in the heart of Robstown where railroad heritage meets timeless elegance."
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              onClick={() => scrollToSection("locations")}
              className="bg-white text-primary hover:bg-white/90 px-8 py-3 font-medium text-base transition-all duration-200"
            >
              Our Location
            </Button>
            <Button
              onClick={() => scrollToSection("heritage")}
              variant="outline"
              className="border-2 border-white text-primary hover:bg-white hover:text-primary px-8 py-3 font-medium text-base transition-all duration-200"
            >
              Our Heritage
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <ChevronDown className="h-6 w-6" />
      </div>
    </section>
  );
}
