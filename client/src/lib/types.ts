export interface HotelLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  phone: string;
  email: string;
  description: string;
  features: string[];
  established?: string;
  historicalMarker?: boolean;
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  imageUrl: string;
  location: "robstown" | "bay" | "both";
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  caption: string;
  category: "historic" | "rooms" | "lobby" | "exterior" | "amenities";
}
