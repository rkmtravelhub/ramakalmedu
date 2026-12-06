// Writes /<slug>/index.html for every guide in src/guides.js (head tags,
// JSON-LD and the Vite entry). Run before `vite build`.
import { mkdirSync, writeFileSync } from "node:fs";
import { guides } from "../src/guides.js";

const SITE = "https://ramakalmedu.com";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const [slug, g] of Object.entries(guides)) {
  const url = `${SITE}/${slug}/`;
  const img = `${SITE}/img/${g.hero}-1600.webp`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        url,
        name: g.title,
        description: g.description,
        image: img,
        inLanguage: "en",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@type": "Place", name: "Ramakkalmedu, Idukki, Kerala" },
        publisher: { "@id": `${SITE}/#business` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: g.crumb, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#1f4d3a" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <title>${esc(g.title)}</title>
    <meta name="description" content="${esc(g.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="RKM Travel Hub" />
    <meta property="og:title" content="${esc(g.title)}" />
    <meta property="og:description" content="${esc(g.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${img}" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(ld)}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" />
    <link rel="preload" as="image" type="image/webp" href="/img/${g.hero}-1600.webp" imagesrcset="/img/${g.hero}-800.webp 800w, /img/${g.hero}-1600.webp 1600w" imagesizes="100vw" fetchpriority="high" />
  </head>
  <body data-guide="${slug}">
    <div id="root"></div>
    <script type="module" src="/src/guide-main.jsx"></script>
  </body>
</html>
`;
  mkdirSync(slug, { recursive: true });
  writeFileSync(`${slug}/index.html`, html);
  console.log(`wrote ${slug}/index.html`);
}
