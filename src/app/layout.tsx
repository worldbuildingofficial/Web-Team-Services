import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import {
  COMPANY,
  SCHEMA_SERVICES_OFFERED,
  SEO_KEYWORDS,
} from "@/lib/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const DEFAULT_TITLE =
  "Web Team Services | Web Development, E-Commerce, Apps & SEO in Ongole";
const DEFAULT_DESCRIPTION =
  "Web Team Services provides custom website development, e-commerce stores, mobile app building, WhatsApp integration, and SEO services in Ongole, Andhra Pradesh. Contact us at 9989173897.";

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Web Team Services",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: SEO_KEYWORDS.join(", "),
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.siteUrl,
    siteName: "Web Team Services",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = COMPANY.siteUrl.replace(/\/$/, "");

  const postalAddress = {
    "@type": "PostalAddress",
    streetAddress: COMPANY.streetAddress,
    addressLocality: COMPANY.city,
    addressRegion: COMPANY.state,
    postalCode: COMPANY.postalCode,
    addressCountry: "IN",
  };

  const offerCatalog = {
    "@type": "OfferCatalog",
    name: "Web Team Services Digital Solutions",
    itemListElement: SCHEMA_SERVICES_OFFERED.map((serviceName) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: serviceName,
      },
    })),
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${baseUrl}/#organization`,
    name: "Web Team Services",
    alternateName: "WEBTEAMSERVICES",
    description: DEFAULT_DESCRIPTION,
    url: baseUrl,
    logo: `${baseUrl}/brand/logo-light.svg`,
    telephone: "+91-9989173897",
    address: postalAddress,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9989173897",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu"],
    },
    hasOfferCatalog: offerCatalog,
    sameAs: [COMPANY.whatsappUrl],
  };

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}/#localbusiness`,
    name: "Web Team Services",
    alternateName: "WEBTEAMSERVICES",
    description: DEFAULT_DESCRIPTION,
    url: baseUrl,
    image: `${baseUrl}/opengraph-image`,
    telephone: "+91-9989173897",
    address: postalAddress,
    areaServed: [
      { "@type": "City", name: "Ongole" },
      { "@type": "AdministrativeArea", name: "Prakasam" },
      { "@type": "State", name: "Andhra Pradesh" },
      { "@type": "Country", name: "India" },
    ],
    hasOfferCatalog: offerCatalog,
    sameAs: [COMPANY.whatsappUrl],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#101B35] font-sans antialiased">
        <SmoothScrollProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
