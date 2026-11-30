import { site } from "@/data/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logos/northkit-app-icon.svg`,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    sameAs: site.social.map((channel) => channel.href),
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: site.name,
    url: site.url,
    image: `${site.url}/logos/northkit-app-icon.svg`,
    description: site.description,
    email: site.email,
    telephone: site.phone,
    priceRange: "€€€",
    parentOrganization: { "@id": `${site.url}/#organization` },
    areaServed: site.markets.map((market) => ({ "@type": "Country", name: market })),
    serviceType: [
      "Custom software development",
      "Web application development",
      "AI workflow automation",
      "Website design and development",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "NorthKit Labs services",
      itemListElement: [
        "Custom websites",
        "Custom software solutions",
        "AI workflow automation",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}
