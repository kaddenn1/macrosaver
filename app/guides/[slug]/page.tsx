import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Champions from "@/components/Champions";
import {
  GuideBarChart,
  GuideDataTable,
  GuideDecisions,
  GuideHeading,
  GuideLabelWalkthrough,
  GuidePicks,
} from "@/components/guides/GuideBlocks";
import GuideText from "@/components/guides/GuideText";
import { products } from "@/data/products";
import { getBestValueArticlesByCategory } from "@/lib/best-value";
import { BRAND_COMPARISON_ARTICLES } from "@/lib/brand-comparison";
import {
  GUIDES,
  GUIDES_UPDATED,
  GUIDE_SOURCES,
  getGuideBySlug,
  getGuideReadingMinutes,
  getGuideSources,
  guideAnchor,
  plainGuideText,
} from "@/lib/guides";
import { serializeJsonLd } from "@/lib/json-ld";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const LABEL_GUIDE_SLUG = "how-to-read-supplement-labels";

const updatedLabel = new Date(`${GUIDES_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  const title = `${guide.title} | ${SITE_NAME}`;

  return {
    title,
    description: guide.summary,
    alternates: { canonical: `${SITE_URL}/guides/${slug}` },
    openGraph: { type: "article", title, description: guide.summary, url: `${SITE_URL}/guides/${slug}` },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const sources = getGuideSources(guide);
  const productCount = guide.category
    ? products.filter((product) => product.category === guide.category).length
    : products.length;
  const relatedArticles = guide.category
    ? [
        ...getBestValueArticlesByCategory(guide.category),
        ...BRAND_COMPARISON_ARTICLES.filter((a) => a.category === guide.category),
      ]
    : [];
  const otherGuides = GUIDES.filter((other) => other.slug !== guide.slug);

  const contents = [
    guide.decisions?.heading,
    guide.label?.heading,
    guide.chart?.heading,
    ...guide.sections.map((section) => section.heading),
    "Mistakes to avoid",
    "Checklist before you buy",
    "Questions people ask",
    "Sources and how we work",
  ].filter((heading) => heading !== undefined);

  const pageUrl = `${SITE_URL}/guides/${slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    dateModified: GUIDES_UPDATED,
    mainEntityOfPage: pageUrl,
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    citation: sources.map((id) => GUIDE_SOURCES[id].url),
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: plainGuideText(faq.answer) },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
    ],
  };

  const contentsList = (
    <ol className="space-y-0.5">
      {contents.map((heading) => (
        <li key={heading}>
          <a
            href={`#${guideAnchor(heading)}`}
            className="block py-1.5 text-[15px] leading-snug text-gray-300 hover:text-white hover:underline"
          >
            {heading}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <main className="min-h-screen font-sans text-gray-100">
      {[articleJsonLd, faqJsonLd, breadcrumbJsonLd].map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
        />
      ))}

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-20 pt-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: guide.title },
          ]}
        />

        <header className="max-w-[820px]">
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl">{guide.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-200 sm:text-xl">{guide.summary}</p>
          <p className="mt-5 text-sm leading-relaxed text-gray-400">
            Updated <time dateTime={GUIDES_UPDATED}>{updatedLabel}</time>. {getGuideReadingMinutes(guide)} minute read.{" "}
            {`Based on the ${productCount} products we list${guide.category ? " in this category" : ""} and `}
            <a href="#sources-and-how-we-work" className="underline hover:text-white">
              {sources.length} sources
            </a>
            .
          </p>
        </header>

        <div className={`mt-10 grid gap-8 ${guide.pickIds.length > 0 ? "lg:grid-cols-[1.25fr_1fr]" : ""}`}>
          <section aria-labelledby="short-version" className="bg-[#a3e635] p-6 text-black sm:p-8">
            <h2 id="short-version" className="text-2xl font-black tracking-tight sm:text-3xl">
              The short version
            </h2>
            <ul className={`mt-4 ${guide.pickIds.length > 0 ? "" : "gap-x-10 md:grid md:grid-cols-2"}`}>
              {guide.short.map((point) => (
                <li
                  key={point}
                  className="border-t-2 border-black py-3 text-[17px] font-medium leading-relaxed [&_a]:text-black [&_a]:underline"
                >
                  <GuideText text={point} sources={sources} />
                </li>
              ))}
            </ul>
          </section>

          {guide.pickIds.length > 0 && (
            <section aria-labelledby="our-picks">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 id="our-picks" className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Our picks
                </h2>
                <Link href="/best" className="py-1 text-sm font-bold text-gray-300 underline hover:text-white">
                  See all picks
                </Link>
              </div>
              <GuidePicks pickIds={guide.pickIds} />
            </section>
          )}
        </div>

        <details className="mt-8 border-y border-gray-800 lg:hidden">
          <summary className="cursor-pointer py-4 text-lg font-extrabold text-white">In this guide</summary>
          <nav aria-label="In this guide" className="pb-4">
            {contentsList}
          </nav>
        </details>

        <div className="mt-14 grid gap-x-14 lg:grid-cols-[230px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <nav
              aria-label="In this guide"
              className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto border-t-8 border-gray-100 pt-3"
            >
              <p className="mb-2 text-lg font-extrabold text-white">In this guide</p>
              {contentsList}
            </nav>
          </aside>

          <div className="min-w-0 space-y-16">
            {guide.decisions && (
              <section>
                <GuideHeading id={guideAnchor(guide.decisions.heading)}>{guide.decisions.heading}</GuideHeading>
                <GuideDecisions rows={guide.decisions.rows} />
              </section>
            )}

            {guide.label && (
              <section>
                <GuideHeading id={guideAnchor(guide.label.heading)}>{guide.label.heading}</GuideHeading>
                <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-gray-300">{guide.label.intro}</p>
                <GuideLabelWalkthrough label={guide.label} sources={sources} />
                {guide.slug !== LABEL_GUIDE_SLUG && (
                  <p className="mt-6 text-[17px] text-gray-300">
                    <Link href={`/guides/${LABEL_GUIDE_SLUG}`} className="font-bold text-white underline hover:text-[#a3e635]">
                      Read the full guide to supplement labels
                    </Link>
                  </p>
                )}
              </section>
            )}

            {guide.chart && (
              <section>
                <GuideHeading id={guideAnchor(guide.chart.heading)}>{guide.chart.heading}</GuideHeading>
                <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-gray-300">{guide.chart.takeaway}</p>
                <GuideBarChart chart={guide.chart} />
              </section>
            )}

            {guide.sections.map((section) => (
              <section key={section.heading}>
                <GuideHeading id={guideAnchor(section.heading)}>{section.heading}</GuideHeading>
                <div className="mt-4 max-w-[68ch] space-y-4 text-[17px] leading-relaxed text-gray-300">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>
                      <GuideText text={paragraph} sources={sources} />
                    </p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 max-w-[68ch] list-disc space-y-3 pl-5 text-[17px] leading-relaxed text-gray-300 marker:text-[#a3e635]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>
                        <GuideText text={bullet} sources={sources} />
                      </li>
                    ))}
                  </ul>
                )}
                {section.table && <GuideDataTable table={section.table} sources={sources} />}
                {section.after && (
                  <div className="mt-5 max-w-[68ch] space-y-4 text-[17px] leading-relaxed text-gray-300">
                    {section.after.map((paragraph) => (
                      <p key={paragraph}>
                        <GuideText text={paragraph} sources={sources} />
                      </p>
                    ))}
                  </div>
                )}
              </section>
            ))}

            <section>
              <GuideHeading id="mistakes-to-avoid">Mistakes to avoid</GuideHeading>
              <div className="mt-2">
                {guide.mistakes.map((mistake) => (
                  <div key={mistake.title} className="grid gap-x-8 gap-y-1 border-b border-gray-800 py-5 sm:grid-cols-[1fr_1.8fr]">
                    <h3 className="text-lg font-extrabold leading-snug text-white">{mistake.title}</h3>
                    <p className="text-[17px] leading-relaxed text-gray-300">
                      <GuideText text={mistake.body} sources={sources} />
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <GuideHeading id="checklist-before-you-buy">Checklist before you buy</GuideHeading>
              <ul className="mt-3">
                {guide.checklist.map((item) => (
                  <li key={item} className="border-b border-gray-800">
                    <label className="flex cursor-pointer items-start gap-4 py-3.5 text-[17px] leading-relaxed text-gray-200 has-[:checked]:text-gray-500">
                      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#a3e635]" />
                      {item}
                    </label>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <GuideHeading id="questions-people-ask">Questions people ask</GuideHeading>
              <div className="mt-2">
                {guide.faqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-gray-800">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-lg font-extrabold leading-snug text-white [&::-webkit-details-marker]:hidden">
                      <h3>{faq.question}</h3>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="mt-1.5 h-4 w-4 shrink-0 stroke-[#a3e635] stroke-[2.5] transition-transform group-open:rotate-45"
                      >
                        <path d="M8 1v14M1 8h14" />
                      </svg>
                    </summary>
                    <p className="max-w-[68ch] pb-5 text-[17px] leading-relaxed text-gray-300">
                      <GuideText text={faq.answer} sources={sources} />
                    </p>
                  </details>
                ))}
              </div>
            </section>

            <section>
              <GuideHeading id="sources-and-how-we-work">Sources and how we work</GuideHeading>
              <div className="mt-4 max-w-[68ch] space-y-4 leading-relaxed text-gray-300">
                <p>
                  Product numbers come from each product’s label. We compare labels. We have not lab-tested or
                  taste-tested these products. Labels change, so check yours before buying.
                </p>
                <p>
                  This guide is general information, not medical advice. Spot a mistake?{" "}
                  <Link href="/about#corrections" className="underline hover:text-white">
                    Report a correction
                  </Link>
                  .
                </p>
              </div>
              <ol className="mt-6 space-y-3">
                {sources.map((id, index) => {
                  const source = GUIDE_SOURCES[id];
                  return (
                    <li key={id} id={`source-${id}`} className="flex scroll-mt-28 gap-3 leading-relaxed target:bg-panel">
                      <span className="w-6 shrink-0 text-right font-extrabold tabular-nums text-[#a3e635]">{index + 1}</span>
                      <span className="min-w-0 text-gray-300">
                        <a href={source.url} target="_blank" rel="noopener" className="font-bold text-gray-100 underline hover:text-white">
                          {source.title}
                        </a>
                        <br />
                        {source.publisher}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="grid gap-x-10 gap-y-10 md:grid-cols-2">
              {relatedArticles.length > 0 && (
                <div>
                  <h2 className="text-xl font-black text-white">Rankings in this category</h2>
                  <ul className="mt-2">
                    {relatedArticles.map((article) => (
                      <li key={article.slug} className="border-b border-gray-800">
                        <Link href={`/best/${article.slug}`} className="block py-3 font-bold text-gray-200 hover:underline">
                          {article.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h2 className="text-xl font-black text-white">More guides</h2>
                <ul className="mt-2">
                  {otherGuides.map((other) => (
                    <li key={other.slug} className="border-b border-gray-800">
                      <Link href={`/guides/${other.slug}`} className="block py-3 font-bold text-gray-200 hover:underline">
                        {other.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>

      {guide.category && (
        <div className="mx-auto w-full max-w-[1200px] px-4 pb-24 sm:px-6 lg:px-8">
          <Champions
            filterCategory={guide.category}
            limit={3}
            title={`Browse ${guide.categoryLabel}`}
            viewAllHref={`/category/${guide.category}`}
          />
        </div>
      )}
    </main>
  );
}
