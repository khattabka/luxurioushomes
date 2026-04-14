export interface Amenity {
  icon: string;
  label: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  cabin: string;
  date: string;
}

export interface Cabin {
  id: string;
  slug: string;
  name: string;
  location: string;
  province: string;
  description: string;
  shortDescription: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  images: string[];
  amenities: Amenity[];
  tags: string[];
  featured: boolean;
  rating: number;
  reviewCount: number;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface BookingFormData {
  fullName: string;
  email: string;
  whatsappNumber: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequests?: string;
}

export interface NavLink {
  label: string;
  href: string;
}
