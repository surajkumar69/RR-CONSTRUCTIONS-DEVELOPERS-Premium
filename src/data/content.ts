export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "residential-construction",
    slug: "residential-construction",
    number: "01",
    title: "Residential Construction",
    tagline: "Homes, Villas & Multi-Storey Buildings",
    shortDescription:
      "End-to-end residential execution ranging from independent houses and luxury villas to apartments and multi-storey buildings.",
    fullDescription:
      "From site preparation and reinforced concrete structural framing to complete civil construction and architectural finishing, we deliver dependable residential builds tailored to Bangalore plots and urban lifestyles. Every stage is structured around clear drawings, durable materials, and clean workmanship.",
    image: "/images/service-construction.jpg",
    imageAlt:
      "Multi-storey residential building under active precision RCC construction in Bangalore (illustrative visual)",
    highlights: [
      "Independent house construction",
      "Luxury villa construction",
      "Duplex house construction",
      "Apartment construction",
      "Multi-storey residential buildings",
      "Turnkey construction projects",
      "Complete civil construction",
      "Structural construction and finishing",
    ],
    deliverables: [
      "Site excavation, foundation & RCC structural frame",
      "Precision blockwork, plastering & waterproofing",
      "Plumbing, electrical & concealed utility infrastructure",
      "Flooring, facade cladding, railings & exterior finishes",
      "Handover inspection across structural & finishing scopes",
    ],
  },
  {
    id: "real-estate-property-development",
    slug: "real-estate-property-development",
    number: "02",
    title: "Real Estate & Property Development",
    tagline: "Residential Layouts & Large-Scale Projects",
    shortDescription:
      "Planned residential property development, land & layout infrastructure, and end-to-end project consulting across Bangalore.",
    fullDescription:
      "Beyond individual residences, our development capabilities address land planning, residential layouts, infrastructure coordination, and complete residential project execution. We help landowners and stakeholders shape sustainable, well-planned developments built for long-term value.",
    image: "/images/service-land-development.jpg",
    imageAlt:
      "Aerial view of a planned residential layout and land development with wide avenues and landscaped park in Bangalore (illustrative visual)",
    highlights: [
      "Residential property development",
      "Land development",
      "Residential layout development",
      "Building and infrastructure development",
      "Development of residential projects",
      "End-to-end project planning and execution",
      "Property development consulting",
    ],
    deliverables: [
      "Site feasibility & development concept direction",
      "Layout planning with road, park & utility geometry",
      "Phased residential project planning & coordination",
      "Building envelope & infrastructure execution support",
      "Stakeholder consultation aligned to local site conditions",
    ],
  },
  {
    id: "architectural-design-planning",
    slug: "architectural-design-planning",
    number: "03",
    title: "Architectural Design & Planning",
    tagline: "Modern Elevations, 2D Plans & 3D Views",
    shortDescription:
      "Thoughtful architectural concepts, residential floor plans, structural planning, and photorealistic 2D/3D elevation designs.",
    fullDescription:
      "Every lasting structure begins with intelligent planning. We translate plot dimensions, orientation, ventilation, and lifestyle goals into well-proportioned architectural drawings, structural plans, and realistic 3D elevations so you can visualize your project with clarity before construction begins.",
    image: "/images/service-planning.jpg",
    imageAlt:
      "Architectural planning studio desk with 2D floor plans and 3D residential elevation renders (illustrative visual)",
    highlights: [
      "Modern architectural design",
      "Residential floor plans",
      "2D and 3D elevation designs",
      "Structural planning",
      "Space planning",
      "Customized home designs",
    ],
    deliverables: [
      "Plot measurement, daylighting & ventilation study",
      "Optimized 2D floor plans & spatial zoning",
      "Photorealistic 3D exterior elevation visualizations",
      "Structural & working drawing coordination",
      "Facade material, texture & lighting direction",
    ],
  },
  {
    id: "interior-design",
    slug: "interior-design",
    number: "04",
    title: "Interior Design",
    tagline: "Homes, Kitchens & Contemporary Offices",
    shortDescription:
      "Cohesive luxury interiors covering living rooms, bedrooms, modular kitchens, modern office spaces, and complete execution.",
    fullDescription:
      "Our interior design division extends architectural discipline indoors—crafting warm, uncluttered living rooms, calm bedrooms, ergonomic modular kitchens, and sharp office interiors. Every material, cabinet profile, and lighting layer is chosen for everyday comfort and lasting durability.",
    image: "/images/service-interiors.jpg",
    imageAlt:
      "Contemporary luxury open-plan living and dining interior in Bangalore with marble floors and navy accents (illustrative visual)",
    highlights: [
      "Luxury home interiors",
      "Modular kitchen",
      "Living room design",
      "Bedroom interiors",
      "Office interiors",
      "Complete interior execution",
    ],
    deliverables: [
      "Space planning, mood boards & material curation",
      "Living room feature walls, TV units & false ceilings",
      "Custom modular kitchens with quartz surfaces & hardware",
      "Wardrobes, bedroom paneling & lighting compositions",
      "Modern office workstations, partitions & site execution",
    ],
  },
  {
    id: "project-management",
    slug: "project-management",
    number: "05",
    title: "Project Management",
    tagline: "Planning, Supervision & Quality Monitoring",
    shortDescription:
      "Structured construction planning, site supervision, trade coordination, quality monitoring, and clear progress tracking.",
    fullDescription:
      "Complex residential and commercial developments require steady coordination on the ground. Our project management framework keeps drawings, site teams, materials, quality checks, and stage-wise progress aligned—reducing surprises and keeping stakeholders informed at every phase.",
    image: "/images/service-project-management.jpg",
    imageAlt:
      "Civil engineers reviewing blueprints and coordinating quality checks at a residential construction site in Bangalore (illustrative visual)",
    highlights: [
      "Construction project planning",
      "Site supervision",
      "Construction coordination",
      "Quality monitoring",
      "Project execution management",
      "Timely project progress tracking",
    ],
    deliverables: [
      "Stage-wise execution sequencing & site scheduling",
      "Dedicated on-site supervision & vendor coordination",
      "Material, curing & workmanship quality monitoring",
      "Issue resolution across civil, MEP & finishing trades",
      "Regular stakeholder walkthroughs & progress updates",
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "Residential Projects"
  | "Luxury Villas"
  | "Independent Houses"
  | "Apartment Developments"
  | "Commercial Developments"
  | "Interior Projects";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Residential Projects",
  "Luxury Villas",
  "Independent Houses",
  "Apartment Developments",
  "Commercial Developments",
  "Interior Projects",
];

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  scope: string;
  typology: string;
  statusLabel: string;
  summary: string;
  overview: string;
  designHighlights: string[];
  image: string;
  imageAlt: string;
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "urban-ridge-residences",
    slug: "urban-ridge-residences",
    title: "Integrated Residential Masterplan",
    category: "Residential Projects",
    location: "Bangalore, Karnataka (Sample Concept)",
    scope: "Masterplanning • Residential Development • Infrastructure",
    typology: "Gated Villas & Multi-Storey Towers",
    statusLabel: "Illustrative Concept",
    summary:
      "A contemporary mixed-scale residential enclave pairing multi-storey sky-garden towers with cantilevered private villas around a landscaped reflecting courtyard.",
    overview:
      "This illustrative architectural concept demonstrates large-scale residential development planning tailored for Bangalore's climate and urban growth corridors. Wide internal boulevards, shaded pedestrian promenades, terraced greenery, and disciplined massing unify high-rise residences and low-rise villa clusters into one cohesive community vision.",
    designHighlights: [
      "Balanced mix of multi-storey apartments and cantilevered villas",
      "Central landscaped courtyard with reflecting water feature",
      "Deep recessed balconies and lush planted facade ledges",
      "Coordinated internal roads, lighting, and green buffers",
    ],
    image: "/images/hero-development.jpg",
    imageAlt:
      "Twilight aerial-eye-level visualization of an integrated modern residential apartment and villa development in Bangalore",
    featured: true,
  },
  {
    id: "horamavu-signature-villa",
    slug: "horamavu-signature-villa",
    title: "Cantilevered Twilight Villa",
    category: "Luxury Villas",
    location: "North-East Bangalore (Sample Concept)",
    scope: "Architectural Design • Turnkey Villa Construction",
    typology: "Contemporary Luxury Villa",
    statusLabel: "Illustrative Concept",
    summary:
      "A sculpted luxury villa combining white architectural stucco, dark slate cantilevered planes, warm teak wood soffits, and floor-to-ceiling glazing opening onto private gardens.",
    overview:
      "Designed as an expressive modern luxury villa concept, this residence emphasizes bold horizontal geometry, deep shaded overhangs suited to Bangalore weather, and seamless indoor-outdoor living. Warm timber soffits soften crisp concrete lines while extensive glazing brings calm evening glow to the landscaped garden.",
    designHighlights: [
      "Dramatic cantilevered concrete volumes with slate cladding trim",
      "Warm teak wood soffit ceilings across balconies and terraces",
      "Floor-to-ceiling low-emissivity glazing with glass balustrades",
      "Integrated landscape lighting and reflecting entry court",
    ],
    image: "/images/hero-architecture.jpg",
    imageAlt:
      "Modern luxury cantilevered residential villa in Bangalore at twilight with warm interior glow",
    featured: true,
  },
  {
    id: "horamavu-duplex-residence",
    slug: "horamavu-duplex-residence",
    title: "Modern Duplex Residence",
    category: "Independent Houses",
    location: "Horamavu Area, Bangalore (Sample Concept)",
    scope: "2D/3D Planning • Independent House Construction",
    typology: "G+2 Independent Duplex House",
    statusLabel: "Illustrative Concept",
    summary:
      "A crisp three-level independent duplex combining white plaster massing, charcoal stone cladding, tempered glass railings, and a shaded steel terrace pergola.",
    overview:
      "Tailored for compact urban Bangalore plots, this illustrative independent house concept maximizes natural daylight, cross-ventilation, and privacy. A clean compound gate, natural granite driveway, planted balcony troughs, and a rooftop pergola terrace turn the entire footprint into comfortable family living space.",
    designHighlights: [
      "Efficient multi-floor planning suited to urban Bangalore plots",
      "Charcoal natural stone cladding paired with bright white stucco",
      "Shaded steel pergola terrace designed for outdoor gatherings",
      "Secure compound wall, teak entrance door & granite pavers",
    ],
    image: "/images/project-villa-horamavu.jpg",
    imageAlt:
      "Modern 3-floor independent duplex house concept with white plaster and dark stone cladding",
    featured: true,
  },
  {
    id: "skyline-boutique-apartments",
    slug: "skyline-boutique-apartments",
    title: "Timber-Louver Apartment Development",
    category: "Apartment Developments",
    location: "East Bangalore (Sample Concept)",
    scope: "Elevation Design • Multi-Storey Construction",
    typology: "G+3 Boutique Apartment Building",
    statusLabel: "Illustrative Concept",
    summary:
      "A refined multi-storey apartment development blending vertical timber privacy louvers, dark-trimmed cantilevered slabs, planted glass balconies, and warm recessed dusk lighting.",
    overview:
      "This apartment development visualization illustrates how mid-rise residential buildings in Bangalore can achieve architectural permanence and curb appeal. Vertical wooden screening provides natural sun shading and privacy, while continuous slab edges and trailing balcony greenery unify the urban facade.",
    designHighlights: [
      "Architectural vertical louvers for sun control and visual privacy",
      "Clean cantilevered floor plates framed in dark slate trim",
      "Planted glass balconies with integrated warm cove lighting",
      "Structured ground-level arrival, parking & boundary landscaping",
    ],
    image: "/images/project-luxury-residence.jpg",
    imageAlt:
      "Contemporary G+3 boutique apartment development elevation with wooden louvers and glass balconies",
    featured: true,
  },
  {
    id: "metro-commercial-plaza",
    slug: "metro-commercial-plaza",
    title: "Contemporary Commercial Plaza",
    category: "Commercial Developments",
    location: "Bangalore Corridor (Sample Concept)",
    scope: "Commercial Architecture • Development & Execution",
    typology: "Mid-Rise Commercial & Mixed-Use",
    statusLabel: "Illustrative Concept",
    summary:
      "A modern commercial and mixed-use development defined by crisp architectural concrete fins, full-height curtain glazing, dark steel mullions, and a landscaped granite plaza.",
    overview:
      "Positioned to showcase commercial and mixed-use development capability, this concept balances efficient floor-plate planning with a disciplined corporate facade. Vertical sun-shading fins articulate the glass envelope while the shaded entry plaza creates a welcoming civic edge along Bangalore's arterial roads.",
    designHighlights: [
      "High-visibility glazed facade framed by vertical concrete fins",
      "Charcoal grey steel mullions aligned to brand color discipline",
      "Accessible landscaped granite plaza with tropical planting",
      "Clean structural grid suited for offices and boutique retail",
    ],
    image: "/images/project-commercial-development.jpg",
    imageAlt:
      "Contemporary mid-rise commercial glass and concrete building development in Bangalore at dusk",
    featured: true,
  },
  {
    id: "greenfield-plotted-layout",
    slug: "greenfield-plotted-layout",
    title: "Planned Residential Layout",
    category: "Residential Projects",
    location: "North Bangalore Outskirts (Sample Concept)",
    scope: "Land Development • Layout & Infrastructure",
    typology: "Plotted Residential Community",
    statusLabel: "Illustrative Concept",
    summary:
      "A thoughtfully organized plotted residential layout featuring wide tree-lined avenues, granite walkways, underground utility readiness, and a landscaped central park.",
    overview:
      "Demonstrating land and layout development standards, this aerial concept prioritizes orderly plot geometry, durable road and footpath infrastructure, and generous shared green space. A central community park with walking loops and shaded seating forms the social anchor of the neighborhood.",
    designHighlights: [
      "Wide asphalt boulevards with granite-paved pedestrian sidewalks",
      "Cleanly demarcated residential villa plots with boundary walls",
      "Landscaped central park with shaded pavilions and walking tracks",
      "Planned street lighting and organized utility corridors",
    ],
    image: "/images/service-land-development.jpg",
    imageAlt:
      "Aerial golden-hour view of a planned residential layout with tree-lined roads and central park in Bangalore",
    featured: false,
  },
  {
    id: "minimalist-courtyard-home",
    slug: "minimalist-courtyard-home",
    title: "Minimalist Courtyard House",
    category: "Independent Houses",
    location: "East Bangalore (Sample Concept)",
    scope: "Architectural Planning • Civil Construction",
    typology: "Modern Independent Residence",
    statusLabel: "Illustrative Concept",
    summary:
      "An understated independent home anchored by a dramatic double-height corner glaze, slate-and-white geometric volumes, and a textured natural stone compound wall.",
    overview:
      "Crafted around calm proportion and natural materials, this independent house concept uses a double-height corner window to draw golden evening warmth outward and flood the living area with daylight. Clean structural reveals and low-maintenance stone boundaries reinforce timeless urban elegance.",
    designHighlights: [
      "Signature double-height glazed corner anchoring the facade",
      "Bold contrast between white plaster and slate charcoal volumes",
      "Textured stone boundary wall with horizontal slat metal gate",
      "Layered landscape uplighting along tropical perimeter shrubs",
    ],
    image: "/images/project-contemporary-house.jpg",
    imageAlt:
      "Minimalist contemporary independent house at blue hour with glowing double-height corner glass window",
    featured: false,
  },
  {
    id: "walnut-marble-living",
    slug: "walnut-marble-living",
    title: "Contemporary Living Lounge",
    category: "Interior Projects",
    location: "Horamavu Area, Bangalore (Sample Concept)",
    scope: "Living Room Interiors • Lighting • Finishes",
    typology: "Residential Interior Design",
    statusLabel: "Illustrative Concept",
    summary:
      "A spacious living lounge combining light grey Italian marble, bookmatched marble and fluted walnut TV paneling, layered cove ceilings, and deep navy upholstery accents.",
    overview:
      "This interior visualization reflects a composed, enduring approach to contemporary Indian living spaces. Fluted walnut millwork adds tactile warmth against polished stone, while concealed warm cove illumination and generous sheer curtains maintain a calm, airy atmosphere from morning to evening.",
    designHighlights: [
      "Bookmatched white marble feature wall framed in fluted walnut",
      "Suspended low-profile TV console with subtle brass inlay trim",
      "Light grey Italian marble flooring for seamless spaciousness",
      "Layered false ceiling with recessed warm architectural lighting",
    ],
    image: "/images/project-living-room.jpg",
    imageAlt:
      "Modern Indian living room interior with marble floor, fluted walnut TV wall, and deep navy accents",
    featured: true,
  },
  {
    id: "navy-island-kitchen",
    slug: "navy-island-kitchen",
    title: "Matte Handleless Modular Kitchen",
    category: "Interior Projects",
    location: "Kalkere Area, Bangalore (Sample Concept)",
    scope: "Modular Kitchen • Storage & Lighting",
    typology: "Custom Residential Kitchen",
    statusLabel: "Illustrative Concept",
    summary:
      "A symmetrical handleless modular kitchen uniting matte white wall units, slate grey lower cabinets, a deep navy breakfast island, white quartz counters, and built-in appliances.",
    overview:
      "Engineered for both refined aesthetics and everyday Indian cooking practicality, this kitchen layout pairs clean handleless cabinetry with durable quartz worktops, a tall appliance tower, and generous natural light from a full-height side window.",
    designHighlights: [
      "Handleless matte white upper and dark slate lower cabinetry",
      "Waterfall white quartz island anchored in deep navy blue",
      "Integrated oven, microwave & stainless steel chimney recess",
      "Warm under-cabinet LED task lighting across prep zones",
    ],
    image: "/images/project-modular-kitchen.jpg",
    imageAlt:
      "Contemporary Indian modular kitchen with matte white cabinets, dark grey units, and navy breakfast island",
    featured: false,
  },
  {
    id: "open-plan-dining-suite",
    slug: "open-plan-dining-suite",
    title: "Open-Plan Living & Dining Suite",
    category: "Interior Projects",
    location: "Kalyan Nagar Area, Bangalore (Sample Concept)",
    scope: "Complete Home Interiors • Execution",
    typology: "Full Residence Interior Concept",
    statusLabel: "Illustrative Concept",
    summary:
      "A connected living and dining interior framed by tall balcony glazing, fluted timber columns, marble floors, sculptural brass lighting, and cohesive navy-and-grey soft furnishings.",
    overview:
      "Designed to showcase complete turnkey interior execution, this open-plan suite flows effortlessly between formal seating, dining, and tropical balcony views. Consistent wall paneling, aligned ceiling coves, and restrained material tones unify the entire residence.",
    designHighlights: [
      "Seamless open-plan flow linking living, dining & balcony",
      "Fluted walnut architectural paneling anchoring transition walls",
      "Sculptural glass-and-brass pendant lighting over dining zone",
      "Cohesive palette of white, light grey stone, timber & navy",
    ],
    image: "/images/service-interiors.jpg",
    imageAlt:
      "Open-plan contemporary living and dining interior in Bangalore with marble flooring and navy accents",
    featured: false,
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Quality Construction",
    description:
      "Disciplined structural execution, well-specified materials, and systematic site supervision built for enduring residential and commercial performance.",
  },
  {
    number: "02",
    title: "Modern Architectural Designs",
    description:
      "Clean contemporary elevations, smart spatial geometry, and practical layouts shaped for Bangalore's climate, plot dimensions, and daylighting.",
  },
  {
    number: "03",
    title: "Professional Project Planning",
    description:
      "Structured 2D floor plans, 3D elevation previews, and organized stage-wise workflows so every decision is clear before execution begins.",
  },
  {
    number: "04",
    title: "Attention to Detail",
    description:
      "Precision across masonry lines, waterproofing, electrical alignment, joinery, facade finishes, and interior lighting compositions.",
  },
  {
    number: "05",
    title: "Reliable Construction Solutions",
    description:
      "Straightforward guidance and practical engineering tailored to independent houses, villas, apartments, layouts, and property developments.",
  },
  {
    number: "06",
    title: "Customer-Focused Approach",
    description:
      "Responsive communication—especially over WhatsApp—keeping homeowners and project stakeholders informed and confident at every milestone.",
  },
  {
    number: "07",
    title: "Complete Project Coordination",
    description:
      "Unified oversight connecting architecture, structural work, civil construction, site management, and interior execution under one coordinated vision.",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Consultation & Site Review",
    description:
      "We discuss your land, residential or commercial vision, functional priorities, and scope expectations via WhatsApp or a site visit in Bangalore.",
  },
  {
    step: "02",
    title: "Concept, Planning & 3D Design",
    description:
      "Preparation of tailored 2D floor plans, structural layout coordination, and photorealistic 3D elevations for informed decision-making.",
  },
  {
    step: "03",
    title: "Structural & Civil Execution",
    description:
      "Disciplined site execution covering excavation, RCC framework, blockwork, curing, waterproofing, plumbing, and electrical infrastructure.",
  },
  {
    step: "04",
    title: "Finishing & Interior Integration",
    description:
      "Coordinated facade detailing, flooring, modular kitchens, wardrobes, false ceilings, lighting, and interior spaces.",
  },
  {
    step: "05",
    title: "Quality Review & Handover",
    description:
      "Comprehensive final inspection of structural finishes, fixtures, and details prior to formal project handover.",
  },
];

export interface LoanServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  bestFor: string;
}

export const LOAN_SERVICES: LoanServiceItem[] = [
  {
    id: "fresh-home-loan",
    number: "01",
    title: "Fresh Home Loan",
    description:
      "Assistance with financing for purchasing or constructing a new home.",
    bestFor: "New residential purchase or build",
  },
  {
    id: "composite-loan",
    number: "02",
    title: "Composite Loan",
    description:
      "Financing assistance for land purchase and house construction.",
    bestFor: "Plot acquisition & construction together",
  },
  {
    id: "mortgage-loan",
    number: "03",
    title: "Mortgage Loan",
    description: "Loan assistance against eligible property.",
    bestFor: "Eligible residential or commercial assets",
  },
  {
    id: "property-loan",
    number: "04",
    title: "Property Loan",
    description:
      "Financing solutions for eligible property-related requirements.",
    bestFor: "Property expansion & related needs",
  },
  {
    id: "home-construction-loan",
    number: "05",
    title: "Home Construction Loan",
    description:
      "Assistance with financing residential construction projects.",
    bestFor: "Stage-wise build & development funding",
  },
];

export const FINANCIAL_INSTITUTIONS = [
  {
    name: "CanFin Homes",
    type: "Housing Finance Option",
    monogram: "CF",
  },
  {
    name: "LIC Housing Finance",
    type: "Housing Finance Option",
    monogram: "LH",
  },
  {
    name: "Bajaj Finserv",
    type: "Financial Institution Option",
    monogram: "BF",
  },
  {
    name: "Nationalized Banks",
    type: "Public Sector Banking Options",
    monogram: "NB",
  },
] as const;
