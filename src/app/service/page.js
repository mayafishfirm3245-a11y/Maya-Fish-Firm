import CTASection from "@/Component/About/CTA";
import FAQSection from "@/Component/Service/FAQ";
import ProcessSection from "@/Component/Service/ProcessSection";
import ServicesHero from "@/Component/Service/ServiceHero";
import ServicesSection from "@/Component/Service/ServicesSection";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

// ✅ SERVICES PAGE SEO
export const metadata = {
  title: "Fish Breeding & Aquarium Supply Services",

  description:
    "Explore MAYA Fish Firm services including ornamental fish breeding, aquarium fish supply, fish nutrition support, and aquaculture consultation across India.",

  keywords: [
    "ornamental fish breeding services",
    "aquarium fish supplier India",
    "fish firm services India",
    "buy aquarium fish bulk India",
    "fish nutrition support",
    "aquaculture consultation India",
  ],

  openGraph: {
    title:
      "MAYA Fish Firm Services | Ornamental Fish Breeding & Aquarium Supply",
    description:
      "Professional fish breeding, aquarium supply, and aquaculture services for hobbyists and retailers.",
    url: `${siteUrl}/service`,
    siteName: "MAYA Fish Firm",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "MAYA Fish Firm Services",
      },
    ],
  },

  twitter: {
    title: "MAYA Fish Firm Services",
    description:
      "Explore ornamental fish breeding, supply, and aquaculture services.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default function Service() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

  return (
    <>
      {/* ✅ STRUCTURED DATA (SERVICES + FAQ REAL DATA) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            // ✅ MULTIPLE SERVICES (BEST PRACTICE)
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: [
                {
                  "@type": "Service",
                  position: 1,
                  name: "Ornamental Fish Breeding",
                  description:
                    "Breeding healthy and vibrant aquarium fish varieties with strong survival rates.",
                  provider: {
                    "@type": "ItemList",
                    name: "MAYA Fish Firm",
                    url: siteUrl,
                  },
                  areaServed: "India",
                },
                {
                  "@type": "Service",
                  position: 2,
                  name: "Aquarium Fish Supply",
                  description:
                    "Supplying ornamental fish to aquarium retailers and hobbyists with reliable stock.",
                  provider: {
                    "@type": "ItemList",
                    name: "MAYA Fish Firm",
                    url: siteUrl,
                  },
                  areaServed: "India",
                },
                {
                  "@type": "Service",
                  position: 3,
                  name: "Fish Nutrition Support",
                  description:
                    "Providing expert guidance on fish feeding and aquarium care.",
                  provider: {
                    "@type": "ItemList",
                    name: "MAYA Fish Firm",
                    url: siteUrl,
                  },
                  areaServed: "India",
                },
                {
                  "@type": "Service",
                  position: 4,
                  name: "Aquaculture Consultation",
                  description:
                    "Guidance for fish firming and aquarium ecosystem management.",
                  provider: {
                    "@type": "ItemList",
                    name: "MAYA Fish Firm",
                    url: siteUrl,
                  },
                  areaServed: "India",
                },
              ],
            },

            // ✅ FAQ SCHEMA (MATCHED EXACTLY WITH YOUR DATA)
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "What fish varieties do you supply?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We supply Goldfish, Angel Fish, Guppies, and Fighter Fish, all maintained with good care and quality standards.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Are your fish healthy and firm bred?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, our fish are bred and maintained under proper aquaculture practices.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you supply fish to aquarium shops?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, we supply fish to retailers and aquarium hobbyists, ensuring regular supply and dependable service.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you provide fish care guidance?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes, we provide basic guidance on aquarium fish care and maintenance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you deliver to my location?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "We deliver across major cities. Contact us to confirm availability in your area.",
                  },
                },
              ],
            },
          ]),
        }}
      />

      <>
        <ServicesHero />
        <ServicesSection />
        <ProcessSection />
        <CTASection />
        <FAQSection />
      </>
    </>
  );
}
