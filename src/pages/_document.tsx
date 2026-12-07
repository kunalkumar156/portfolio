import { Html, Head, Main, NextScript } from "next/document";
import { SITE_URL, profile, socials } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: SITE_URL,
  image: `${SITE_URL}/og.png`,
  jobTitle: "Product Engineer & AI Evaluation Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Patna", addressCountry: "IN" },
  alumniOf: "Patliputra University",
  knowsAbout: ["Next.js", "React", "TypeScript", "AI evaluation", "Benchmark design", "Shopify"],
  sameAs: socials.map((s) => s.href),
};

export default function Document() {
  return (
    <Html lang="en" className="bg-ink">
      <Head>
        <meta name="theme-color" content="#08070B" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Geist+Mono:wght@400;500&family=Geist:wght@300..700&family=Instrument+Serif:ital@0;1&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
