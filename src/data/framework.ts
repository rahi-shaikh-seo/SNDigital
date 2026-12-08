export interface FrameworkStage {
  step: string;
  name: string;
  summary: string;
  focus: string;
  keyOutputs: string[];
}

export const growthFramework: FrameworkStage[] = [
  {
    step: "01",
    name: "Understand",
    summary:
      "Understand the business, market, audience and competitive environment.",
    focus:
      "Diagnostic immersion into commercial objectives, margin drivers, buyer psychology, and existing digital infrastructure.",
    keyOutputs: [
      "Commercial & Digital Audit",
      "Competitor & Category Intelligence",
      "Ideal Buyer & Decision-Maker Mapping",
    ],
  },
  {
    step: "02",
    name: "Strategise",
    summary: "Identify opportunities and develop a clear growth roadmap.",
    focus:
      "Translating market insights into prioritised growth levers, channel architecture, and measurable milestone frameworks.",
    keyOutputs: [
      "Integrated Growth Blueprint",
      "Channel & Resource Allocation Plan",
      "Measurement & KPI Architecture",
    ],
  },
  {
    step: "03",
    name: "Position",
    summary: "Build brand authority and a distinctive market position.",
    focus:
      "Refining strategic messaging, visual authority, and digital flagship experiences so your business commands category confidence.",
    keyOutputs: [
      "Brand Narrative & Messaging Matrix",
      "Digital Flagship & UI/UX Elevation",
      "Authority Content Foundation",
    ],
  },
  {
    step: "04",
    name: "Activate",
    summary: "Execute demand generation, search and performance campaigns.",
    focus:
      "Coordinated deployment across organic search, AI visibility, executive demand generation, and precision paid acquisition.",
    keyOutputs: [
      "Demand Generation & LinkedIn Systems",
      "Technical SEO & AI Visibility Rollout",
      "Performance Campaign & Landing Launch",
    ],
  },
  {
    step: "05",
    name: "Optimise",
    summary:
      "Analyse performance, improve conversion and maximise efficiency.",
    focus:
      "Disciplined attribution reviews, funnel friction elimination, and continuous conversion rate improvements grounded in real data.",
    keyOutputs: [
      "Attribution & Pipeline Telemetry",
      "Landing Page & Funnel CRO",
      "Capital Efficiency Rebalancing",
    ],
  },
  {
    step: "06",
    name: "Scale",
    summary: "Build repeatable systems for long-term business growth.",
    focus:
      "Institutionalising winning growth loops into durable, compounding revenue systems ready for new markets and product lines.",
    keyOutputs: [
      "Repeatable Acquisition Playbooks",
      "Multi-Market & Category Expansion",
      "Executive Growth Governance Cadence",
    ],
  },
];
