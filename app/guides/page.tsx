import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { BEST_PICK_SECTIONS } from "@/lib/best-picks";
import { getGuideProduct } from "@/lib/guide-stats";
import { GUIDES, GUIDES_UPDATED, getGuideReadingMinutes, getGuideSources, guideAnchor, type Guide } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

const title = "Supplement Buying Guides";
const description =
  "How to choose protein, creatine, pre-workout, and electrolytes, and how to read any supplement label. Real label numbers, cited sources, and no hype.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/guides` },
  openGraph: { title: `${title} | MacroSaver`, description, url: `${SITE_URL}/guides` },
};

const updatedLabel = new Date(`${GUIDES_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const labelGuide = GUIDES.find((guide) => !guide.category);
const categoryGuides = GUIDES.filter((guide) => guide.category);
const sourceCount = new Set(GUIDES.flatMap(getGuideSources)).size;

/** Wide photos with the product in the middle fill their space instead of shrinking. */
const isCropped = (id: string) =>
  BEST_PICK_SECTIONS.some((section) => section.picks.some((pick) => pick.productId === id && pick.cropPhoto));

function GuideFacts({ guide }: { guide: Guide }) {
  return `${getGuideReadingMinutes(guide)} minute read, ${getGuideSources(guide).length} sources`;
}

export default function GuidesPage() {
  return (
    <main className="min-h-screen font-sans text-gray-100">
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        <header className="max-w-[760px]">
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl">Buying Guides</h1>
          <p className="mt-5 text-lg leading-relaxed text-gray-200 sm:text-xl">
            What to look for, what to ignore, and how to tell from the label. Built on the labels of {products.length} products
            and {sourceCount} studies, position statements, and government sources.
          </p>
          <p className="mt-4 text-sm text-gray-400">
            Updated <time dateTime={GUIDES_UPDATED}>{updatedLabel}</time>
          </p>
        </header>

        {labelGuide && (
          <Link
            href={`/guides/${labelGuide.slug}`}
            className="group mt-10 grid gap-x-12 gap-y-8 bg-[#a3e635] p-6 text-black sm:p-10 md:grid-cols-[1.4fr_1fr] md:items-center"
          >
            <div>
              <h2 className="text-3xl font-black leading-[1.05] tracking-tight group-hover:underline sm:text-5xl">
                {labelGuide.title}
              </h2>
              <p className="mt-4 text-lg font-medium leading-relaxed">{labelGuide.summary}</p>
              <p className="mt-5 text-sm font-bold">
                Start here. <GuideFacts guide={labelGuide} />
              </p>
            </div>
            <div aria-hidden="true" className="bg-white p-1.5">
              <div className="border-2 border-black p-3">
                <p className="border-b-8 border-black pb-1 text-3xl font-black tracking-tight">Supplement Facts</p>
                {["How big is one serving?", "How much of the main ingredient?", "Is anything hidden in a blend?", "What are the other ingredients?"].map(
                  (question, index) => (
                    <p key={question} className="flex gap-2 border-b border-black/40 py-2 font-bold last:border-b-0 last:pb-0">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-black text-xs font-black text-white">
                        {index + 1}
                      </span>
                      {question}
                    </p>
                  )
                )}
              </div>
            </div>
          </Link>
        )}

        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {categoryGuides.map((guide) => (
            <article key={guide.slug} className="flex flex-col">
              <Link href={`/guides/${guide.slug}`} className="group">
                <div aria-hidden="true" className="flex h-48 gap-2 bg-white p-4">
                  {guide.pickIds.map((id) => {
                    const { image } = getGuideProduct(id);
                    return (
                      <span key={id} className="relative flex-1">
                        {image && (
                          <Image src={image} alt="" fill className={isCropped(id) ? "object-cover" : "object-contain"} sizes="(max-width: 768px) 33vw, 190px" />
                        )}
                      </span>
                    );
                  })}
                </div>
                <h2 className="mt-5 text-2xl font-black leading-tight tracking-tight text-white group-hover:underline sm:text-3xl">
                  {guide.title}
                </h2>
              </Link>
              <p className="mt-3 text-[17px] leading-relaxed text-gray-300">{guide.summary}</p>
              <ul className="mt-4 border-t border-gray-800">
                {guide.sections.slice(0, 3).map((section) => (
                  <li key={section.heading} className="border-b border-gray-800">
                    <Link
                      href={`/guides/${guide.slug}#${guideAnchor(section.heading)}`}
                      className="block py-2.5 font-bold text-gray-200 hover:underline"
                    >
                      {section.heading}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-gray-400">
                <GuideFacts guide={guide} />
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
