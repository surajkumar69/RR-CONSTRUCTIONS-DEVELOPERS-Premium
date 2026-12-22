export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "house-design-planning",
    slug: "house-design-planning",
    number: "01",
    title: "House Design & Planning",
    shortDescription:
      "Thoughtful architectural layouts balancing natural light, ventilation, Vaastu sensibility, and efficient spatial flow for Bangalore plots.",
    fullDescription:
      "Every enduring residence starts with a disciplined plan. Our architectural planning process translates your plot dimensions, family lifestyle, and long-term vision into clear 2D floor plans, structural coordination drawings, and realistic 3D exterior elevations before construction begins.",
    image: "/images/service-planning.jpg",
    imageAlt:
      "Architectural desk with residential 2D floor plans, blueprints, and 3D modern house elevation",
    highlights: [
      "Modern architectural designs",
      "Residential floor plans",
      "Custom home planning",
      "2D and 3D house designs",
    ],
    deliverables: [
      "Site measurement & orientation review",
      "Optimized 2D floor plans with space utilization",
      "Photorealistic 3D exterior elevation views",
      "Structural & working drawing coordination",
      "Material, facade & lighting direction",
    ],
  },
  {
    id: "house-construction",
    slug: "house-construction",
    number: "02",
    title: "House Construction",
    shortDescription:
      "End-to-end residential execution built with quality materials, disciplined site supervision, and dependable engineering standards.",
    fullDescription:
      "From excavation and reinforced concrete framing to precision masonry, waterproofing, electrical, plumbing, and exterior finishing, we deliver complete residential construction solutions across Horamavu and Bangalore with clarity at every milestone.",
    image: "/images/service-construction.jpg",
    imageAlt:
      "Modern independent house under precision RCC construction in Bangalore under clear sky",
    highlights: [
      "Residential construction",
      "Independent house construction",
      "Modern home construction",
      "Complete construction solutions",
    ],
    deliverables: [
      "Foundation, RCC framework & structural engineering",
      "Precision blockwork, plastering & waterproofing",
      "Plumbing, electrical & concealed utility routing",
      "Flooring, facade cladding, railings & exterior paint",
      "Regular site progress updates & quality checks",
    ],
  },
  {
    id: "interior-design",
    slug: "interior-design",
    number: "03",
    title: "Interior Design",
    shortDescription:
      "Refined contemporary interiors crafted for everyday warmth, smart storage, balanced lighting, and cohesive home finishes.",
    fullDescription:
      "Our interior design work completes the architectural story inside your home. We craft bespoke living rooms, restful bedrooms, ergonomic modular kitchens, and cohesive whole-home interiors tailored to your taste, functionality needs, and maintenance preferences.",
    image: "/images/service-interiors.jpg",
    imageAlt:
      "Contemporary luxury Bangalore open-plan living and dining interior with Italian marble and navy accents",
    highlights: [
      "Living room interiors",
      "Bedroom interiors",
      "Modular kitchen designs",
      "Complete home interiors",
    ],
    deliverables: [
      "Living room feature walls, TV units & false ceilings",
      "Custom modular kitchens with quartz countertops",
      "Floor-to-ceiling wardrobes & bedroom styling",
      "Warm cove, pendant & architectural lighting layouts",
      "End-to-end material selection & site finishing",
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "Independent Houses"
  | "Residential Buildings"
  | "Interiors"
  | "Modular Kitchens";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Independent Houses",
  "Residential Buildings",
  "Interiors",
  "Modular Kitchens",
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  scope: string;
  summary: string;
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "horamavu-duplex-villa",
    title: "Modern Duplex Residence",
    category: "Independent Houses",
    location: "Horamavu, Bangalore",
    scope: "Architecture • Turnkey Construction",
    summary:
      "A three-level independent residence featuring crisp white plaster volumes, dark charcoal stone cladding, tempered glass balustrades, and a pergola terrace built for Bangalore mornings.",
    image: "/images/project-villa-horamavu.jpg",
    imageAlt:
      "Modern 3-floor independent duplex house in Horamavu Bangalore with white facade and dark stone cladding",
    featured: true,
  },
  {
    id: "contemporary-corner-residence",
    title: "Minimalist Courtyard House",
    category: "Independent Houses",
    location: "East Bangalore",
    scope: "2D/3D Planning • Construction",
    summary:
      "A contemporary independent home anchored by a warmly lit double-height corner glaze, slate architectural framing, and a textured natural stone compound wall.",
    image: "/images/project-contemporary-house.jpg",
    imageAlt:
      "Minimalist contemporary independent Indian house exterior at blue hour dusk with glowing corner glass window",
    featured: true,
  },
  {
    id: "boutique-residential-building",
    title: "Urban Boutique Apartments",
    category: "Residential Buildings",
    location: "North-East Bangalore",
    scope: "Elevation Design • Construction",
    summary:
      "A G+3 residential development combining vertical timber louvers, cantilevered concrete slabs, glass balcony railings, and warm dusk architectural lighting.",
    image: "/images/project-luxury-residence.jpg",
    imageAlt:
      "Contemporary luxury G+3 boutique residential building elevation in Bangalore with wooden louvers and glass balconies",
    featured: true,
  },
  {
    id: "contemporary-living-room",
    title: "Contemporary Living Lounge",
    category: "Interiors",
    location: "Horamavu, Bangalore",
    scope: "Living Room Interiors • Lighting",
    summary:
      "An airy modern living room finished in light grey Italian marble, fluted walnut TV paneling, layered cove lighting, and calm slate-and-navy upholstery accents.",
    image: "/images/project-living-room.jpg",
    imageAlt:
      "Modern Indian living room interior with marble flooring, fluted walnut TV unit, and navy blue accents",
    featured: true,
  },
  {
    id: "modern-modular-kitchen",
    title: "Matte Handleless Kitchen",
    category: "Modular Kitchens",
    location: "Kalkere, Bangalore",
    scope: "Modular Kitchen • Storage Design",
    summary:
      "A clean handleless Indian modular kitchen pairing matte white upper cabinets, slate lower units, a deep navy breakfast island base, quartz counters, and integrated LED lighting.",
    image: "/images/project-modular-kitchen.jpg",
    imageAlt:
      "Contemporary Indian modular kitchen with matte white cabinets, dark grey base units, and navy breakfast island",
    featured: true,
  },
  {
    id: "open-plan-dining-lounge",
    title: "Open-Plan Living & Dining",
    category: "Interiors",
    location: "Kalyan Nagar, Bangalore",
    scope: "Complete Home Interiors • Finishes",
    summary:
      "A cohesive open-plan living and dining interior crafted with polished light grey Italian marble, fluted walnut wall paneling, sculptural pendant lighting, and a sunlit balcony retreat.",
    image: "/images/service-interiors.jpg",
    imageAlt:
      "Contemporary open-plan living and dining interior in Bangalore with marble flooring, fluted walnut paneling, and navy sofa accents",
    featured: true,
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Integrated Design & Build",
    description:
      "Seamless coordination between architectural planning, structural construction, and home interiors under one responsible team.",
  },
  {
    number: "02",
    title: "Uncompromising Material Quality",
    description:
      "Carefully specified concrete grades, steel, masonry, waterproofing systems, and interior hardware chosen for decades of durability.",
  },
  {
    number: "03",
    title: "Transparent Planning",
    description:
      "Clear stage-wise drawings, honest communication, and documented scope decisions so you always know what is being built.",
  },
  {
    number: "04",
    title: "Bangalore Plot Expertise",
    description:
      "Practical knowledge of Horamavu and Bangalore residential plots, setbacks, ventilation, daylighting, and urban facade design.",
  },
  {
    number: "05",
    title: "Dedicated Site Supervision",
    description:
      "Consistent engineering oversight at every stage—from excavation and bar bending to plastering, curing, and final paint.",
  },
  {
    number: "06",
    title: "Refined Finishing Standards",
    description:
      "Sharp tile alignments, clean electrical geometry, smooth wall finishes, and custom interiors that feel crafted rather than rushed.",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Consultation & Site Study",
    description:
      "We discuss your plot, lifestyle requirements, timeline, and vision over WhatsApp or an on-site visit in Bangalore.",
  },
  {
    step: "02",
    title: "Planning & 3D Design",
    description:
      "Creation of tailored 2D residential floor plans, structural layout coordination, and realistic 3D elevation previews.",
  },
  {
    step: "03",
    title: "Structural Construction",
    description:
      "Disciplined foundation, RCC framework, blockwork, curing, plumbing, and electrical execution with regular quality checks.",
  },
  {
    step: "04",
    title: "Interiors & Finishing",
    description:
      "Precision flooring, modular kitchen installation, wardrobes, false ceilings, lighting, painting, and exterior detailing.",
  },
  {
    step: "05",
    title: "Quality Inspection & Handover",
    description:
      "Thorough final walkthrough of every room, fixture, and finish before handing over the keys to your completed home.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "From our initial 2D floor plan revisions to the final facade finish, the team kept every stage clear and well-supervised. Seeing the house match the 3D design gave our family complete confidence.",
    name: "Ramesh K.",
    location: "Horamavu, Bangalore",
    project: "Independent Duplex Residence",
  },
  {
    quote:
      "What stood out most was their attention to practical space and finish quality. Our living room, false ceiling, and modular kitchen feel cohesive, bright, and genuinely built for daily family use.",
    name: "Priya & Santosh N.",
    location: "Kalkere, Bangalore",
    project: "Full Home Interiors & Kitchen",
  },
  {
    quote:
      "Managing a residential build while working full-time can be stressful, but RR Constructions & Developers gave us steady updates and clean workmanship throughout the entire construction cycle.",
    name: "Mahesh V.",
    location: "Kalyan Nagar, Bangalore",
    project: "Residential Construction",
  },
];
