import { SITE } from "@/lib/seo";

/**
 * Site-wide structured data (JSON-LD) injected once in the root layout.
 * Uses a @graph of non-deprecated schema.org types: WebSite, Organization and
 * EducationalApplication (the product is a free educational web app).
 */
export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon.svg`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        inLanguage: ["en", "gu", "hi"],
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "EducationalApplication",
        "@id": `${SITE.url}/#app`,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        inLanguage: ["en", "gu", "hi"],
        educationalUse: "self-study",
        teaches: "English language",
        audience: {
          "@type": "EducationalAudience",
          educationalRole: "student",
        },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: { "@id": `${SITE.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here — values are static config, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
