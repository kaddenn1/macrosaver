import type { Metadata } from "next";
import Link from "next/link";
import BestPickCard from "@/components/BestPickCard";
import { products } from "@/data/products";
import { BEST_PICKS_UPDATED, BEST_PICK_SECTIONS } from "@/lib/best-picks";
import { BEST_VALUE_ARTICLES } from "@/lib/best-value";
import { BRAND_COMPARISON_ARTICLES } from "@/lib/brand-comparison";
import { serializeJsonLd } from "@/lib/json-ld";
import { AMAZON_ASSOCIATE_ACTIVE, SITE_URL } from "@/lib/site";

const title = "Best Protein, Creatine & Pre-Workout Picks";
const description =
  "Our top picks for 30g+ protein, 20–29g protein, clear protein, zero sugar protein, protein bars, creatine, pre-workout, electrolytes, and collagen.";

export const metadata: Metadata = {
  title: `${title} | MacroSaver`,
  description,
  alternates: { canonical: `${SITE_URL}/best` },
  openGraph: { title: `${title} | MacroSaver`, description, url: `${SITE_URL}/best` },
};

const updatedLabel = new Date(`${BEST_PICKS_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export default function BestPicksPage() {
  const uniqueIds = [
    ...new Set(BEST_PICK_SECTIONS.flatMap((section) => section.picks.map((p) => p.productId))),
  ];
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: title,
    itemListElement: uniqueIds.map((id, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/product/${id}`,
      name: products.find((p) => p.id === id)?.name,
    })),
  };

  return (
    <main className="min-h-screen font-sans text-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListJsonLd) }}
      />
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">Best Picks</h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-gray-300">
            {`Our top picks in each category, chosen from ${products.length} products by what’s on the label.`}
          </p>
          <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-gray-400">
            {AMAZON_ASSOCIATE_ACTIVE && "As an Amazon Associate I earn from qualifying purchases. "}
            We may earn a commission from links marked “paid link.” Updated{" "}
            <time dateTime={BEST_PICKS_UPDATED}>{updatedLabel}</time>.
          </p>
        </header>

        <nav aria-label="Jump to a category" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {BEST_PICK_SECTIONS.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="block rounded-lg border border-gray-700 bg-[#111] px-4 py-2.5 text-sm font-bold text-gray-100 transition-colors hover:border-[#a3e635] hover:text-[#a3e635]"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {BEST_PICK_SECTIONS.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-24 pt-14"
          >
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h2 id={`${section.id}-heading`} className="text-3xl font-black tracking-tight text-white">
                {section.title}
              </h2>
              <Link
                href={section.browseHref}
                className="py-2 text-sm font-bold text-gray-300 underline hover:text-white"
              >
                Browse all
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {section.picks.map((pick) => (
                <BestPickCard key={pick.productId} pick={pick} sectionId={section.id} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-20 border-t border-gray-800 pt-10" aria-labelledby="how-we-pick">
          <h2 id="how-we-pick" className="text-2xl font-black text-white">
            How we pick
          </h2>
          <p className="mt-3 max-w-[70ch] leading-relaxed text-gray-300">
            We compare what the labels say: protein, calories, sugar, caffeine, and the dose of each
            key ingredient. We have not lab-tested or taste-tested these products. Labels change, so
            check yours before buying.{" "}
            <Link href="/about#corrections" className="underline hover:text-white">
              Report a correction
            </Link>
            .
          </p>
        </section>

        <section className="mt-12" aria-labelledby="full-rankings">
          <h2 id="full-rankings" className="text-2xl font-black text-white">
            Full rankings
          </h2>
          <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {[...BEST_VALUE_ARTICLES, ...BRAND_COMPARISON_ARTICLES].map((article) => (
              <li key={article.slug} className="border-b border-gray-800">
                <Link
                  href={`/best/${article.slug}`}
                  className="block py-3 font-bold text-gray-200 hover:text-[#a3e635]"
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
