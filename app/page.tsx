import type { Metadata } from "next";
import Link from "next/link";
import Champions from "@/components/Champions";
import HomeFrontPage from "@/components/HomeFrontPage";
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
      <div className="mx-auto w-full max-w-[1300px] px-4 pb-24 sm:px-6 lg:px-8">
        <nav aria-label="Popular picks" className="border-b border-gray-800">
          <ul className="flex gap-6 overflow-x-auto whitespace-nowrap py-1 [scrollbar-width:none]">
            {BEST_PICK_SECTIONS.map((section) => (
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

        {/* The search box stays in the same place in both views so typing never loses focus. */}
        <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
          <h1 className="text-xl font-black tracking-tight text-white sm:text-2xl">
            {hasListingIntent ? "Search results" : "The best supplements, picked by the label"}
          </h1>
          <SearchBar />
        </div>

        {hasListingIntent ? (
          <Champions searchParams={resolvedSearchParams} title="Matching products" paginationPath="/" />
        ) : (
          <HomeFrontPage />
        )}
      </div>
    </main>
  );
}
