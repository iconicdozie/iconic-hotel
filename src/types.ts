export interface Room {
  id: string;
  name: string;
  description: string;
  pricePerNight: number;
  image: string;
  size: string;
  capacity: string;
  bedType: string;
  viewType: string;
  features: string[];
}

export interface Amenity {
  id: string;
  name: string;
  iconName: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  date: string;
  avatar: string;
  roomType: string;
  reviewText: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: "Booking" | "Policies" | "Services" | "Dining";
}

export interface BookingSubmission {
  roomName: string;
  pricePerNight: number;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  fullName: string;
  email: string;
  phone: string;
  specialRequests: string;
  addWifiPremium: boolean;
  addAirportTransfer: boolean;
  addSpaPackage: boolean;
}
