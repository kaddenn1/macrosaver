import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import {
  extractFlavor,
  supportsServingMetrics,
} from "@/lib/macrosaver-engine";
import type { Product } from "@/data/types";
import type { PickStat } from "@/lib/best-picks";
import { getTheme } from "@/lib/theme";
import { APPROVAL_BADGES } from "@/lib/approvals";
import { capitalize, readStat } from "@/components/BestPickCard";
import CompareButton from "@/components/CompareButton";
import {
  applyCatalogQuery,
  CATALOG_PAGE_SIZE,
  getCatalogQueryString,
  parseCatalogQuery,
} from "@/lib/catalog-query";

/** The number shoppers in each category look for first. */
const LEAD_STAT: Record<string, PickStat> = {
  creatine: "creatine",
  "pre-workout": "caffeine",
  electrolytes: "sodium",
};

/** Up to two label facts for a product card, skipping anything the label data doesn't have. */
function getCardFacts(product: Product) {
  if (!supportsServingMetrics(product)) return [];
  const lead = LEAD_STAT[product.category] ?? "protein";
  const stats: PickStat[] = [lead, "calories", "servings"];
  return stats
    .filter((stat) => stat !== "protein" || product.nutrition.proteinGrams > 0)
    .map((stat) => readStat(product, stat))
    .filter((fact) => fact !== null)
    .slice(0, 2);
}

interface ChampionsProps {
  filterCategory?: string;
  filterBrand?: string;
  searchParams?: { [key: string]: string | string[] | undefined };
  /** Caps how many products are shown (e.g. a 4-up homepage preview row). */
  limit?: number;
  title?: string;
  viewAllHref?: string;
  paginationPath?: string;
}

export default function Champions({
  filterCategory,
  filterBrand,
  searchParams,
  limit,
  title = "Products",
  viewAllHref,
  paginationPath,
}: ChampionsProps) {
  let displayProducts = [...products] as Product[];

  if (filterCategory) {
    const target = filterCategory.toLowerCase();
    displayProducts = displayProducts.filter(
      (p) =>
        p.category.toLowerCase() === target ||
        p.additionalCategories?.some((c) => c.toLowerCase() === target)
    );
  }

  if (filterBrand) {
    const target = filterBrand.toLowerCase();
    displayProducts = displayProducts.filter((p) => p.brand.toLowerCase() === target);
  }

  const scopedProducts = displayProducts;
  const allowedFlavors = filterCategory
    ? Array.from(
        new Set(
          scopedProducts
            .map((product) => extractFlavor(product.name))
            .filter((flavor): flavor is string => flavor !== null)
        )
      )
    : [];
  const isProteinCategory = filterCategory === "protein";
  const hasListingControls = !filterBrand;
  const query = parseCatalogQuery(searchParams, {
    allowSearch: hasListingControls,
    allowProteinFilters: isProteinCategory,
    allowedFlavors,
  });

  displayProducts = applyCatalogQuery(scopedProducts, query);

  const totalMatches = displayProducts.length;
  const totalPages = limit ? 1 : Math.max(1, Math.ceil(totalMatches / CATALOG_PAGE_SIZE));
  const currentPage = Math.min(query.page, totalPages);

  if (limit) {
    displayProducts = displayProducts.slice(0, limit);
  } else {
    const pageStart = (currentPage - 1) * CATALOG_PAGE_SIZE;
    displayProducts = displayProducts.slice(pageStart, pageStart + CATALOG_PAGE_SIZE);
  }

  const pageStart = totalMatches === 0 ? 0 : (currentPage - 1) * CATALOG_PAGE_SIZE + 1;
  const pageEnd = Math.min(currentPage * CATALOG_PAGE_SIZE, totalMatches);
  const pageHref = (page: number) => {
    const queryString = getCatalogQueryString(query, page);
    return `${paginationPath ?? ""}${queryString ? `?${queryString}` : ""}` || "/";
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex justify-between items-end border-b border-gray-800 pb-2">
        <h2 className="text-xl font-black text-white flex items-center gap-2">
          {title}
          <span className="text-xs font-medium tracking-normal text-gray-400">
            ({limit && totalMatches > displayProducts.length
              ? `${displayProducts.length} of ${totalMatches}`
              : totalPages > 1
                ? `${pageStart}–${pageEnd} of ${totalMatches}`
                : totalMatches})
          </span>
        </h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="text-xs text-gray-400 hover:text-white uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a3e635]"
          >
            View All →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-400 text-sm border-2 border-dashed border-gray-800 rounded-xl">
            No products found matching those filters. Try adjusting your selections!
          </div>
        )}

        {displayProducts.map((item) => {
          const cardFacts = getCardFacts(item);

          const theme = getTheme(item.category);

          return (<div
              key={item.id}
              className={`bg-panel border border-gray-800 rounded-xl overflow-hidden transition-all duration-300 group flex flex-col relative ${theme.hoverBorder} ${theme.glow}`}
            >
              <CompareButton productId={item.id} productName={item.name} />

              <Link
                href={`/product/${item.id}`}
                className="flex flex-1 flex-col rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
                aria-label={`View details for ${item.name}`}
              >
              <div className="h-48 bg-white flex items-center justify-center border-b border-gray-800 relative">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 399px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                ) : (
                  <div className="text-center opacity-50 group-hover:opacity-100 transition-opacity">
                    <div className={`w-8 h-10 mx-auto mb-2 border-2 rounded-sm ${theme.border}`}>
                      <div className="w-full h-2 border-b-2 bg-gray-800 border-inherit rounded-t-sm" />
                    </div>
                    <span className={`text-[10px] font-bold tracking-widest uppercase ${theme.text}`}>
                      {item.category}
                    </span>
                  </div>
                )}
                {item.approvedBy && item.approvedBy.length > 0 && (
                  <div className="absolute bottom-2 left-2 z-10 flex gap-1">
                    {item.approvedBy
                      .filter((key) => APPROVAL_BADGES[key])
                      .map((key) => (
                        <div key={key} className="relative h-5 w-24 drop-shadow-md">
                          <Image src={APPROVAL_BADGES[key]} alt={`${key} community endorsement badge`} fill sizes="96px" className="object-contain" />
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <div className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${theme.text}`}>
                  {item.brand}
                </div>
                <h3 className="text-sm font-bold text-white leading-snug mb-2 line-clamp-2 flex-1">
                  {item.name}
                </h3>

                {cardFacts.length > 0 && (
                  <dl className="mt-auto bg-white px-3 pb-1 text-black">
                    {cardFacts.map((fact, index) => (
                      <div
                        key={fact.label}
                        className={`flex items-baseline justify-between gap-2 py-1.5 ${
                          index === 0 ? "border-t-[6px] border-black" : "border-t border-black/40"
                        }`}
                      >
                        <dt className="text-sm font-bold">{capitalize(fact.label)}</dt>
                        <dd className={`font-black tabular-nums ${index === 0 ? "text-2xl leading-none" : "text-sm"}`}>
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className={`w-full mt-4 py-2.5 text-sm font-extrabold text-black rounded transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 ${theme.bg} ${theme.hoverBg}`}>
                  See the full label
                </div>
              </div>
              </Link>
            </div>
          );
        })}
      </div>

      {!limit && totalPages > 1 && (
        <nav
          aria-label="Product result pages"
          className="mt-10 flex items-center justify-center gap-4 border-t border-gray-800 pt-6"
        >
          {currentPage > 1 ? (
            <Link
              href={pageHref(currentPage - 1)}
              scroll={false}
              className="inline-flex min-h-11 items-center rounded border border-gray-700 px-4 text-xs font-bold uppercase tracking-wider text-gray-200 hover:border-[#a3e635] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
            >
              ← Previous
            </Link>
          ) : (
            <span className="inline-flex min-h-11 items-center px-4 text-xs font-bold uppercase tracking-wider text-gray-600">
              ← Previous
            </span>
          )}
          <span className="text-xs text-gray-400" aria-current="page">
            Page {currentPage} of {totalPages}
          </span>
          {currentPage < totalPages ? (
            <Link
              href={pageHref(currentPage + 1)}
              scroll={false}
              className="inline-flex min-h-11 items-center rounded border border-gray-700 px-4 text-xs font-bold uppercase tracking-wider text-gray-200 hover:border-[#a3e635] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a3e635]"
            >
              Next →
            </Link>
          ) : (
            <span className="inline-flex min-h-11 items-center px-4 text-xs font-bold uppercase tracking-wider text-gray-600">
              Next →
            </span>
          )}
        </nav>
      )}
    </div>
  );
}
