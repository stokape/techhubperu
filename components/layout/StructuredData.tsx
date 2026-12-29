import { siteConfig } from "@/lib/site.config";
import { enterpriseServices } from "@/lib/empresas.config";

export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    description:
      "Formación especializada en fibra óptica, redes HFC, networking, WiFi, seguridad operativa y tecnologías de telecomunicaciones en Perú.",
    slogan: siteConfig.claim,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo/logo-light.png`,
    email: siteConfig.contact.email,
    sameAs: [siteConfig.social.instagram, siteConfig.social.tiktok].filter(Boolean),
    address: {
      "@type": "PostalAddress",
      addressCountry: "PE",
    },
    makesOffer: enterpriseServices.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.heading,
        description: s.metaDescription,
        url: `${siteConfig.url}/empresas/${s.slug}`,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
