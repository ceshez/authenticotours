export type TourTag = "Private" | "Family-friendly" | "Popular";

export type Tour = {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  duration: string;
  priceFrom: number;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  tags: TourTag[];
  difficulty: "Easy" | "Moderate" | "Active";
  groupSize: string;
  image: string;
  gallery: string[];
  itinerary: string[];
  includes: string[];
  notIncluded: string[];
  recommendations: string[];
};

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

export type Review = {
  id: string;
  tourSlug: string;
  rating: number;
  text: string;
  reviewer: string;
  tripType: string;
  date: string;
};

export type Booking = {
  id: string;
  tourTitle: string;
  date: string;
  travelers: number;
  status: "Pending" | "Confirmed" | "Completed" | "Canceled";
  total: number;
};

export const categories: Category[] = [
  {
    id: "rainforest",
    name: "Rainforest",
    description: "Waterfalls, wildlife, and lush jungle paths.",
    icon: "Trees",
  },
  {
    id: "coast",
    name: "Beach & Coast",
    description: "Pacific sunsets, hidden coves, and coastal villages.",
    icon: "Waves",
  },
  {
    id: "adventure",
    name: "Adventure",
    description: "Zipline, rafting, and canyon experiences.",
    icon: "Mountain",
  },
  {
    id: "culture",
    name: "Culture",
    description: "Coffee farms, local markets, and family-run kitchens.",
    icon: "Landmark",
  },
  {
    id: "wildlife",
    name: "Wildlife",
    description: "Birding, sloths, and marine life encounters.",
    icon: "Bird",
  },
];

export const tours: Tour[] = [
  {
    id: "tour-1",
    slug: "arenal-lava-trails-hot-springs",
    title: "Arenal Lava Trails & Hot Springs",
    location: "La Fortuna, Alajuela",
    category: "Rainforest",
    duration: "8 hours",
    priceFrom: 129,
    rating: 4.9,
    reviewCount: 184,
    shortDescription:
      "Walk volcanic trails with a local naturalist and unwind in mineral hot springs with mountain views.",
    tags: ["Popular", "Family-friendly"],
    difficulty: "Easy",
    groupSize: "Up to 10 guests",
    image:
      "https://images.unsplash.com/photo-1536704231234-4f5f4b58af7c?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1521207418485-99c705420785?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Hotel pickup and welcome briefing",
      "Volcano viewpoint and lava field walk",
      "Traditional Costa Rican lunch",
      "Hot springs and relaxation block",
      "Return transfer with local recommendations",
    ],
    includes: [
      "Bilingual certified guide",
      "Roundtrip transport from La Fortuna hotels",
      "Lunch and hydration",
      "Entrance fees to trails and hot springs",
    ],
    notIncluded: ["Personal travel insurance", "Optional spa treatments"],
    recommendations: [
      "Light rain jacket and closed-toe shoes",
      "Reusable water bottle and insect repellent",
    ],
  },
  {
    id: "tour-2",
    slug: "manuel-antonio-wildlife-beach",
    title: "Manuel Antonio Wildlife & Beach Day",
    location: "Quepos, Puntarenas",
    category: "Wildlife",
    duration: "6 hours",
    priceFrom: 98,
    rating: 4.8,
    reviewCount: 247,
    shortDescription:
      "Spot monkeys, sloths, and tropical birds before relaxing on one of Costa Rica's most scenic beaches.",
    tags: ["Popular", "Family-friendly"],
    difficulty: "Easy",
    groupSize: "Up to 12 guests",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Early entry to avoid midday crowds",
      "Guided wildlife trail and spotting scope session",
      "Free time at Manuel Antonio Beach",
      "Fresh fruit break and park stories",
      "Transfer back to Quepos/Manuel Antonio",
    ],
    includes: [
      "Naturalist guide and spotting scope",
      "Park tickets",
      "Fresh fruit and bottled water",
      "Roundtrip local transfer",
    ],
    notIncluded: ["Beach chair rentals", "Souvenirs"],
    recommendations: ["Swimsuit, towel, and sunscreen", "Binoculars if you have them"],
  },
  {
    id: "tour-3",
    slug: "rio-pacuare-whitewater-rafting",
    title: "Rio Pacuare Whitewater Expedition",
    location: "Turrialba, Cartago",
    category: "Adventure",
    duration: "Full day",
    priceFrom: 165,
    rating: 4.9,
    reviewCount: 133,
    shortDescription:
      "A guided class III-IV rafting journey through rainforest canyons with professional safety support.",
    tags: ["Popular", "Private"],
    difficulty: "Active",
    groupSize: "Up to 8 guests",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Safety briefing and equipment setup",
      "Morning rapids section with guide coaching",
      "Riverside lunch stop",
      "Afternoon technical section and photo points",
      "Shower, coffee, and return transfer",
    ],
    includes: [
      "Professional rafting guide team",
      "Helmet, vest, paddle, and dry bag",
      "Lunch and post-tour coffee",
      "Safety kayaker support",
    ],
    notIncluded: ["GoPro rental", "Personal accident coverage"],
    recommendations: [
      "Quick-dry clothing and sport sandals",
      "Change of clothes for after the tour",
    ],
  },
  {
    id: "tour-4",
    slug: "guanacaste-sunset-catamaran",
    title: "Guanacaste Sunset Catamaran Cruise",
    location: "Playa Flamingo, Guanacaste",
    category: "Beach & Coast",
    duration: "5 hours",
    priceFrom: 115,
    rating: 4.7,
    reviewCount: 98,
    shortDescription:
      "Sail the Pacific coast, snorkel in calm bays, and enjoy a golden-hour sunset with local crew hospitality.",
    tags: ["Family-friendly"],
    difficulty: "Easy",
    groupSize: "Up to 20 guests",
    image:
      "https://images.unsplash.com/photo-1504598318550-17eba1008a68?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Marina check-in and welcome drink",
      "Coastal sailing and snorkeling session",
      "Fresh snacks and local music onboard",
      "Sunset sail and return to marina",
    ],
    includes: [
      "Catamaran crew and guide",
      "Snorkeling gear",
      "Snacks and non-alcoholic drinks",
      "Marine safety equipment",
    ],
    notIncluded: ["Hotel transfer from inland areas"],
    recommendations: ["Sunscreen and hat", "Light layer for evening breeze"],
  },
  {
    id: "tour-5",
    slug: "coffee-cacao-cultural-route",
    title: "Coffee & Cacao Cultural Route",
    location: "Naranjo, Alajuela",
    category: "Culture",
    duration: "4.5 hours",
    priceFrom: 78,
    rating: 4.8,
    reviewCount: 76,
    shortDescription:
      "Visit family-run farms, learn traditional processes, and taste handcrafted coffee and cacao in the highlands.",
    tags: ["Private", "Family-friendly"],
    difficulty: "Moderate",
    groupSize: "Up to 10 guests",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Farm walk and harvest explanation",
      "Coffee roasting and cupping session",
      "Cacao process demonstration",
      "Local snack break and Q&A",
    ],
    includes: [
      "Bilingual cultural host",
      "Tasting flight",
      "Farm entry fees",
      "Roundtrip transfer from nearby hotels",
    ],
    notIncluded: ["Gift shop purchases"],
    recommendations: ["Comfortable walking shoes", "Camera for farm views"],
  },
  {
    id: "tour-6",
    slug: "monteverde-cloud-forest-night-walk",
    title: "Monteverde Cloud Forest Night Walk",
    location: "Monteverde, Puntarenas",
    category: "Rainforest",
    duration: "3.5 hours",
    priceFrom: 69,
    rating: 4.7,
    reviewCount: 142,
    shortDescription:
      "Explore misty cloud-forest trails after sunset and discover nocturnal species with expert local guides.",
    tags: ["Popular"],
    difficulty: "Moderate",
    groupSize: "Up to 10 guests",
    image:
      "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1400&q=80",
    ],
    itinerary: [
      "Meet guide at reserve entrance",
      "Nocturnal wildlife search and interpretation",
      "Stop points for amphibians and insects",
      "Warm drink and wrap-up briefing",
    ],
    includes: [
      "Specialized nocturnal guide",
      "Flashlight and reserve access",
      "Warm beverage",
    ],
    notIncluded: ["Hotel transfer"],
    recommendations: ["Light rain jacket", "Closed shoes with good grip"],
  },
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    tourSlug: "arenal-lava-trails-hot-springs",
    rating: 5,
    text: "From pickup to drop-off, everything felt reliable and personal. Our guide adjusted the pace for our family and made the day unforgettable.",
    reviewer: "Emily R.",
    tripType: "Family trip",
    date: "February 2026",
  },
  {
    id: "rev-2",
    tourSlug: "manuel-antonio-wildlife-beach",
    rating: 5,
    text: "We saw sloths, toucans, and capuchins in one morning. The guide was patient and incredibly knowledgeable.",
    reviewer: "Marcus L.",
    tripType: "Couple getaway",
    date: "January 2026",
  },
  {
    id: "rev-3",
    tourSlug: "rio-pacuare-whitewater-rafting",
    rating: 4,
    text: "Adventure level was perfect. Safety briefing was clear, and we always felt in good hands.",
    reviewer: "Noah K.",
    tripType: "Friends trip",
    date: "March 2026",
  },
  {
    id: "rev-4",
    tourSlug: "coffee-cacao-cultural-route",
    rating: 5,
    text: "A beautiful, slower-paced experience with genuine local hosts. Exactly what we were hoping for.",
    reviewer: "Sofia G.",
    tripType: "Couple getaway",
    date: "December 2025",
  },
  {
    id: "rev-5",
    tourSlug: "guanacaste-sunset-catamaran",
    rating: 4,
    text: "Great for families. The crew was kind, organized, and the sunset was incredible.",
    reviewer: "Daniel W.",
    tripType: "Family trip",
    date: "April 2026",
  },
];

export const bookings: Booking[] = [
  {
    id: "BK-2043",
    tourTitle: "Arenal Lava Trails & Hot Springs",
    date: "2026-06-12",
    travelers: 4,
    status: "Confirmed",
    total: 516,
  },
  {
    id: "BK-2051",
    tourTitle: "Rio Pacuare Whitewater Expedition",
    date: "2026-07-02",
    travelers: 2,
    status: "Pending",
    total: 330,
  },
  {
    id: "BK-1978",
    tourTitle: "Coffee & Cacao Cultural Route",
    date: "2026-03-08",
    travelers: 3,
    status: "Completed",
    total: 234,
  },
  {
    id: "BK-1881",
    tourTitle: "Manuel Antonio Wildlife & Beach Day",
    date: "2026-01-18",
    travelers: 2,
    status: "Canceled",
    total: 196,
  },
];

export const dashboardStats = {
  monthlyInquiries: 86,
  confirmedBookings: 34,
  avgRating: 4.8,
  responseTime: "18 min",
  favoritesSaved: 142,
};

export const adminStats = [
  { label: "Pending inquiries", value: "12", trend: "+3 this week" },
  { label: "Confirmed this month", value: "34", trend: "+8 vs last month" },
  { label: "Published tours", value: "18", trend: "2 drafts pending" },
  { label: "Average rating", value: "4.8", trend: "Across 680 reviews" },
];

export const developerStats = [
  { label: "Config groups", value: "9", note: "Public, admin, developer scopes" },
  { label: "Editable sections", value: "24", note: "All fields structured" },
  { label: "Draft changes", value: "3", note: "Awaiting review and publish" },
];

export const faqs = [
  {
    question: "How fast do you usually reply?",
    answer:
      "Most WhatsApp and form inquiries receive a response within 30 minutes during business hours.",
  },
  {
    question: "Can you arrange private tours?",
    answer:
      "Yes. Most tours can be customized for couples, families, or private groups with flexible timing.",
  },
  {
    question: "Do you support airport-area pickups?",
    answer:
      "Yes, on selected routes. Pickup zones are confirmed before booking so expectations stay clear.",
  },
];
