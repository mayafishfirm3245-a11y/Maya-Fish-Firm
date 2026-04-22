import Hero from "../Component/Hero";
import KeyServices from "@/Component/KeyServcices";
import AboutMayaFish from "@/Component/AboutMayaFish";
import WhyChooseMaya from "@/Component/WhyChooseMaya";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

export const metadata = {
  title: "Ornamental Fish Breeding & Aquarium Supply",

  description:
    "MAYA Fish Firm offers healthy ornamental fish breeding and aquarium fish supply across India. Explore vibrant fish varieties like Goldfish, Guppies, Angel Fish, and more.",

  keywords: [
    "ornamental fish firm India",
    "buy aquarium fish online India",
    "goldfish supplier",
    "guppy fish India",
    "angel fish breeder",
    "aquarium fish firm",
  ],

  openGraph: {
    title:
      "Maya Fish Firm | Healthy Ornamental Fish Breeding & Aquarium Supply",
    description:
      "Explore high-quality ornamental fish including Goldfish, Guppies, and Angel Fish.",
    url: siteUrl,
    siteName: "MAYA Fish Firm",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "MAYA Fish Firm",
      },
    ],
  },

  twitter: {
    title: "MAYA Fish Firm",
    description: "Healthy ornamental fish breeding & aquarium supply in India.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "MAYA Fish Firm",
            url: siteUrl,
            logo: `${siteUrl}/og-image.png`,
            description:
              "Ornamental fish breeding and aquarium supply across India.",
            sameAs: ["https://www.facebook.com/", "https://www.instagram.com/"],
          }),
        }}
      />

      <div>
        <Hero />
        <AboutMayaFish />
        <KeyServices />
        <WhyChooseMaya />
      </div>
    </>
  );
}
