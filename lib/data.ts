/**
 * Single source of truth for all portfolio content.
 * Keeping copy here keeps section components presentational + reusable.
 */

export const profile = {
  name: "Nad Oun",
  title: "Senior Shopify Full-Stack Developer",
  location: "Cannes, France",
  availability: "Open to fully remote opportunities worldwide",
  email: "nad.shopify@proton.me",
  github: "https://github.com/NadOun",
  githubLabel: "github.com/NadOun",
  linkedin: "https://linkedin.com/in/NadOun",
  linkedinLabel: "linkedin.com/in/NadOun",
  tagline: "I build Shopify experiences that generate millions in revenue.",
  intro:
    "For seven years I've shipped high-conversion commerce — from Liquid theme surgery to fully headless Hydrogen storefronts on Oxygen. I lead Shopify Plus builds where performance, revenue and clean architecture are non-negotiable.",
};

export const stats = [
  { value: "7+", label: "Years full-stack" },
  { value: "5+", label: "Years Shopify Plus" },
  { value: "15+", label: "Stores shipped" },
  { value: "$40M+", label: "Revenue influenced" },
];

export const achievements = [
  {
    value: "+18%",
    label: "Mobile conversion increase",
    detail: "Rebuilt the mobile checkout funnel and PDP for a Plus fashion brand.",
    accent: "shopify" as const,
  },
  {
    value: "-22%",
    label: "Lower bounce rate",
    detail: "Cut layout shift and time-to-interactive across the storefront.",
    accent: "violet" as const,
  },
  {
    value: "1.4s",
    label: "Faster load time",
    detail: "Headless migration to Hydrogen + edge rendering on Oxygen.",
    accent: "shopify" as const,
  },
  {
    value: "15+",
    label: "Shopify stores shipped",
    detail: "Plus launches, replatforms and international expansions.",
    accent: "violet" as const,
  },
  {
    value: "4",
    label: "Custom Shopify apps",
    detail: "Public + custom apps on the Remix App Bridge stack.",
    accent: "shopify" as const,
  },
  {
    value: "100",
    label: "Lighthouse performance",
    detail: "Green-across-the-board Core Web Vitals on production storefronts.",
    accent: "violet" as const,
  },
];

export const experience = [
  {
    role: "Lead Shopify Developer",
    company: "Independent · Shopify Plus Partners",
    period: "2022 — Present",
    location: "Remote · Cannes, FR",
    summary:
      "Technical lead on headless Shopify Plus builds for DTC brands across fashion, beauty and lifestyle.",
    points: [
      "Architected headless storefronts with Hydrogen + Oxygen, cutting LCP below 1.4s at scale.",
      "Built ERP ↔ Shopify sync pipelines (NetSuite, SAP) handling 100k+ SKUs with zero-downtime.",
      "Mentored client engineering teams on Liquid, Remix apps and Core Web Vitals discipline.",
    ],
    tags: ["Hydrogen", "Oxygen", "Remix", "GraphQL", "AWS"],
  },
  {
    role: "Senior Full-Stack Developer",
    company: "E-commerce Agency",
    period: "2020 — 2022",
    location: "Remote",
    summary:
      "Owned Shopify Plus delivery for retainer clients — theme engineering, custom apps and integrations.",
    points: [
      "Shipped 15+ Plus themes with custom section-based page builders in Liquid + Alpine.",
      "Delivered a subscription + loyalty app on the Shopify App Bridge that grew MRR retention.",
      "Introduced CI/CD for theme deploys with automated Lighthouse budgets on every PR.",
    ],
    tags: ["Liquid", "Node.js", "TypeScript", "Docker", "CI/CD"],
  },
  {
    role: "Full-Stack Developer",
    company: "Digital Product Studio",
    period: "2018 — 2020",
    location: "France",
    summary:
      "Built React/Next.js frontends and Node APIs, transitioning into commerce and the Shopify ecosystem.",
    points: [
      "Delivered React + Next.js frontends backed by Node/GraphQL services.",
      "Automated storefront data workflows and third-party API integrations.",
      "Established the performance + accessibility standards still used across the studio.",
    ],
    tags: ["React", "Next.js", "Node.js", "GraphQL"],
  },
];

export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Shopify",
    skills: ["Shopify Plus", "Liquid", "Hydrogen", "Oxygen", "Storefront API", "Admin API", "App Bridge", "Metaobjects"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Remix", "TypeScript", "TailwindCSS", "Framer Motion", "HTML Canvas"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "GraphQL", "REST", "PostgreSQL", "Redis", "Webhooks", "ERP Integrations"],
  },
  {
    title: "Platform & Ops",
    skills: ["AWS", "Docker", "CI/CD", "Edge Functions", "Vercel", "Cloudflare", "Observability"],
  },
  {
    title: "Craft",
    skills: ["Performance", "Core Web Vitals", "SEO", "Accessibility", "A/B Testing", "Analytics"],
  },
];

export const expertise = [
  {
    title: "Shopify Plus Architecture",
    body: "Multi-store, multi-currency Plus builds with Scripts, Functions, B2B and checkout extensibility done right.",
    icon: "store",
  },
  {
    title: "Headless & Hydrogen",
    body: "React Server Components on Hydrogen, deployed to Oxygen's edge — commerce that feels instant everywhere.",
    icon: "bolt",
  },
  {
    title: "Custom Apps",
    body: "Public and custom apps on Remix + App Bridge: subscriptions, loyalty, ERP bridges and merchant tooling.",
    icon: "grid",
  },
  {
    title: "ERP & Integrations",
    body: "Bidirectional sync with NetSuite, SAP and 3PLs — inventory, orders and pricing reconciled in real time.",
    icon: "sync",
  },
  {
    title: "Performance Engineering",
    body: "Sub-1.5s LCP, zero-CLS storefronts. Lighthouse 100, Core Web Vitals green, revenue that follows.",
    icon: "gauge",
  },
  {
    title: "Conversion & SEO",
    body: "Structured data, faceted navigation and funnel surgery that measurably lifts conversion and organic traffic.",
    icon: "search",
  },
];

export type Project = {
  name: string;
  category: string;
  year: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  mockup: "storefront" | "dashboard" | "mobile";
  accent: "shopify" | "violet";
};

export const projects: Project[] = [
  {
    name: "Maison Lumière",
    category: "Headless Luxury Fashion",
    year: "2024",
    blurb:
      "A fully headless Hydrogen storefront for a Parisian fashion house — editorial-grade motion with commerce-grade speed.",
    metrics: [
      { value: "1.3s", label: "LCP" },
      { value: "+24%", label: "Conversion" },
      { value: "100", label: "Lighthouse" },
    ],
    stack: ["Hydrogen", "Oxygen", "TypeScript", "GraphQL"],
    mockup: "storefront",
    accent: "violet",
  },
  {
    name: "Northwind Supply",
    category: "B2B Shopify Plus",
    year: "2023",
    blurb:
      "A B2B Plus wholesale portal with custom pricing, net-terms checkout and a NetSuite ERP sync handling 100k+ SKUs.",
    metrics: [
      { value: "100k+", label: "SKUs synced" },
      { value: "-38%", label: "Manual ops" },
      { value: "99.9%", label: "Sync uptime" },
    ],
    stack: ["Shopify Plus", "Remix", "Node.js", "AWS"],
    mockup: "dashboard",
    accent: "shopify",
  },
  {
    name: "Verde Skincare",
    category: "DTC Beauty · Subscriptions",
    year: "2023",
    blurb:
      "A subscription-first beauty storefront with a custom loyalty app, quiz-driven PDPs and a mobile-optimized funnel.",
    metrics: [
      { value: "+18%", label: "Mobile CVR" },
      { value: "-22%", label: "Bounce" },
      { value: "2.1x", label: "LTV" },
    ],
    stack: ["Liquid", "React", "App Bridge", "GraphQL"],
    mockup: "mobile",
    accent: "shopify",
  },
  {
    name: "Atlas Outdoor",
    category: "International Expansion",
    year: "2022",
    blurb:
      "Multi-market Plus expansion into 8 regions with Markets, localized checkout and edge-cached storefronts.",
    metrics: [
      { value: "8", label: "Markets" },
      { value: "+31%", label: "Intl revenue" },
      { value: "1.5s", label: "Global LCP" },
    ],
    stack: ["Shopify Plus", "Next.js", "Cloudflare", "SEO"],
    mockup: "storefront",
    accent: "violet",
  },
];

export type ShopifyApp = {
  name: string;
  tagline: string;
  description: string;
  installs: string;
  rating: string;
  stack: string[];
  icon: "subscribe" | "loyalty" | "sync" | "bundle";
};

export const apps: ShopifyApp[] = [
  {
    name: "Recur",
    tagline: "Subscriptions & recurring billing",
    description:
      "A subscription engine on the Shopify Subscription API with dunning, pause/skip and a headless-ready customer portal.",
    installs: "1,200+ merchants",
    rating: "4.9",
    stack: ["Remix", "App Bridge", "GraphQL"],
    icon: "subscribe",
  },
  {
    name: "Loyal",
    tagline: "Points, tiers & referrals",
    description:
      "A loyalty and rewards app with tiered points, referral flows and native checkout extension redemption.",
    installs: "800+ merchants",
    rating: "4.8",
    stack: ["Node.js", "Polaris", "Webhooks"],
    icon: "loyalty",
  },
  {
    name: "Syncwave",
    tagline: "ERP & inventory sync",
    description:
      "Real-time, bidirectional ERP sync (NetSuite/SAP) for inventory, orders and pricing across multiple stores.",
    installs: "Custom · Plus",
    rating: "5.0",
    stack: ["AWS", "GraphQL", "Redis"],
    icon: "sync",
  },
  {
    name: "Bundlr",
    tagline: "Product bundles & kits",
    description:
      "Bundle builder powered by Shopify Functions — inventory-aware kits with dynamic discounts at checkout.",
    installs: "600+ merchants",
    rating: "4.9",
    stack: ["Functions", "React", "TypeScript"],
    icon: "bundle",
  },
];

export const testimonials = [
  {
    quote:
      "Nad rebuilt our storefront headless and our mobile conversion jumped 18% in the first month. He thinks like an engineer and a merchant at the same time.",
    name: "Founder",
    role: "DTC Fashion Brand · Shopify Plus",
  },
  {
    quote:
      "The ERP integration Nad shipped just works. 100k SKUs syncing in real time, zero downtime. He's the most reliable Shopify developer we've worked with.",
    name: "Head of E-commerce",
    role: "B2B Wholesale · Shopify Plus",
  },
  {
    quote:
      "Lighthouse 100 across the board and a codebase our team could actually maintain. Nad set the standard the rest of our agency now follows.",
    name: "Technical Director",
    role: "Shopify Plus Agency",
  },
];

export const posts = [
  {
    title: "Going headless without losing your mind (or your SEO)",
    excerpt:
      "A field guide to migrating a Shopify Plus store to Hydrogen — what actually moves the needle on Core Web Vitals.",
    tag: "Headless",
    read: "8 min read",
    date: "2024",
  },
  {
    title: "Shopify Functions in production: discounts that scale",
    excerpt:
      "Replacing Scripts with Functions for a high-traffic Plus store — architecture, gotchas and performance wins.",
    tag: "Shopify Plus",
    read: "6 min read",
    date: "2024",
  },
  {
    title: "The 1.4-second storefront",
    excerpt:
      "How I cut LCP by 40% on a headless build: edge rendering, image strategy and the Liquid-to-RSC mindset shift.",
    tag: "Performance",
    read: "10 min read",
    date: "2023",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Work", href: "#work" },
  { label: "Apps", href: "#apps" },
  { label: "Contact", href: "#contact" },
];
