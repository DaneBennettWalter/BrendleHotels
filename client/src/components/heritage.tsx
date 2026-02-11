import { Train, Handshake, Star, Building } from "lucide-react";
import type { TimelineEvent } from "@/lib/types";
import historicPhoto from "@assets/601-E-Avenue-A-Robstown-TX-Building-Photo-3-Large.jpg";
import texasHoldemPhoto from "@assets/HOLDEM_1754233595052.png";
import founding1914Photo from "@assets/ChatGPT Image Jul 31, 2025, 05_01_43 PM_1753999319107.png";
import depression1930sPhoto from "@assets/ChatGPT Image Jul 31, 2025, 05_06_14 PM_1753999598843.png";
import modernPhoto from "@assets/image_2025-08-03_101450309_1754234090318.png";

const timelineEvents: TimelineEvent[] = [
  {
    year: "1914",
    title: "Railroad Junction Founding",
    description: "C.C. Brendle and V.V. Elick purchased land near the railroad station and opened Hotel Brendle with 36 rooms at the convergence of the Texas-Mexican Railway and the St. Louis, Brownsville & Mexico Railway.",
    icon: "train"
  },
  {
    year: "1920s",
    title: "Commercial Center",
    description: "The hotel served not only travelers but provided vital space for traveling salesmen to display their goods, playing a crucial role in Robstown's commercial development and community life.",
    icon: "building"
  },
  {
    year: "1930s",
    title: "Depression Era Transition",
    description: "During the Great Depression, the Brendle family relinquished ownership. The hotel was subsequently acquired by the Sons of Hermann, a German fraternal organization, ensuring its preservation.",
    icon: "handshake"
  },
  {
    year: "1984",
    title: "Texas Historic Landmark",
    description: "In recognition of its historical importance and architectural significance, Hotel Brendle was officially designated as a Recorded Texas Historic Landmark by the Texas Historical Commission.",
    icon: "star"
  },
  {
    year: "2025",
    title: "Community Renewal",
    description: "A place of refuge for our most at risk community members as well as an emerging community centerpiece being renovated to create the highest quality living experience.",
    icon: "building"
  }
];

const getIcon = (iconName: string) => {
  const icons = {
    train: Train,
    building: Building,
    handshake: Handshake,
    star: Star
  };
  const IconComponent = icons[iconName as keyof typeof icons] || Train;
  return <IconComponent className="h-6 w-6" />;
};

export default function Heritage() {
  return (
    <section id="heritage" className="py-20 bg-muted aged-texture">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-historic text-3xl md:text-4xl text-foreground mb-4">
            OUR HERITAGE
          </h2>
          <div className="w-16 h-px bg-secondary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-3xl mx-auto italic">
            The Hotel Brendle stands as a testament to early 20th-century railroad development in Texas. 
            Located at 601 East Avenue A in Robstown, this historic landmark emerged as a key junction 
            where the Texas-Mexican Railway and the St. Louis, Brownsville & Mexico Railway converged, 
            creating a vital hub for commerce and community life.
          </p>
          
          <div className="grid md:grid-cols-4 gap-8 mt-12">
            <div className="text-center">
              <div className="text-3xl font-light text-primary mb-2 font-serif">1914</div>
              <div className="text-muted-foreground text-sm">Founded</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-primary mb-2 font-serif">36</div>
              <div className="text-muted-foreground text-sm">Original Rooms</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-primary mb-2 font-serif">1984</div>
              <div className="text-muted-foreground text-sm">Historic Landmark</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-light text-primary mb-2 font-serif">110+</div>
              <div className="text-muted-foreground text-sm">Years of Service</div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-secondary to-primary hidden md:block" />
          
          {timelineEvents.map((event, index) => (
            <div key={event.year} className={`flex items-center mb-16 ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            }`}>
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'} mb-8 md:mb-0`}>
                <div className="heritage-shadow vintage-border rounded-lg overflow-hidden">
                  <img 
                    src={
                      event.year === "1914" ? texasHoldemPhoto :
                      event.year === "1920s" ? founding1914Photo :
                      event.year === "1930s" ? depression1930sPhoto :
                      event.year === "2025" ? modernPhoto :
                      historicPhoto
                    }
                    alt={`Hotel Brendle Historic Building - ${event.year}`}
                    className="w-full h-64 object-cover sepia-filter"
                  />
                </div>
              </div>
              
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                <div className={`heritage-card p-6 ${
                  index % 2 === 0 
                    ? 'bg-primary text-white' 
                    : 'bg-secondary text-black'
                }`}>
                  <h3 className="font-playfair text-2xl font-bold mb-2">
                    {event.year} - {event.title}
                  </h3>
                  <p className="mb-4 leading-relaxed">{event.description}</p>
                  <div className={`flex items-center ${
                    index % 2 === 0 ? 'text-secondary' : 'text-primary'
                  }`}>
                    {getIcon(event.icon)}
                    <span className="ml-2 font-semibold">
                      {event.year === "1914" && "Railroad Junction Era"}
                      {event.year === "1920s" && "Commerce Center"}
                      {event.year === "1930s" && "Heritage Preservation"}
                      {event.year === "1984" && "Official Recognition"}
                      {event.year === "2025" && "Community Renewal"}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Timeline dot */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-secondary rounded-full border-4 border-primary hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
