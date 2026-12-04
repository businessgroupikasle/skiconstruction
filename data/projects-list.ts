export type ProjectStatus = "ongoing" | "completed";

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  category: "Residential" | "Commercial" | "Industrial" | "Layout";
  location: string;
  area: string;
  image: string;
  description: string;
  highlights: string[];
}

export const projectsList: ProjectItem[] = [
  // Ongoing Projects
  {
    id: "ongoing-grand-villa",
    title: "Grand Architectural Villa",
    status: "ongoing",
    category: "Residential",
    location: "Kinathukadavu, Coimbatore",
    area: "3,800 sq.ft.",
    image: "/projects/Aishwarya%20Galaxy%20152%20%26%20153/20260811_183257.webp",
    description: "Multi-level contemporary luxury villa featuring framed concrete cantilevers, double-height living areas, and landscaped courtyards.",
    highlights: ["First-floor slab completed", "Registered LBS supervision", "Highest Standards seismic detailing"],
  },
  {
    id: "ongoing-commercial-hub",
    title: "Commercial Retail Complex",
    status: "ongoing",
    category: "Commercial",
    location: "Pollachi Main Road, Coimbatore",
    area: "6,500 sq.ft.",
    image: "/projects/kangayam%20site/20250624_143136.webp",
    description: "Modern commercial retail showroom building with large glass frontage, heavy-duty floor slabs, and dedicated parking basement.",
    highlights: ["Structural steel framework in progress", "DTCP & LPA compliant", "High-traffic commercial zone"],
  },
  {
    id: "ongoing-duplex-residence",
    title: "Contemporary Duplex Home",
    status: "ongoing",
    category: "Residential",
    location: "Malumichampatti, Coimbatore",
    area: "2,400 sq.ft.",
    image: "/projects/Ganesh%26Tharani%20SK%20Garden/20251124_114729.webp",
    description: "Thoughtfully planned family duplex integrating Vastu Shastra principles with modern daylighting and cross-ventilation.",
    highlights: ["Brick masonry & conduit piping", "Cube strength verified", "Stage-wise BOQ tracking"],
  },
  {
    id: "ongoing-industrial-shed",
    title: "Industrial Warehouse & Workshop",
    status: "ongoing",
    category: "Industrial",
    location: "Othakkalmandapam, Coimbatore",
    area: "8,200 sq.ft.",
    image: "/projects/RAMARAJ%20THAMARAI%20SITE/20260814_082618.webp",
    description: "Pre-engineered industrial shed with reinforced VDF concrete flooring, crane gantry framing, and high-clearance access.",
    highlights: ["Foundation & column casting", "Industrial safety certified", "Heavy machinery ready"],
  },

  // Completed Projects
  {
    id: "completed-luxury-villa",
    title: "Signature Contemporary Villa",
    status: "completed",
    category: "Residential",
    location: "Kovaipudur, Coimbatore",
    area: "4,200 sq.ft.",
    image: "/projects/Sivaperumal%20Aishwarya%20Galaxy/20260529_063549.webp",
    description: "Turnkey luxury residential villa with private plunge pool, teak wood paneling, premium vitrified tile flooring, and integrated solar backup.",
    highlights: ["Full turnkey handover", "Custom 3D elevation design", "Zero cost escalations"],
  },
  {
    id: "completed-modern-residence",
    title: "Modern Architectural Residence",
    status: "completed",
    category: "Residential",
    location: "Saravanampatti, Coimbatore",
    area: "2,850 sq.ft.",
    image: "/projects/AJ%20Avenue%20krishnan/20250711_101802.webp",
    description: "Sleek minimalist home designed with expansive outdoor terraces, floor-to-ceiling glass windows, and thermal insulated roofing.",
    highlights: ["Completed in 9 months", "LBS approval fast-tracked", "Highest Standards cube tested"],
  },
  {
    id: "completed-timber-villa",
    title: "Contemporary Timber Villa",
    status: "completed",
    category: "Residential",
    location: "Kinathukadavu, Coimbatore",
    area: "3,100 sq.ft.",
    image: "/projects/Sadhasivam%20site%20Muthugoundanur/IMG-20240907-WA0005.webp",
    description: "Harmonious two-story family villa featuring treated wood facade cladding, landscaped stone pathways, and open-plan kitchen.",
    highlights: ["Turnkey construction", "100% Vastu compliance", "Enduring structural warranty"],
  },
  {
    id: "completed-commercial-facade",
    title: "Retail & Business Showroom",
    status: "completed",
    category: "Commercial",
    location: "Kinathukadavu Town, Coimbatore",
    area: "4,600 sq.ft.",
    image: "/projects/RS%20Road%20site%20KKD/20250620_103523.webp",
    description: "Modern commercial complex delivered with structural glazing, high-load retail display spaces, and statutory fire compliance.",
    highlights: ["DTCP approved layout", "Turnkey commercial delivery", "Handed over on schedule"],
  },
  {
    id: "completed-hillside-bungalow",
    title: "Executive Hillside Residence",
    status: "completed",
    category: "Residential",
    location: "Coimbatore Outskirts",
    area: "3,500 sq.ft.",
    image: "/projects/Senthor%20Garden%2049/20251112_175306.webp",
    description: "Stunning custom hillside residence designed around natural contours, featuring stone retaining walls and panoramic glass balconies.",
    highlights: ["Soil test calibrated footings", "Reinforced concrete frame", "Turnkey interior & exterior"],
  },
  {
    id: "completed-two-storey-home",
    title: "Two-Storey Modern Bungalow",
    status: "completed",
    category: "Residential",
    location: "Pollachi Road, Coimbatore",
    area: "2,600 sq.ft.",
    image: "/projects/site%20no%2027%20senthor%20Kkd/IMG-20240311-WA0007.webp",
    description: "Practical and elegant family home with covered car porch, spacious terrace pergola, and rainwater harvesting system.",
    highlights: ["Bank loan estimate sanctioned", "Full statutory documentation", "Complete milestone audit"],
  },
];

