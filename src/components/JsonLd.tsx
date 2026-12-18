import { CONTACTS, SITE } from "@/content/site";

/**
 * Микроразметка schema.org: профиль персоны + веб-сайт.
 * Помогает поисковикам показать карточку с телефоном, почтой и фотографией.
 */
export default function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: `${SITE.url}/`,
        name: `${SITE.name} — сайт-визитка`,
        description: SITE.description,
        inLanguage: "ru-RU",
        publisher: { "@id": `${SITE.url}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE.url}/#profile`,
        url: `${SITE.url}/`,
        name: SITE.title,
        description: SITE.description,
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${SITE.url}/#website` },
        mainEntity: { "@id": `${SITE.url}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE.url}/#person`,
        name: SITE.name,
        alternateName: "Olga Wagner",
        url: `${SITE.url}/`,
        image: [
          `${SITE.url}/images/portrait.webp`,
          `${SITE.url}/og.jpg`,
        ],
        jobTitle: ["Модель", "Актриса", "Ведущая"],
        telephone: CONTACTS.phoneDisplay,
        email: CONTACTS.email,
        nationality: { "@type": "Country", name: "Россия" },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Алтайский государственный университет",
        },
        knowsAbout: [
          "модельные съёмки",
          "актёрское мастерство",
          "съёмки в рекламе и клипах",
          "работа ведущей и аниматором",
          "проведение мероприятий",
        ],
        hasOccupation: [
          { "@type": "Occupation", name: "Модель" },
          { "@type": "Occupation", name: "Актриса" },
          { "@type": "Occupation", name: "Ведущая" },
        ],
        sameAs: [CONTACTS.telegramHref],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Данные собираются из нашего же файла контента — экранируем «<», чтобы не сломать разметку.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
