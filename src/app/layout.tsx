import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { COMPANY, SEO_KEYWORDS } from "@/lib/company";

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

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.siteUrl),
  title: {
    default: `${COMPANY.name} | Software Development & Digital Solutions in Ongole`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "WEB TEAM SERVICES is an IT and digital technology company in Ongole, Andhra Pradesh, India offering software development, mobile apps, website development, digital marketing, SEO, and AI cinematic ads.",
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY.siteUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — ${COMPANY.tagline}`,
    description:
      "Software Development, Mobile App Development, Website Development, Digital Marketing, SEO Services, and AI Cinematic Ads in Ongole, Andhra Pradesh, India.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — ${COMPANY.positioning}`,
    description:
      "Software Development, Mobile Applications, Website Development, Digital Marketing, SEO & AI Cinematic Ads.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    name: COMPANY.name,
    description: `${COMPANY.category}. ${COMPANY.tagline}`,
    url: COMPANY.siteUrl,
    telephone: COMPANY.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      addressLocality: COMPANY.city,
      addressRegion: COMPANY.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Place",
      name: COMPANY.location,
    },
    sameAs: [COMPANY.whatsappUrl],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#101B35] font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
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
