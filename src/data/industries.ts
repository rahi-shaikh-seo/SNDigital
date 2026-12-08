export interface IndustrySector {
  code: string;
  name: string;
  headline: string;
  context: string;
  strategicFocus: string[];
}

export const targetIndustries: IndustrySector[] = [
  {
    code: "IND-01",
    name: "B2B & Professional Services",
    headline: "Authority-driven pipeline for complex, high-value advisory and enterprise sales.",
    context:
      "Consulting firms, legal and financial practices, and B2B service leaders rely on trust, intellectual credibility, and multi-stakeholder consensus.",
    strategicFocus: [
      "Executive LinkedIn & thought leadership ecosystems",
      "Account-oriented demand generation & inbound capture",
      "High-authority digital presence reflecting advisory calibre",
    ],
  },
  {
    code: "IND-02",
    name: "Healthcare & Medical Groups",
    headline: "Patient trust, specialist visibility, and compliant digital growth across care networks.",
    context:
      "Hospitals, multi-specialty clinics, and healthcare networks require authoritative clinical credibility alongside frictionless patient discovery.",
    strategicFocus: [
      "Local & specialty search + AI answer visibility",
      "High-trust institutional branding & patient journeys",
      "Measurable appointment & enquiry conversion systems",
    ],
  },
  {
    code: "IND-03",
    name: "Real Estate & Infrastructure",
    headline: "Architectural positioning and qualified buyer acquisition for premier developments.",
    context:
      "Commercial developers, luxury residential projects, and infrastructure enterprises demand sophisticated storytelling and disciplined lead qualification.",
    strategicFocus: [
      "High-intent performance acquisition & buyer qualification",
      "Editorial project microsites & digital experience design",
      "Regional and NRI investor demand generation",
    ],
  },
  {
    code: "IND-04",
    name: "Manufacturing & Industrial Businesses",
    headline: "Digital transformation and domestic-to-global B2B buyer discovery.",
    context:
      "Gujarat and India's industrial leaders are modernising how institutional buyers, distributors, and international procurement teams evaluate partners.",
    strategicFocus: [
      "Enterprise digital flagship & technical specification portals",
      "Global & domestic B2B search visibility",
      "Structured distributor and OEM enquiry generation",
    ],
  },
  {
    code: "IND-05",
    name: "Education & Institutions",
    headline: "Institutional reputation building and sustained enrolment demand.",
    context:
      "Universities, executive education programmes, and leading institutions compete on academic stature, clarity of outcomes, and parent/student trust.",
    strategicFocus: [
      "Brand authority & institutional storytelling",
      "Search & organic visibility across academic programmes",
      "Conversion-optimised admissions funnel architecture",
    ],
  },
  {
    code: "IND-06",
    name: "SaaS & Technology",
    headline: "Category narrative, product-led search demand, and scalable acquisition economics.",
    context:
      "Technology ventures and B2B SaaS platforms need sharp positioning, technical SEO moats, and disciplined CAC-to-LTV performance systems.",
    strategicFocus: [
      "Category positioning & product narrative design",
      "Technical SEO, AI visibility & comparison capture",
      "Full-funnel paid demand & demo conversion optimisation",
    ],
  },
  {
    code: "IND-07",
    name: "D2C & E-commerce",
    headline: "Brand equity paired with profitable, retention-aware customer acquisition.",
    context:
      "Ambitious consumer brands must rise above discount-driven noise by pairing distinctive brand positioning with disciplined unit-economic scaling.",
    strategicFocus: [
      "Distinctive creative direction & flagship storefront UX",
      "Full-funnel Meta & Google performance architecture",
      "Conversion rate optimisation & organic search capture",
    ],
  },
  {
    code: "IND-08",
    name: "Hospitality & Luxury Brands",
    headline: "Editorial restraint, sensory storytelling, and direct high-value bookings.",
    context:
      "Luxury hotels, design houses, and aspirational lifestyle brands require refined visual craft that protects brand equity while driving direct demand.",
    strategicFocus: [
      "Luxury editorial brand & digital experience design",
      "Direct booking & private enquiry funnel optimisation",
      "High-intent search & curated digital PR visibility",
    ],
  },
];
