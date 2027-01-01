import { Link, useParams } from "react-router-dom";
import SEO from "../components/seo/SEO";
import StructuredData from "../components/seo/StructuredData";
import NotFound from "./NotFound";

import CurrencyConverter from "../components/calculators/CurrencyConverter";
import IncomeTaxCalculator from "../components/calculators/IncomeTaxCalculator";
import LoanCalculator from "../components/calculators/LoanCalculator";
import NISCalculator from "../components/calculators/NISCalculator";
import SalaryCalculator from "../components/calculators/SalaryCalculator";
import BMICalculator from "../components/calculators/BMICalculator";

import ToolInformation from "../components/tools/ToolInformation";
import ToolFAQ from "../components/tools/ToolFAQ";
import RelatedTools from "../components/tools/RelatedTools";

import FileUtility from "../components/tools/FileUtility";
import { imageSlugs, pdfSlugs } from "../data/toolAvailability";

import tools from "../data/tools";
import { getToolContent } from "../data/toolContent";

import { WordCounter, PercentageCalculator, AgeCalculator, DateCalculator, UnitConverter, RandomNumberGenerator, QRCodeGenerator } from "../components/tools/everyday/EverydayTools";

import { InvoiceGenerator, WorkHoursCalculator, TipCalculator } from "../components/tools/everyday/BusinessTools";

const toolComponents = {
  "invoice-generator": InvoiceGenerator,
  "work-hours-calculator": WorkHoursCalculator,
  "tip-calculator": TipCalculator,
  "word-counter": WordCounter,
  "percentage-calculator": PercentageCalculator,
  "age-calculator": AgeCalculator,
  "date-calculator": DateCalculator,
  "unit-converter": UnitConverter,
  "random-number-generator": RandomNumberGenerator,
  "qr-code-generator": QRCodeGenerator,
  "loan-calculator": LoanCalculator,
  "salary-calculator": SalaryCalculator,
  "income-tax-calculator": IncomeTaxCalculator,
  "currency-converter": CurrencyConverter,
  "nis-calculator": NISCalculator,
  "bmi-calculator": BMICalculator,

  ...Object.fromEntries([...imageSlugs, ...pdfSlugs].map(slug => [slug, FileUtility])),

};

function ToolDetails() {
  const { slug } = useParams();

  const tool = tools.find((item) => item.slug === slug);

  if (!tool) {
    return <NotFound />;
  }

  const ToolComponent = toolComponents[tool.slug];
  const content = getToolContent(tool.slug);

  const toolUrl = `https://jamaicatools.com/tools/${tool.slug}`;

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: tool.title,
      url: toolUrl,
      description: tool.seoDescription || tool.description,
      applicationCategory: tool.category,
      operatingSystem: "Any",
      browserRequirements: "Requires a modern web browser",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      publisher: {
        "@type": "Organization",
        name: "JamaicaTools",
        url: "https://jamaicatools.com/",
      },
      keywords: tool.keywords?.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://jamaicatools.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Tools",
          item: "https://jamaicatools.com/tools",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: tool.title,
          item: toolUrl,
        },
      ],
    },
  ];

  if (content?.faqs?.length) {
    structuredData.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return (
    <>
      <SEO
        title={tool.seoTitle || tool.title}
        description={tool.seoDescription || tool.description}
        canonical={`/tools/${tool.slug}`}
        keywords={tool.keywords}
      />

      <StructuredData data={structuredData} />

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Link
            to="/tools"
            className="font-semibold text-green-700 transition hover:text-green-800"
          >
            ← Back to all tools
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
            <div className="min-w-0">
              <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                {tool.category}
              </p>

              <h1 className="mt-3 text-4xl font-bold text-slate-900 md:text-5xl">
                <span aria-hidden="true">{tool.icon}</span>{" "}
                {tool.title}
              </h1>

              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                {tool.description}
              </p>

              <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
                <ToolComponent key={tool.slug} slug={tool.slug} />
              </div>
            </div>

            <aside className="h-fit rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-slate-900">
                Tool information
              </h2>

              <dl className="mt-5 space-y-5 text-sm">
                <div>
                  <dt className="font-semibold text-slate-900">
                    Category
                  </dt>

                  <dd className="mt-1 text-slate-600">
                    {tool.category}
                  </dd>
                </div>

                <div>
                  <dt className="font-semibold text-slate-900">
                    Cost
                  </dt>

                  <dd className="mt-1 text-slate-600">
                    Free to use
                  </dd>
                </div>

                <div>
                  <dt className="font-semibold text-slate-900">
                    Availability
                  </dt>

                  <dd className="mt-1 text-slate-600">
                    Online through a modern web browser
                  </dd>
                </div>

                {content?.reviewedDate && (
                  <div>
                    <dt className="font-semibold text-slate-900">
                      Content reviewed
                    </dt>

                    <dd className="mt-1 text-slate-600">
                      {content.reviewedDate}
                    </dd>
                  </div>
                )}

                {(tool.keywords ?? []).length > 0 && (
                  <div>
                    <dt className="font-semibold text-slate-900">
                      Topics
                    </dt>

                    <dd className="mt-3">
                      <div className="flex flex-wrap gap-2">
                        {tool.keywords.map((keyword) => (
                          <span
                            key={keyword}
                            className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 border-t border-slate-200 pt-5">
                <p className="text-sm leading-6 text-slate-500">
                  JamaicaTools provides this tool for general informational
                  and planning purposes. Verify important results before
                  making financial, legal, medical or other significant
                  decisions.
                </p>
              </div>
            </aside>
          </div>

          {content && (
            <div className="mx-auto max-w-5xl">
              <ToolInformation content={content} />

              {["invoice-generator", "work-hours-calculator"].includes(tool.slug) && (
                <aside className="mt-8 rounded-3xl border border-green-200 bg-white p-6">
                  <h2 className="text-xl font-bold text-slate-900">From work hours to a client invoice</h2>
                  <p className="mt-2 text-slate-600">Follow a worked example using a timesheet, an hourly rate, a discount and an outstanding balance.</p>
                  <Link to="/blog/how-to-invoice-a-client-for-hourly-work" className="mt-3 inline-block font-semibold text-green-700 hover:text-green-800">Read the invoicing guide →</Link>
                </aside>
              )}
              {["invoice-generator","work-hours-calculator","qr-code-generator"].includes(tool.slug) && (
                <div className="mt-6"><Link to="/business" className="font-semibold text-green-700 hover:text-green-800">Explore more business tools →</Link></div>
              )}
              <ToolFAQ faqs={content.faqs} />
            </div>
          )}

          <RelatedTools tool={tool} />
        </div>
      </section>
    </>
  );
}

export default ToolDetails;
