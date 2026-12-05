import { site } from "@/data/site";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: "NorthKit",
    legalName: site.legalName,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/logo-512.png`,
      width: 512,
      height: 512,
      caption: site.name,
    },
    image: `${site.url}/logo-512.png`,
    description: site.description,
    slogan: site.tagline,
    email: site.email,
    telephone: site.phone,
    areaServed: site.markets.map((market) => ({ "@type": "Country", name: market })),
    knowsAbout: [
      "Custom software development",
      "Web application development",
      "AI workflow automation",
      "Website design and development",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phone,
      availableLanguage: ["en", "de"],
    },
    sameAs: site.social.map((channel) => channel.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: `${site.name} — ${site.tagline}`,
    url: site.url,
    description: site.description,
    inLanguage: "en-GB",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function professionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#service`,
    name: site.name,
    url: site.url,
    image: `${site.url}/logo-512.png`,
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
