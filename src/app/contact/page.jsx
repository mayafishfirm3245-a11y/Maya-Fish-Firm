import ContactHero from "@/Component/Contact/ContactHero";
import ContactSection from "@/Component/Contact/Contactus";
import MapSection from "@/Component/Contact/MapSection";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

// ✅ CONTACT PAGE SEO
export const metadata = {
  title: "Contact Us",

  description:
    "Get in touch with MAYA Fish Firm for ornamental fish breeding and aquarium fish supply. Contact us for inquiries, bulk orders, and fish care support across India.",

  keywords: [
    "contact fish firm India",
    "aquarium fish supplier contact",
    "buy fish India contact",
    "ornamental fish supplier contact",
    "fish firm phone number India",
  ],

  openGraph: {
    title: "Contact MAYA Fish Firm | Aquarium Fish Supplier",
    description:
      "Contact MAYA Fish Firm for fish supply, bulk orders, and aquarium support.",
    url: `${siteUrl}/contact`,
    siteName: "MAYA Fish Firm",
    type: "website",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Contact MAYA Fish Firm",
      },
    ],
  },

  twitter: {
    title: "Contact MAYA Fish Firm",
    description: "Reach out for ornamental fish supply and aquarium services.",
    images: [`${siteUrl}/og-image.png`],
  },
};

export default function Contact() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://mayafishfirm.com";

  return (
    <>
      {/* ✅ STRUCTURED DATA (CONTACT PAGE) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact MAYA Fish Firm",
            url: `${siteUrl}/contact`,
            description:
              "Contact page for MAYA Fish Firm for aquarium fish supply and aquaculture services.",
            mainEntity: {
              "@type": "Organization",
              name: "MAYA Fish Firm",
              url: siteUrl,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+918056142174",
                email: "mayafishfirm3245@gmail.com",
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: "English",
              },
            },
          }),
        }}
      />

      <div>
        <ContactHero />
        <ContactSection />
        <MapSection />
      </div>
    </>
  );
}
