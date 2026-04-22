import AboutHero from "./../../Component/About/AboutHero";
import WhoWeAre from "@/Component/About/WhoWeAre";
import MissionVision from "@/Component/About/MissionVision";
import Reliability from "@/Component/About/Reliability";
import CTASection from "@/Component/About/CTA";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

// ✅ ABOUT PAGE SEO
export const metadata = {
  title: "About Us",

  description:
    "Learn about MAYA Fish Firm, a trusted ornamental fish breeding firm in India. We focus on healthy fish production, sustainable aquaculture, and reliable aquarium fish supply.",

  keywords: [
    "about fish firm India",
    "ornamental fish breeder India",
    "aquaculture firm India",
    "fish firming business India",
    "aquarium fish supplier India",
  ],

  openGraph: {
    title: "About MAYA Fish Firm | Ornamental Fish Breeding Experts",
    description:
      "Discover MAYA Fish Firm’s mission, vision, and commitment to healthy ornamental fish breeding and aquarium supply across India.",
    url: `${siteUrl}/about`,
    siteName: "MAYA Fish Firm",
    type: "article",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "About MAYA Fish Firm",
      },
    ],
  },

  twitter: {
    title: "About MAYA Fish Firm",
    description:
      "Trusted ornamental fish breeding firm focused on quality and sustainability.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default function About() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

  return (
    <>
      {/* ✅ STRUCTURED DATA (ABOUT PAGE) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: "About MAYA Fish Firm",
            url: `${siteUrl}/about`,
            description:
              "Information about MAYA Fish Firm, its mission, vision, and aquaculture practices.",
            mainEntity: {
              "@type": "LocalBusiness",
              name: "MAYA Fish Firm",
              url: siteUrl,
              logo: `${siteUrl}/og-image.png`,
            },
          }),
        }}
      />

      <div>
        <AboutHero />
        <WhoWeAre />
        <MissionVision />
        <Reliability />
        <CTASection />
      </div>
    </>
  );
}
