import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/Component/Header";
import Footer from "@/Component/Footer";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700"],
});

// ✅ DYNAMIC BASE URL FROM ENV
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

export const metadata = {
  metadataBase: new URL(baseUrl || "http://mayafishfirm.com"),

  title: {
    default:
      "MAYA Fish Firm | Ornamental Fish Breeding & Aquarium Supply in India",
    template: "%s | MAYA Fish Firm",
  },

  description:
    "MAYA Fish Firm provides healthy ornamental fish breeding and aquarium fish supply across India. Trusted by hobbyists and aquarium retailers.",

  keywords: [
    "ornamental fish breeding",
    "aquarium fish supply India",
    "fish firm India",
    "buy aquarium fish",
    "goldfish supplier India",
    "guppy fish supplier",
    "angel fish breeder",
    "fish firming India",
    "aquaculture services",
  ],

  authors: [{ name: "MAYA Fish Firm" }],
  creator: "MAYA Fish Firm",
  publisher: "MAYA Fish Firm",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: baseUrl,
  },

  openGraph: {
    title:
      "MAYA Fish Firm | Healthy Ornamental Fish Breeding & Aquarium Supply",
    description:
      "Premium ornamental fish breeding and aquarium supply services in India.",
    url: `${baseUrl}`,
    siteName: "MAYA Fish Firm",
    images: [
      {
        url: `${baseUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "MAYA Fish Firm",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "MAYA Fish Firm",
    description: "Healthy ornamental fish breeding & aquarium supply in India.",
    images: [`${baseUrl}/og-image.png`],
  },

  icons: {
    icon: "/logofav.png",
    shortcut: "/logofav.png",
    apple: "/logofav.png",
  },

  category: "Aquaculture",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ✅ BASIC GEO (NO SPECIFIC LOCATION) */}
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />

        {/* ✅ STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "MAYA Fish Firm",
              image: `${baseUrl}/og-image.png`,
              url: baseUrl,
              telephone: "+918056142174",
              address: {
                "@type": "PostalAddress",
                addressCountry: "IN",
              },
              description:
                "MAYA Fish Firm specializes in ornamental fish breeding and aquarium fish supply across India.",
              areaServed: "India",
              sameAs: [
                "https://www.facebook.com/",
                "https://www.instagram.com/",
              ],
            }),
          }}
        />
      </head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} antialiased`}
      >
        <Toaster position="top-right" />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
