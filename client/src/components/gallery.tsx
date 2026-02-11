import { useState } from "react";
import { X } from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import historicExterior from "@assets/601-E-Avenue-A-Robstown-TX-Building-Photo-3-Large.jpg";
import modernExterior from "@assets/601-E-Avenue-A-Robstown-TX-Building-Photo-2-Large.jpg";
import sideView from "@assets/601-E-Avenue-A-Robstown-TX-Building-Photo-6-LargeHighDefinition.jpg";
import historicalMarker from "@assets/brendle historical marker.webp";

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    url: historicExterior,
    alt: "Historic black and white photograph of Hotel Brendle exterior with vintage automobiles",
    caption: "Hotel Brendle - Historic Era",
    category: "historic"
  },
  {
    id: "2", 
    url: modernExterior,
    alt: "Current day Hotel Brendle showing the distinctive brick parapet and red tile roof",
    caption: "Hotel Brendle - Present Day",
    category: "exterior"
  },
  {
    id: "3",
    url: sideView,
    alt: "Side view of Hotel Brendle showcasing the three-story architecture and railroad proximity",
    caption: "Railroad Junction Location",
    category: "exterior"
  },
  {
    id: "4",
    url: historicalMarker,
    alt: "Texas Historical Commission marker detailing Hotel Brendle's rich history since 1914",
    caption: "Historic Landmark Marker",
    category: "historic"
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  const openModal = (image: GalleryImage) => {
    setSelectedImage(image);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-historic text-3xl md:text-4xl text-foreground mb-4">
            HISTORIC GALLERY
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-8"></div>
          <p className="text-lg max-w-3xl mx-auto text-muted-foreground leading-relaxed italic">
            Witness the evolution of Hotel Brendle from its railroad junction origins to its present-day grandeur. 
            These authentic photographs showcase the architectural heritage and enduring character of our historic landmark.
          </p>
        </div>

        {/* Historic Photos Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="border-2 border-secondary/30 hover:border-secondary transition-all duration-300 cursor-pointer group"
              onClick={() => openModal(image)}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="font-serif font-bold text-secondary mb-2 text-xl uppercase tracking-wide">{image.caption}</h4>
                  <p className="text-foreground text-sm leading-relaxed">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-playfair text-3xl font-bold text-center mb-12 text-secondary">Historic Timeline</h3>
          <div className="space-y-8">
            <div className="flex items-center">
              <div className="w-20 text-right mr-8">
                <span className="text-2xl font-bold text-secondary font-playfair">1914</span>
              </div>
              <div className="w-4 h-4 bg-secondary rounded-full mr-8"></div>
              <div className="flex-1">
                <p className="opacity-90">C.C. Brendle and V.V. Elick open Hotel Brendle with 36 rooms at the railroad junction</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 text-right mr-8">
                <span className="text-2xl font-bold text-secondary font-playfair">1930s</span>
              </div>
              <div className="w-4 h-4 bg-secondary rounded-full mr-8"></div>
              <div className="flex-1">
                <p className="opacity-90">During Great Depression, ownership transfers to Sons of Hermann fraternal organization</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 text-right mr-8">
                <span className="text-2xl font-bold text-secondary font-playfair">1984</span>
              </div>
              <div className="w-4 h-4 bg-secondary rounded-full mr-8"></div>
              <div className="flex-1">
                <p className="opacity-90">Hotel Brendle designated as Recorded Texas Historic Landmark</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-20 text-right mr-8">
                <span className="text-2xl font-bold text-secondary font-playfair">2020s</span>
              </div>
              <div className="w-4 h-4 bg-secondary rounded-full mr-8"></div>
              <div className="flex-1">
                <p className="opacity-90">Brendle Hotel Group expands with "Brendle by the Bay" coastal property</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="max-w-4xl max-h-full relative">
            <img 
              src={selectedImage.url}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain"
            />
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300 bg-black/50 rounded-full p-2"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 text-white p-4 rounded">
              <h4 className="font-bold mb-1">{selectedImage.caption}</h4>
              <p className="text-sm opacity-90">{selectedImage.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
