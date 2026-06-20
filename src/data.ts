import { Room, Amenity, Testimonial, FAQItem } from "./types";

export const ROOMS: Room[] = [
  {
    id: "presidential-suite",
    name: "The Iconic Presidential Suite",
    description: "The peak of luxury living. Experience sweeping 270-degree panorama views, integrated custom smart amenities, a private jacuzzi terrace, and 24-hour dedicated butler service.",
    pricePerNight: 1250000,
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
    size: "180 m² / 1,930 sq.ft",
    capacity: "Up to 4 Adults",
    bedType: "Emperor King",
    viewType: "Panoramic Ocean & Skyline",
    features: ["Private Butler", "Jacuzzi Terrace", "Chamber Bar", "Exclusive Lounge Access"]
  },
  {
    id: "royal-penthouse",
    name: "Royal Skyline Penthouse",
    description: "Located on our topmost private floors. Features double-height ceilings, automated floor-to-ceiling windows, dual master bathrooms, and an open firepit dining pavilion.",
    pricePerNight: 950000,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
    size: "140 m² / 1,500 sq.ft",
    capacity: "Up to 3 Adults",
    bedType: "California King",
    viewType: "Unobstructed City Skyline",
    features: ["Top Floor Privacy", "Steam Shower", "Spas & Massages in-suite", "Premium Wine Cooler"]
  },
  {
    id: "ocean-suite",
    name: "Panoramic Ocean Suite",
    description: "Immerse yourself in serenity. This spacious oceanfront paradise opens onto a private veranda stretching directly over our tranquil crystalline waves.",
    pricePerNight: 720000,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=80",
    size: "95 m² / 1,020 sq.ft",
    capacity: "Up to 2 Adults",
    bedType: "Ultra-Plush King",
    viewType: "Direct Infinite Ocean",
    features: ["Oceanfront Deck", "Deep Soak Tub", "Curated Vinyl Lounge Player", "Outdoor Rainshower"]
  },
  {
    id: "grand-executive",
    name: "Grand Executive Residence",
    description: "Designed for discerning leaders. Merges an elite executive working studio, state-of-the-art secure workspace, and a magnificent luxury sleeping chamber.",
    pricePerNight: 580000,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
    size: "82 m² / 880 sq.ft",
    capacity: "Up to 2 Adults",
    bedType: "Plush King",
    viewType: "Manicured Botanical Gardens",
    features: ["Executive Workspace", "Secret Desk Safe", "Curated Nespresso Bar", "Airport Lounge Entry"]
  },
  {
    id: "garden-villa",
    name: "Deluxe Serene Garden Villa",
    description: "Tucked inside our lush organic gardens. Offering complete ultimate sanctuary with a private plunge pool, outdoor yoga pavilion, and nature immersion.",
    pricePerNight: 490000,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
    size: "110 m² / 1,180 sq.ft",
    capacity: "Up to 3 Guests",
    bedType: "Luxury King + Daybed",
    viewType: "Private Zen Gardens & Waterfall",
    features: ["Private Plunge Pool", "Outdoor Hammock", "Acoustic Insulation", "Eco-friendly bath bar"]
  },
  {
    id: "classic-king",
    name: "Iconic Signature King Room",
    description: "An elegant, perfectly tailored master room. Showcasing pristine bespoke Italian wood craftsmanship, handcrafted leather details, and unmatched comfort.",
    pricePerNight: 350000,
    image: "https://images.unsplash.com/photo-1611891405782-959c27ff06a1?auto=format&fit=crop&w=1200&q=80",
    size: "50 m² / 540 sq.ft",
    capacity: "Up to 2 Guests",
    bedType: "Signature Queen-King",
    viewType: "Hotel Grand Atrium & Fountain",
    features: ["Bespoke Threadsheets", "Pillow Menu", "Smart Mirror Entertainment", "Interactive Suite Tablet"]
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: "swimming-pool",
    name: "Infinite Swimming Pool",
    iconName: "Waves",
    description: "An architectural wonder. Our heated infinity-edge pool blends perfectly into the azure ocean skyline, serviced by mixologists at our sunken poolside bar.",
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "spa-wellness",
    name: "Soma Spa & Wellness Center",
    iconName: "Sparkles",
    description: "Rejuvenate your soul with holistic therapy chambers, high-pressure hot springs, hyperbaric detox pods, and personalized organic aroma massages.",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "fitness-gym",
    name: "Aether Fitness Gym",
    iconName: "Dumbbell",
    description: "A state-of-the-art health space outfitted with biometric Technogym equipment, private professional nutritionists, and regular dynamic sunset yoga sessions.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "free-wifi",
    name: "Enterprise Airwave Wi-Fi",
    iconName: "Wifi",
    description: "Symmetric gigabit high-speed wireless connectivity available across all estate beaches, terraces, and gardens to keep you flawlessly connected at any time.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "restaurant-bar",
    name: "Ambrosia Restaurant & Lounge",
    iconName: "Utensils",
    description: "Two Michelin-Starred gastronomic theater showcasing exquisite farm-to-table cuisine, pairing rare historic vintage wines curated by certified sommelier masters.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "conference-hall",
    name: "Grand Aurelia Banquet Hall",
    iconName: "Users",
    description: "An awe-inspiring venue designed for elite gatherings, corporate summits, and high-profile wedding events, fitted with stellar spatial surround sound.",
    image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "airport-shuttle",
    name: "Elite Chauffeured Airport Transfer",
    iconName: "Car",
    description: "Arrive in seamless sophistication. Enjoy complimentary private, high-speed transfers in our signature fleet of electric Rolls-Royce and Mercedes sedans.",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "room-service",
    name: "24/7 Royal Room Service",
    iconName: "Clock",
    description: "Unparalleled comfort served directly to your bedside. Every dish is cooked fresh and delivered in heated, premium silver service within minutes.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "High Chief Babajide Alao",
    country: "Lagos, Nigeria",
    rating: 5,
    date: "May 12, 2026",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=3&w=150&h=150&q=80",
    roomType: "Iconic Presidential Suite",
    reviewText: "Truly magnificent. An absolute masterpiece on the peninsula. The sweeping 270-degree view of the Atlantic, the private dinner on the ocean pontoon, and the silent elite butler service surpass any luxury resort in the world. Exceptional private stay experience."
  },
  {
    id: "test-2",
    name: "Ambassador Amina Bello",
    country: "Abuja, Nigeria",
    rating: 5,
    date: "June 02, 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=facearea&facepad=3&w=150&h=150&q=80",
    roomType: "Royal Skyline Penthouse",
    reviewText: "The panoramic views over the skyline from the deep hot tub are absolutely stunning. Outstanding tech-infused room control, state-of-the-art security details, and a glorious private dining setup. Truly a world-class standard."
  },
  {
    id: "test-3",
    name: "Dr. Chinedu Okafor",
    country: "Port Harcourt, Nigeria",
    rating: 5,
    date: "March 29, 2026",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=facearea&facepad=3&w=150&h=150&q=80",
    roomType: "Panoramic Ocean Suite",
    reviewText: "Waking up to the serene sound of the ocean breeze right at my veranda was a lifetime highlight. The Soma Spa rejuvenating session was pristine, and the Michelin dining was delicious. This has officially become our annual family getaway."
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    category: "Booking",
    question: "What is the standard check-in and check-out time?",
    answer: "Our standard check-in is at 3:00 PM to ensure all luxury chambers are immaculately prepared. Check-out is scheduled at 12:00 PM. Complimentary early check-in or late check-out options are available for our loyalty members and penthouse bookings, subject to availability."
  },
  {
    id: 2,
    category: "Services",
    question: "Is secure private parking available on site?",
    answer: "Yes, we provide 24/7 complimentary secured underground private parking with complete ultra-premium valeting service. Your vehicle will be securely kept, charged if electric, and ready for you upon a single click or room tablet request."
  },
  {
    id: 3,
    category: "Services",
    question: "Do you offer airport transfers?",
    answer: "Absolutely. All Suite and Penthouse reservations include complimentary private chauffeured transfer in our signature premium electric fleet (Rolls-Royce and Mercedes). Standard bookings can easily reserve this service through our concierge team or live booking forms."
  },
  {
    id: 4,
    category: "Policies",
    question: "Are pets allowed at the Iconic Hotel?",
    answer: "We warmly welcome trained pets up to 15kg in our Deluxe Serene Garden Villas. Upon arrival, your pet is pampered with custom plush bedding, toys, a fresh organic menu prepared by our master chefs, and professional dog-walking reservation options."
  },
  {
    id: 5,
    category: "Services",
    question: "Is spa and pool access included in my stay?",
    answer: "Yes, access to our Heated Infinity Swimming Pool, panoramic sun decks, and therapeutic outdoor thermal hot springs is fully complimentary for all registered guests. Private healing massage treatments and bespoke custom wraps can be booked separately."
  },
  {
    id: 6,
    category: "Policies",
    question: "What is your standard cancellation policy?",
    answer: "For standard flexible reservations, you can cancel or amend without any penalty up to 48 hours prior to your scheduled check-in time (4:00 PM hotel local time). Special promotional or non-refundable offers possess individual specific conditions."
  },
  {
    id: 7,
    category: "Dining",
    question: "Does the room price include gourmet breakfast?",
    answer: "All reservations at our presidential, royal penthouse, and panoramic ocean suites are fully inclusive of the signature organic fine-dining breakfast buffet served at our multi-starred Ambrosia Restaurant, or delivered privately in-room."
  },
  {
    id: 8,
    category: "Services",
    question: "Do you have high-speed internet available for work?",
    answer: "Yes. Enterprise-grade symmetric gigabit optical fiber Wi-Fi is complimentary and fully accessible across the entire property — including absolute coverage on the private sand beaches, pool bays, and dining verandas."
  },
  {
    id: 9,
    category: "Policies",
    question: "Is smoking permitted on the property?",
    answer: "To ensure an untainted wellness air quality for all guests, the Iconic Hotel maintains a 100% smoke-free policy throughout all indoor spaces, balconies, and rooms. Dedicated smoking zones are designed discreetly in outdoor perimeter gardens."
  },
  {
    id: 10,
    category: "Booking",
    question: "Can I request additional bedding, cribs, or adjoining chambers?",
    answer: "Yes, premium hypoallergenic infant cribs and high-end portable rollaway twin beds can be fitted into your suite at no extra cost. When booking, simply select 'Adjoining Chambers' or clarify special requests inside our booking form, and our reception team will coordinate."
  }
];
