import Head from "next/head";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Work from "@/components/sections/Work";
import Evals from "@/components/sections/Evals";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import { SITE_URL } from "@/data/site";

const title = "Kishor Kunal — Product Engineer & AI Evaluation Engineer";
const description =
  "Kishor Kunal builds production React and Next.js products (a headless Shopify storefront, the AuraUI component library) and writes benchmark tasks that frontier AI agents fail, for Turing and Handshake AI.";

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${SITE_URL}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@btwitskishor" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${SITE_URL}/og.png`} />
      </Head>

      <main>
        <Hero />
        <Marquee />
        <Evals />
        <Work />
        <Experience />
        <About />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
