export const COMPANY = {
  name: "WEB TEAM SERVICES",
  shortName: "WEB TEAM",
  subName: "SERVICES",
  category: "Software Development & Digital Solutions",
  location: "Ongole, Andhra Pradesh, India",
  city: "Ongole",
  state: "Andhra Pradesh",
  country: "India",
  phoneDisplay: "+91 7901394765",
  phoneHref: "tel:+917901394765",
  whatsappNumber: "917901394765",
  whatsappUrl: "https://wa.me/917901394765",
  positioning: "Your Technology Partner for Digital Growth.",
  tagline: "Building Digital Solutions. Empowering Businesses.",
  defaultWhatsappMessage:
    "Hello WEB TEAM SERVICES, I am interested in your digital services. I would like to discuss my project.",
  consultationWhatsappMessage:
    "Hello WEB TEAM SERVICES, I would like to request a free consultation for my upcoming digital project.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://webteamservices.com",
  copyright: "© 2026 WEB TEAM SERVICES. All Rights Reserved.",
} as const;

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "CONTACT", href: "/contact" },
] as const;

export const SEO_KEYWORDS = [
  "Software Development Company in Ongole",
  "Website Development in Ongole",
  "App Development Company in Ongole",
  "Digital Marketing in Ongole",
  "SEO Services in Ongole",
  "AI Cinematic Ads",
  "WEB TEAM SERVICES",
  "Software Development Andhra Pradesh",
] as const;

export function buildWhatsAppUrl(message: string = COMPANY.defaultWhatsappMessage): string {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
