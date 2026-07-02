export type Property = {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  area: string;
  status: string;
  documentsAvailable: boolean;
  suburb: string;
  description: string;
  tags: string[];
};

export const properties: Property[] = [
  {
    id: "brighton-terrace",
    title: "Brighton Beachfront Residence",
    location: "Brighton, VIC",
    price: "$1.92M",
    image: "/images/properties/property-1.jpg",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    area: "412 m²",
    status: "New listing",
    documentsAvailable: true,
    suburb: "Brighton",
    description: "Architectural family home with private pool, north-facing terrace, and walkable beach access.",
    tags: ["Pool", "Beach", "Entertaining"],
  },
  {
    id: "toorak-pavilion",
    title: "Toorak Pavilion Apartment",
    location: "Toorak, VIC",
    price: "$2.48M",
    image: "/images/properties/property-2.jpg",
    bedrooms: 3,
    bathrooms: 2,
    parking: 2,
    area: "286 m²",
    status: "Private sale",
    documentsAvailable: true,
    suburb: "Toorak",
    description: "Full-floor residence with oversized glazing, concierge access, and curated interiors.",
    tags: ["Concierge", "Views", "Luxury finish"],
  },
  {
    id: "sorrento-house",
    title: "Sorrento Coastal Estate",
    location: "Sorrento, VIC",
    price: "$3.65M",
    image: "/images/properties/property-3.jpg",
    bedrooms: 5,
    bathrooms: 4,
    parking: 3,
    area: "611 m²",
    status: "Expression of interest",
    documentsAvailable: false,
    suburb: "Sorrento",
    description: "Statement coastal home with layered timber, landscaped grounds, and guest pavilion.",
    tags: ["Coastal", "Guest suite", "Architectural"],
  },
  {
    id: "armadale-garden",
    title: "Armadale Garden House",
    location: "Armadale, VIC",
    price: "$2.21M",
    image: "/images/properties/property-4.jpg",
    bedrooms: 4,
    bathrooms: 3,
    parking: 2,
    area: "438 m²",
    status: "Inspection this weekend",
    documentsAvailable: true,
    suburb: "Armadale",
    description: "Refined indoor-outdoor living with mature garden rooms, skylit kitchen, and studio retreat.",
    tags: ["Garden", "Family", "Studio"],
  },
];

export const featuredSuburbs = [
  { name: "Brighton", active: true },
  { name: "Toorak", active: true },
  { name: "Sorrento", active: false },
  { name: "Armadale", active: true },
  { name: "South Yarra", active: false },
];
