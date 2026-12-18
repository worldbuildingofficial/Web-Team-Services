import { buildWhatsAppUrl } from "./company";

export type ServiceId =
  | "software-development"
  | "mobile-app-development"
  | "website-development"
  | "digital-marketing"
  | "seo"
  | "ai-cinematic-ads";

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  overviewDescription: string;
  detailedSummary: string;
  deliverables: string[];
  ctaLabel: string;
  whatsappMessage: string;
  iconKey:
    | "layers"
    | "smartphone"
    | "globe"
    | "trending"
    | "search"
    | "sparkles";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "software-development",
    number: "01",
    title: "SOFTWARE DEVELOPMENT",
    shortTitle: "Software Development",
    overviewDescription:
      "Custom software solutions designed to simplify business operations, improve productivity, and support business growth.",
    detailedSummary:
      "We engineer dependable business software tailored to your workflows—combining structured databases, secure APIs, and scalable architecture to reduce manual bottlenecks.",
    deliverables: [
      "Custom business software",
      "Enterprise applications",
      "Business automation",
      "Database solutions",
      "API integrations",
      "Scalable software architecture",
    ],
    ctaLabel: "Discuss Your Software Project",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I would like to discuss a custom Software Development project for my business.",
    iconKey: "layers",
  },
  {
    id: "mobile-app-development",
    number: "02",
    title: "MOBILE APP DEVELOPMENT",
    shortTitle: "Mobile App Development",
    overviewDescription:
      "Modern Android and iOS applications with intuitive interfaces, scalable architecture, and reliable performance.",
    detailedSummary:
      "From native mobile app building to unified cross-platform applications, Web Team Services designs and develops Android and iOS products focused on speed, usability, and long-term maintainability.",
    deliverables: [
      "Android application development",
      "iOS application development",
      "Cross-platform applications",
      "UI/UX design",
      "API integration",
      "App maintenance",
    ],
    ctaLabel: "Build Your Mobile App",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I am interested in Mobile App Development (Android/iOS) and would like to discuss my requirements.",
    iconKey: "smartphone",
  },
  {
    id: "website-development",
    number: "03",
    title: "WEBSITE DEVELOPMENT",
    shortTitle: "Website Development",
    overviewDescription:
      "Professional, responsive, high-performance websites that strengthen your online presence and convert visitors into customers.",
    detailedSummary:
      "Web Team Services crafts responsive corporate websites, high-converting e-commerce stores, and custom web applications with built-in WhatsApp integration, fast load speeds, and clean technical structure.",
    deliverables: [
      "Business websites",
      "Corporate websites",
      "E-commerce websites",
      "Portfolio websites",
      "Landing pages",
      "Custom web applications",
    ],
    ctaLabel: "Build Your Website",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I would like to build a professional Website for my business.",
    iconKey: "globe",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "DIGITAL MARKETING",
    shortTitle: "Digital Marketing",
    overviewDescription:
      "Strategic digital marketing solutions to increase brand visibility, reach targeted audiences, and generate business enquiries.",
    detailedSummary:
      "Our structured digital campaigns connect your brand with high-intent audiences across search and social channels to drive qualified enquiries and measurable reach.",
    deliverables: [
      "Social media marketing",
      "Facebook advertising",
      "Instagram advertising",
      "Google advertising",
      "Lead generation campaigns",
      "Brand promotion",
    ],
    ctaLabel: "Grow Your Business",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I am interested in Digital Marketing services to grow my business enquiries.",
    iconKey: "trending",
  },
  {
    id: "seo",
    number: "05",
    title: "SEARCH ENGINE OPTIMIZATION",
    shortTitle: "SEO",
    overviewDescription:
      "SEO strategies focused on improving search visibility, organic traffic, website structure, and online discoverability.",
    detailedSummary:
      "We strengthen your website's technical foundation, search intent alignment, and content structure so prospective customers discover your business organically.",
    deliverables: [
      "Technical SEO",
      "On-page SEO",
      "Off-page SEO",
      "Keyword research",
      "Website optimization",
      "Organic growth strategy",
    ],
    ctaLabel: "Improve Your Search Visibility",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I want to improve my website's search rankings with your SEO services.",
    iconKey: "search",
  },
  {
    id: "ai-cinematic-ads",
    number: "06",
    title: "AI CINEMATIC ADS",
    shortTitle: "AI Cinematic Ads",
    overviewDescription:
      "AI-powered cinematic advertising, product promotions, brand storytelling, and creative promotional videos.",
    detailedSummary:
      "We produce studio-grade AI-assisted promotional visuals and cinematic video creatives built to capture attention across social feeds, campaigns, and product launches.",
    deliverables: [
      "AI product advertisements",
      "Cinematic promotional videos",
      "AI-generated brand visuals",
      "Product storytelling",
      "Social media advertising creatives",
      "AI-powered video campaigns",
    ],
    ctaLabel: "Create Your AI Advertisement",
    whatsappMessage:
      "Hello WEB TEAM SERVICES, I am interested in AI Cinematic Ads for my brand and product promotion.",
    iconKey: "sparkles",
  },
];

export function getServiceWhatsAppUrl(service: ServiceItem): string {
  return buildWhatsAppUrl(service.whatsappMessage);
}

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Customized Solutions",
    description:
      "Every software system, application, and digital campaign is architected specifically around your operational needs and customer journey.",
    tag: "Tailored Architecture",
  },
  {
    title: "Modern Technology",
    description:
      "We build with proven, current-generation web, mobile, cloud, and AI technologies to keep your digital infrastructure fast and maintainable.",
    tag: "Future-Ready Stack",
  },
  {
    title: "Creative Thinking",
    description:
      "From clean corporate UI systems to AI cinematic brand visuals, we combine clarity of design with memorable brand presentation.",
    tag: "Design Precision",
  },
  {
    title: "Business-Focused Approach",
    description:
      "Technology decisions are aligned directly with usability, reliability, discoverability, and generating meaningful enquiries for your business.",
    tag: "Growth Alignment",
  },
] as const;

export interface TechCategory {
  category: string;
  subtitle: string;
  items: { name: string; icon: string }[];
}

export const TECH_STACK: TechCategory[] = [
  {
    category: "Frontend",
    subtitle: "Responsive & Interactive Interfaces",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
    ],
  },
  {
    category: "Backend",
    subtitle: "Secure Server & API Engineering",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "APIs", icon: "apis" },
    ],
  },
  {
    category: "Mobile",
    subtitle: "Cross-Platform & Native Apps",
    items: [
      { name: "Flutter", icon: "flutter" },
      { name: "Android", icon: "android" },
      { name: "iOS", icon: "ios" },
    ],
  },
  {
    category: "Database",
    subtitle: "Structured & Cloud Data Layer",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Supabase", icon: "supabase" },
    ],
  },
  {
    category: "AI & Cloud",
    subtitle: "Intelligent Systems & Automation",
    items: [
      { name: "AI Technologies", icon: "ai" },
      { name: "Cloud Solutions", icon: "cloud" },
      { name: "Automation", icon: "automation" },
    ],
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand",
    description:
      "We listen closely to your business goals, target audience, workflows, and technical requirements.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We define architecture, milestones, technology choices, and clear deliverables before development begins.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We craft clean corporate interfaces, user flows, and visual assets tailored to your brand identity.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Our engineering team builds responsive, scalable, and secure software with disciplined code standards.",
  },
  {
    step: "05",
    title: "Test & Launch",
    description:
      "We verify cross-device performance, responsiveness, SEO readiness, and security prior to production launch.",
  },
  {
    step: "06",
    title: "Support",
    description:
      "We provide ongoing maintenance, optimizations, and technical guidance as your business scales.",
  },
] as const;

export const SERVICE_FORM_OPTIONS = [
  "Software Development",
  "Mobile App Development",
  "Website Development",
  "Digital Marketing",
  "SEO",
  "AI Cinematic Ads",
  "Other",
] as const;
