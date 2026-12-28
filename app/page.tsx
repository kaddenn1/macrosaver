import type { Metadata } from "next";
import Link from "next/link";
import Champions from "@/components/Champions";
import HomeFrontPage, { PROTEIN_CHOICES } from "@/components/HomeFrontPage";
import SearchBar from "@/components/SearchBar";
import { BEST_PICK_SECTIONS } from "@/lib/best-picks";
import { parseCatalogQuery } from "@/lib/catalog-query";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const HOME_TITLE = `${SITE_NAME} | Best Protein, Creatine & Pre-Workout Picks`;
const HOME_DESCRIPTION =
  "The best protein powders, shakes, creatine, pre-workout, and electrolytes, picked by what's on the label. Plus high-protein recipes and buying guides.";

type HomeSearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

export async function generateMetadata({
  searchParams,
}: {
  searchParams: HomeSearchParams;
}): Promise<Metadata> {
  const hasQuery = Object.keys(await searchParams).length > 0;

  return {
    title: { absolute: HOME_TITLE },
    description: HOME_DESCRIPTION,
    alternates: { canonical: SITE_URL },
    robots: hasQuery ? { index: false, follow: true } : undefined,
    openGraph: {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url: SITE_URL,
    },
  };
}

export default async function Home({ searchParams }: { searchParams: HomeSearchParams }) {
  const resolvedSearchParams = await searchParams;
  const { hasListingIntent } = parseCatalogQuery(resolvedSearchParams, { allowSearch: true });

  return (
    <main className="min-h-screen font-sans text-gray-100">
      {/* The search box stays in the same place in both views so typing never loses focus. */}
      <div className="mx-auto flex w-full max-w-[1300px] flex-col justify-between gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:gap-8 lg:px-8">
        {hasListingIntent ? (
          <h1 className="text-2xl font-black tracking-tight text-white">Search results</h1>
        ) : (
          <nav aria-label="More picks" className="min-w-0">
            <ul className="flex gap-6 overflow-x-auto whitespace-nowrap [scrollbar-width:none]">
              {BEST_PICK_SECTIONS.filter((section) => !PROTEIN_CHOICES.includes(section.id)).map((section) => (
                <li key={section.id}>
                  <Link
                    href={`/best#${section.id}`}
                    className="block py-3 text-sm font-bold text-gray-300 hover:text-[#a3e635]"
                  >
                    {section.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <SearchBar />
      </div>

      {hasListingIntent ? (
        <div className="mx-auto w-full max-w-[1300px] px-4 pb-24 pt-4 sm:px-6 lg:px-8">
          <Champions searchParams={resolvedSearchParams} title="Matching products" paginationPath="/" />
        </div>
      ) : (
        <HomeFrontPage />
      )}
    </main>
  );
}
