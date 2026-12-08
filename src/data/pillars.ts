export interface GrowthPillar {
  number: string;
  id: string;
  title: string;
  summary: string;
  strategicThesis: string;
  capabilities: string[];
  executiveOutcome: string;
}

export const growthPillars: GrowthPillar[] = [
  {
    number: "01",
    id: "growth-strategy",
    title: "Growth Strategy",
    summary:
      "Market research, competitor intelligence, business positioning, customer journey and growth planning.",
    strategicThesis:
      "Growth is engineered, not improvised. Before allocating capital to channels, we establish market clarity, unit-economic alignment, and a defensible competitive position.",
    capabilities: [
      "Market & Category Intelligence",
      "Competitor Landscape Benchmarking",
      "Executive Brand & Value Positioning",
      "Full-Funnel Customer Journey Architecture",
      "Multi-Quarter Digital Growth Roadmaps",
    ],
    executiveOutcome:
      "Clear commercial priorities, disciplined resource allocation, and a unified strategic blueprint across leadership and execution teams.",
  },
  {
    number: "02",
    id: "demand-generation",
    title: "Demand Generation",
    summary:
      "Lead generation, content strategy, digital PR, LinkedIn marketing and audience development.",
    strategicThesis:
      "Ambitious B2B and high-consideration brands cannot rely on sporadic outreach. We architect predictable demand systems that educate decision-makers and build pipeline authority.",
    capabilities: [
      "B2B & Enterprise Lead Generation Systems",
      "Editorial Content & Thought Leadership Strategy",
      "Executive LinkedIn Positioning & Distribution",
      "Digital PR & Category Authority Placements",
      "Qualified Audience & Community Development",
    ],
    executiveOutcome:
      "Consistent inbound momentum, higher-intent commercial conversations, and stronger executive credibility across target buyer committees.",
  },
  {
    number: "03",
    id: "search-ai-visibility",
    title: "Search & AI Visibility",
    summary:
      "Technical SEO, organic growth, content authority, local SEO and AI search visibility.",
    strategicThesis:
      "Modern discovery happens across traditional search engines and generative AI answer systems simultaneously. We engineer structural authority so high-intent buyers find your brand first.",
    capabilities: [
      "Enterprise Technical SEO & Site Architecture",
      "Compounding Organic Growth Programmes",
      "Topical Authority & Semantic Content Ecosystems",
      "Regional & Multi-Location Local Search Visibility",
      "AI Search & Answer Engine Optimisation (GEO/AEO)",
    ],
    executiveOutcome:
      "Durable, compounding non-paid visibility across search and AI discovery interfaces, lowering long-term acquisition dependency.",
  },
  {
    number: "04",
    id: "performance-marketing",
    title: "Performance Marketing",
    summary:
      "Google Ads, Meta Ads, paid acquisition, conversion tracking, landing pages and conversion optimisation.",
    strategicThesis:
      "Paid media should operate like an investment portfolio—governed by clean attribution, rigorous experimentation, and high-converting digital touchpoints.",
    capabilities: [
      "High-Intent Search & Google Ads Architecture",
      "Precision Meta & Paid Social Acquisition",
      "Server-Side & Multi-Touch Conversion Tracking",
      "Dedicated High-Conversion Landing Architectures",
      "Continuous Conversion Rate Optimisation (CRO)",
    ],
    executiveOutcome:
      "Transparent capital efficiency, measurable pipeline attribution, and scalable acquisition velocity without wasted spend.",
  },
  {
    number: "05",
    id: "brand-digital-experience",
    title: "Brand & Digital Experience",
    summary:
      "Brand strategy, creative direction, social media, website development, UI/UX and digital experiences.",
    strategicThesis:
      "Your digital flagship is often your first boardroom impression. We design authoritative brand systems and bespoke web platforms that command trust from the first interaction.",
    capabilities: [
      "Corporate Brand Strategy & Narrative Systems",
      "Editorial Creative & Visual Direction",
      "Executive Social Media Brand Presence",
      "High-Performance Custom Website Development",
      "Conversion-Focused UI/UX & Digital Product Systems",
    ],
    executiveOutcome:
      "A cohesive, category-leading digital presence that elevates perceived enterprise value and converts executive attention into dialogue.",
  },
];
