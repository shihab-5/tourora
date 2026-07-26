// export type TTrip = {
//   id?: string;
//   title: string;
//   category: string;
//   price: number;
//   rating: number;
//   stock: number;
//   featured: boolean;
//   image: string;
//   description: string;
// };

// Nested types for clean structure
export type TItineraryDay = {
  day: number;
  title: string;
  details: string;
};

export type TRegion = 
  | 'Asia' 
  | 'Europe' 
  | 'Africa' 
  | 'Americas' 
  | 'Oceania' 
  | 'Middle East';

export type TTrip = {
  _id?: string;             // MongoDB ObjectId (or string in frontend)
  title: string;
  slug: string;             // For dynamic routing like /destination/[slug]
  
  // Descriptions
  shortDescription: string; // Used in Card components
  fullDescription: string;  // Used in Details page

  // Location & Meta Info
  region: TRegion;
  country: string;
  city?: string;

  // Pricing & Availability
  price: number;            // Per person in USD
  durationDays: number;
  startDates: string[];     // ISO Date strings for available departures

  // Ratings & Social Proof
  rating: number;           // Average (0 to 5)
  reviewCount: number;

  // Media (Gallery)
  images: string[];         // First image [0] can serve as thumbnail/card image

  // Detailed Sections
  itinerary: TItineraryDay[];
  included: string[];       // e.g., ["Hotel stay", "Breakfast", "Guide"]
  excluded: string[];       // e.g., ["Flights", "Personal expenses"]

  // Flags & Metadata
  featured: boolean;
  createdBy?: string;        // User ID reference
  createdAt?: string | Date;
  updatedAt?: string | Date;
};