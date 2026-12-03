// Verified against https://www.yoona.ai/pricing on 3 December 2026.
// Annual prices use the source's data-yearly amounts, without recalculating discounts.
// Enterprise's inherited "Studio+" tier name is preserved as published.
export const pricingPlans = [
  {
    id: "basic",
    name: "Basic",
    price: { monthly: "34.95", yearly: "374.95" },
    description:
      "AI support for independent designers, from concepts to daily iterations.",
    features: [
      "100 product generations / month",
      "Create & Edit tools",
      "Personal asset library",
      "Yoona Academy tutorials",
      "Private designs",
    ],
    credits: "Buy extra product generation credits as needed.",
    terms: "3-day free trial. Cancel anytime.",
    action: "Try for free",
    href: "https://design.yoona.ai/",
    featured: false,
  },
  {
    id: "basic-plus",
    name: "Basic+",
    price: { monthly: "64.95", yearly: "695.95" },
    description:
      "Double the credits for higher-volume experimentation, at better value than separate credit purchases.",
    features: ["Everything in Basic", "200 product generations / month"],
    credits: "Buy extra product generation credits as needed.",
    terms: "Cancel anytime.",
    action: "Try for free",
    href: "https://design.yoona.ai/",
    featured: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: { monthly: "369.95", yearly: "3954.95" },
    description:
      "Studio try-ons, team controls and AI trend scoring for faster design decisions.",
    features: [
      "Everything in Basic+",
      "500 product & on-model generations / month",
      "Up to 3 users",
      "Team & permission management",
      "Trend Confidence AI Assistant & Product Trend Fit Analysis",
      "9 trend reports / month",
    ],
    credits: "Buy extra product generation credits as needed.",
    terms: "Cancel anytime.",
    action: "Try for free",
    href: "https://design.yoona.ai/",
    featured: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    description:
      "Turn business data into designs and automate fashion workflows.",
    features: [
      "Everything in Studio+",
      "Unlimited team access",
      "Unlimited on-model generations",
      "Sales Confidence Algorithm",
      "3D workflow integration",
      "Custom API integrations (PLM, ERP, DAM)",
      "Multi-Agent Automation (MAS)",
      "Dedicated customer success manager",
      "In-person AI workshops & consulting",
      "Tailored brand, trend & market insights",
      "Detailed competitor analysis",
      "Data Echo Rendering",
      "Single sign-on (SSO)",
      "White-label branding",
      "Custom SLA",
      "Batch processing",
    ],
    credits: null,
    terms: null,
    action: "Book a demo",
    href: "https://www.yoona.ai/get-a-demo-yoona",
    featured: false,
  },
] as const;

export const pricingWorkflow = [
  {
    title: "Connect your insights",
    description:
      "Bring trend, competitor and brand intelligence together to guide design.",
  },
  {
    title: "Create with context",
    description:
      "Generate category-specific concepts from moodboards and market signals.",
  },
  {
    title: "Integrate your systems",
    description:
      "Request PLM, ERP and asset-platform integrations for live synchronization.",
  },
  {
    title: "Automate iterations",
    description:
      "Produce suggestions and variations with fewer repetitive tasks.",
  },
  {
    title: "Learn from visuals",
    description:
      "Generate visuals from brand and trend data, then analyze shapes, palettes and categories.",
  },
  {
    title: "Build sales confidence",
    description:
      "Assess designs against market trends to support commercial decisions.",
  },
] as const;
