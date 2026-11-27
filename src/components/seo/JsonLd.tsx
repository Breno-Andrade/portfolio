import { profile } from "@/data/profile";
import { coreStack } from "@/data/skills";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

/**
 * Dados estruturados (schema.org) para o Google entender a página:
 * um ProfilePage cujo assunto principal é a Person (você).
 * Valide em https://search.google.com/test/rich-results
 */
export function JsonLd() {
  const personId = `${siteUrl}/#person`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        description: siteDescription,
        inLanguage: "pt-BR",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: siteTitle,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: siteUrl,
        image: profile.photo ? `${siteUrl}${profile.photo}` : undefined,
        jobTitle: profile.role,
        description: profile.summary,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Suzano",
          addressRegion: "SP",
          addressCountry: "BR",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Faculdade de Tecnologia de Mogi das Cruzes (Fatec)",
        },
        knowsAbout: coreStack,
        knowsLanguage: "pt-BR",
        sameAs: profile.socials.map((s) => s.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // escapa "<" para evitar injeção de HTML, como recomenda a documentação do Next
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
