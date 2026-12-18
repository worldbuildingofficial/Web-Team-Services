const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://webteamservicescom.vercel.app");

export const COMPANY = {
  name: "Web Team Services",
  alternateName: "WEBTEAMSERVICES",
  shortName: "WEB TEAM",
  subName: "SERVICES",
  category: "Software Development & Digital Solutions",
  location: "Ongole, Andhra Pradesh, India",
  streetAddress: "8/535, Revenue Ward No 6, Pandaripuram",
  district: "Prakasam",
  city: "Ongole",
  state: "Andhra Pradesh",
  postalCode: "523001",
  country: "India",
  fullAddress:
    "8/535, Revenue Ward No 6, Pandaripuram, Ongole, Prakasam, Andhra Pradesh 523001, India",
  phoneDisplay: "+91-9989173897",
  phoneShort: "9989173897",
  phoneHref: "tel:+919989173897",
  whatsappDisplay: "+91 7901394765",
  whatsappNumber: "917901394765",
  whatsappUrl: "https://wa.me/917901394765",
  positioning: "Your Technology Partner for Digital Growth.",
  tagline: "Building Digital Solutions. Empowering Businesses.",
  defaultWhatsappMessage:
    "Hello Web Team Services, I am interested in your digital services. I would like to discuss my project.",
  consultationWhatsappMessage:
    "Hello Web Team Services, I would like to request a free consultation for my upcoming digital project.",
  siteUrl: resolvedSiteUrl,
  copyright: "© 2026 Web Team Services. All Rights Reserved.",
} as const;

export const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "SERVICES", href: "/services" },
  { label: "CONTACT", href: "/contact" },
] as const;

export const SEO_KEYWORDS = [
  "Web Team Services",
  "WEBTEAMSERVICES",
  "Web Team Services Ongole",
  "website development Ongole",
  "e-commerce websites",
  "app building",
  "WhatsApp integration",
  "SEO services Andhra Pradesh",
] as const;

export const SCHEMA_SERVICES_OFFERED = [
  "Website Development",
  "E-Commerce Websites",
  "Mobile App Building",
  "WhatsApp Integration",
  "SEO Services",
] as const;

export function buildWhatsAppUrl(
  message: string = COMPANY.defaultWhatsappMessage
): string {
  return `${COMPANY.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
