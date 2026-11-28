import { site } from "@/data/site";

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  postalCode: site.address.postalCode,
  addressLocality: site.address.city,
  addressCountry: site.address.countryCode,
} as const;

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
    address: postalAddress,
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
    address: postalAddress,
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
