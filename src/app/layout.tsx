import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const manrope = localFont({
  src: [
    { path: "../../public/fonts/manrope-regular.ttf", weight: "400" },
    { path: "../../public/fonts/manrope-medium.ttf", weight: "500" },
    { path: "../../public/fonts/manrope-bold.ttf", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});
const cormorant = localFont({
  src: [
    {
      path: "../../public/fonts/cormorant-regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/cormorant-italic.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "SS Exterior | Modern Facades. Timeless Landmarks.",
  description:
    "Distinctive facades, thoughtful interiors and complete elevation solutions in Gurugram and Delhi NCR. Explore ACP, HPL, louvers, structural framing and the SS Exterior project collection.",
  keywords: [
    "SS Exterior",
    "Facade design Gurugram",
    "ACP cladding",
    "HPL panels",
    "WPC louvers",
    "Elevation works Delhi NCR",
    "Interior wall panels",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "SS Exterior | Modern Facades. Timeless Landmarks.",
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: "SS Exterior",
    url: "/",
    images: [
      {
        url: "/images/refined/facade-campaign.webp",
        width: 1122,
        height: 1402,
        alt: "SS Exterior architectural facades and design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SS Exterior | Facades & Architectural Design",
    images: ["/images/refined/facade-campaign.webp"],
  },
  icons: {
    icon: "/brand/ss-monogram.svg",
    apple: "/brand/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#202522",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const business = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/refined/curved-residence-editorial.webp`,
    telephone: "+917905080922",
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "U289, Vashnav Enclave, Near Indian Gas, Sector 67",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122101",
      addressCountry: "IN",
    },
    areaServed: ["Gurugram", "Delhi NCR"],
    sameAs: [siteConfig.contact.instagram],
    taxID: siteConfig.contact.gst,
  };
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
