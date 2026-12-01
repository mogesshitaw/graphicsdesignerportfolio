import { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "brand-identity",
    slug: "brand-identity",
    title: "Brand Identity Design",
    subtitle: "Cohesive visual systems that make brands unforgettable.",
    description:
      "Comprehensive branding packages including logo systems, brand guidelines, color palettes, typography styling, and corporate asset styling to build a memorable brand presence.",
    iconName: "Palette",
    deliverables: [
      "Brand Guidelines Book (PDF)",
      "Primary & Secondary Logo Marks",
      "Curated Typography System",
      "Brand Color Palette & Swatches",
      "Pattern & Graphic Elements",
      "Ready-to-use Digital & Vector Assets"
    ],
    processSteps: [
      "Brand Discovery & Market Analysis",
      "Moodboard & Creative Direction",
      "Concept Exploration & Feedback",
      "Identity System Harmonization",
      "Final Guideline & Asset Delivery"
    ],
    featured: true,
  },
  {
    id: "logo-design",
    slug: "logo-design",
    title: "Logo Design",
    subtitle: "Distinguished, iconic symbols engineered for impact.",
    description:
      "Crafting memorable, timeless, and scalable logos that capture the soul of your company across digital screens, signage, apparel, and print media.",
    iconName: "Sparkles",
    deliverables: [
      "Vector Master Files (AI, EPS, SVG)",
      "High-Resolution PNGs (Transparent)",
      "Dark & Light Color Variations",
      "Favicon & App Icon Formats",
      "Full Commercial Copyright Transfer"
    ],
    processSteps: [
      "Briefing & Brand Core Clarification",
      "Sketching & Silhouette Drafting",
      "Vectorization & Geometry Balancing",
      "Refinement Cycles & Revisions",
      "Multi-format Master Export"
    ],
    featured: true,
  },
  {
    id: "social-media-design",
    slug: "social-media-design",
    title: "Social Media Design",
    subtitle: "Scroll-stopping graphics that elevate brand authority.",
    description:
      "High-converting visual templates, carousel storytelling graphics, event promos, and promotional banners tailored for Instagram, LinkedIn, Facebook, and YouTube.",
    iconName: "Share2",
    deliverables: [
      "Instagram Feed & Story Templates",
      "Multi-slide Educational Carousels",
      "Header Banners for LinkedIn & Twitter",
      "Campaign Launch Graphics",
      "Editable Source Files (Figma / PSD)"
    ],
    processSteps: [
      "Audience & Platform Research",
      "Layout & Visual Grid Templating",
      "Graphic Creation & Typography Focus",
      "Client Approval & Iteration",
      "Optimized Export for All Platforms"
    ],
    featured: true,
  },
  {
    id: "poster-flyer-design",
    slug: "poster-flyer-design",
    title: "Poster & Flyer Design",
    subtitle: "Compelling layouts that demand attention and spark action.",
    description:
      "Striking event posters, corporate conference flyers, nightclub & festival promos, and retail promotional handouts crafted with editorial visual hierarchy.",
    iconName: "Layers",
    deliverables: [
      "Print-ready CMYK PDFs (300 DPI)",
      "Bleed & Crop Mark Alignments",
      "Digital Web & Social Formats (RGB)",
      "Layered Photoshop & Illustrator Files"
    ],
    processSteps: [
      "Message Hierarchy Planning",
      "Layout Composition & Art Direction",
      "Color Tuning & Visual Balancing",
      "Print Preparation & Proofing"
    ],
    featured: true,
  },
  {
    id: "business-card-design",
    slug: "business-card-design",
    title: "Business Card Design",
    subtitle: "Tangible professional impressions that open doors.",
    description:
      "Luxury, modern, and minimalist business card designs tailored with special print finishes (embossing, foil stamping, spot UV, letterpress, rounded corners).",
    iconName: "CreditCard",
    deliverables: [
      "Dual-sided Layout Architecture",
      "Print-ready Bleed PDF Files",
      "Finishing Mask Layers (Foil/UV)",
      "QR Code Integration Options"
    ],
    processSteps: [
      "Information Hierarchy Organization",
      "Paper Stock & Finish Consultation",
      "Design Drafting & Alignment",
      "Print Specs Validation"
    ],
    featured: false,
  },
  {
    id: "banner-billboard-design",
    slug: "banner-billboard-design",
    title: "Banner & Billboard Design",
    subtitle: "High-visibility large-format graphics engineered for distance readability.",
    description:
      "Outdoor billboards, roadside hoardings, rollup pull-up banners, trade show backdrops, and storefront window graphics engineered with bold contrast and legible typography.",
    iconName: "Maximize2",
    deliverables: [
      "Large-scale High-DPI Vector Files",
      "Color-accurate CMYK Print Exports",
      "Roll-up & Stand Hardware Specs",
      "Realistic 3D Context Mockups"
    ],
    processSteps: [
      "Site Distance & Visibility Calculation",
      "Message Condensation & Bold Layout",
      "Large-scale Asset Sourcing",
      "Pre-press Specification Sign-off"
    ],
    featured: false,
  },
  {
    id: "packaging-design",
    slug: "packaging-design",
    title: "Packaging Design",
    subtitle: "Shelf-dominating product presentation that drives purchasing decisions.",
    description:
      "Custom product boxes, pouches, beverage labels, cosmetic bottles, and unboxing collateral designed with precision dielines and premium aesthetics.",
    iconName: "Package",
    deliverables: [
      "Production-ready Dieline Artworks",
      "3D Photorealistic Render Mockups",
      "Ingredient & Barcode Precision Layout",
      "Print Material & Finish Guidance"
    ],
    processSteps: [
      "Dieline Measurement & Sizing",
      "Concept Sketches & 3D Prototyping",
      "Regulatory & Copy Integration",
      "Printer Liaison & File Handover"
    ],
    featured: true,
  },
  {
    id: "t-shirt-design",
    slug: "t-shirt-design",
    title: "T-shirt & Merchandise Design",
    subtitle: "Wearable art and lifestyle graphics that fans are proud to sport.",
    description:
      "Custom vector illustrations, streetwear typography, band merchandise, event apparel, and brand clothing graphics separated for screen printing and direct-to-garment (DTG).",
    iconName: "Shirt",
    deliverables: [
      "High-res Transparent PNG Graphics",
      "Color Separated Vector Master Files",
      "Apparel Mockups for Lookbooks/Store",
      "Pantone Color Matching Codes"
    ],
    processSteps: [
      "Style & Demographic Research",
      "Hand/Vector Sketching & Inking",
      "Color Reduction for Textile Print",
      "Mockup Generation & Testing"
    ],
    featured: false,
  },
  {
    id: "print-design",
    slug: "print-design",
    title: "Editorial & Print Design",
    subtitle: "Magazines, annual reports, brochures, and corporate publications.",
    description:
      "Multi-page publications, corporate brochures, menus, catalogs, and sales collateral designed with sophisticated grid systems and typographic precision.",
    iconName: "BookOpen",
    deliverables: [
      "InDesign Package with Linked Assets",
      "Interactive Digital PDF with Bookmarks",
      "Press-ready CMYK PDF with Bleeds",
      "Style Guides & Master Page Sheets"
    ],
    processSteps: [
      "Grid & Baseline Matrix Setup",
      "Content Flow & Typography Hierarchy",
      "Photo Retouching & Asset Placement",
      "Pagination & Pre-flight Inspection"
    ],
    featured: true,
  },
];
