import BusinessPathways from "../components/home/BusinessPathways";
import Hero from "../components/home/Hero";
import SEO from "../components/seo/SEO";
import StructuredData from "../components/seo/StructuredData";
import SearchBar from "../components/home/SearchBar";
import Categories from "../components/home/Categories";
import FeaturedTools from "../components/home/FeaturedTools";
import LatestArticles from "../components/home/LatestArticles";
import EverydayToolsHome from "../components/home/EverydayToolsHome";
import CTA from "../components/home/CTA";

function Home() {
  return (
    <>
      <SEO
        title="Free Online Tools for Jamaica and the World"
        description="Free invoice and quotation generator, timesheet calculator, QR code generator, PDF and image tools, and Jamaican financial calculators."
        canonical="/"
        keywords={[
          "Jamaica online tools",
          "Caribbean calculators",
          "PDF tools",
          "image tools",
          "invoice generator",
          "work hours calculator",
          "word counter",
          "QR code generator",
          "free online tools",
        ]}
      />
      <StructuredData
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "JamaicaTools",
            url: "https://jamaicatools.com/",
            logo: "https://jamaicatools.com/jamaicatools-palm-logo.svg",
            description:
              "Free everyday calculators, PDF and image utilities worldwide, plus Jamaican financial tools.",
            founder: {
              "@type": "Organization",
              name: "Betterworks Communication",
              url: "https://bc-da.com",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "JamaicaTools",
            alternateName: "Jamaica Tools",
            url: "https://jamaicatools.com/",
            description:
              "Free everyday calculators, PDF and image utilities worldwide, plus Jamaican financial tools.",
            publisher: {
              "@type": "Organization",
              name: "JamaicaTools",
            },
          },
        ]}
      />
      <Hero />
      <SearchBar />
      <BusinessPathways />
      <Categories />
      <EverydayToolsHome />
      <FeaturedTools />
      <LatestArticles />
      <CTA />
    </>
  );
}

export default Home;