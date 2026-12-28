import Image from "next/image";
import Link from "next/link";
import RetailerClickButton from "@/components/RetailerClickButton";
import { products } from "@/data/products";
import type { NutritionFacts, Product } from "@/data/types";
import type { BestPick, PickStat } from "@/lib/best-picks";
import { extractFlavor, getProductFamilyKey } from "@/lib/macrosaver-engine";

const catalog = products as Product[];

const NUTRITION_STATS: Record<
  Exclude<PickStat, "servings">,
  { key: keyof NutritionFacts; unit: string; label: string }
> = {
  protein: { key: "proteinGrams", unit: "g", label: "protein" },
  calories: { key: "calories", unit: "", label: "calories" },
  sugar: { key: "sugarGrams", unit: "g", label: "sugar" },
  sodium: { key: "sodiumMilligrams", unit: "mg", label: "sodium" },
  caffeine: { key: "caffeineMilligrams", unit: "mg", label: "caffeine" },
  creatine: { key: "creatineGrams", unit: "g", label: "creatine" },
};

export function readStat(product: Product, stat: PickStat): { value: string; label: string } | null {
  if (stat === "servings") return { value: String(product.servings), label: "servings" };
  const { key, unit, label } = NUTRITION_STATS[stat];
  const value = product.nutrition[key];
  return value === undefined ? null : { value: `${value}${unit}`, label };
}

function getOtherFlavors(product: Product): string[] {
  const family = getProductFamilyKey(product);
  const own = extractFlavor(product.name);
  const flavors = catalog
    .filter((p) => getProductFamilyKey(p) === family)
    .map((p) => extractFlavor(p.name))
    .filter((f): f is string => !!f && f !== own && !/pack|bundle|caffeine|\+/i.test(f));
  return [...new Set(flavors)];
}

export default function BestPickCard({ pick, sectionId }: { pick: BestPick; sectionId: string }) {
  const product = catalog.find((p) => p.id === pick.productId);
  if (!product) return null;

  const headline = pick.headlineFact ?? readStat(product, pick.headline);
  const facts = [
    ...pick.stats
      .map((stat) => readStat(product, stat))
      .filter((s) => s !== null)
      .map((s) => `${s.value} ${s.label}`),
    ...(pick.extraFacts ?? []),
  ];
  const offer = product.offers.find((o) => o.inStock !== false);
  const flavors = pick.showFlavors ? getOtherFlavors(product) : [];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-800 bg-[#111]">
      <h3 className="bg-[#a3e635] px-5 py-2 text-sm font-black text-black">{pick.award}</h3>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-lg bg-white">
            {product.image && (
              <Image
                src={product.image}
                alt=""
                fill
                className={pick.cropPhoto ? "object-cover" : "object-contain p-2"}
                sizes="224px"
              />
            )}
          </div>
          {headline && (
            <p className="leading-none">
              <span className="block text-5xl font-black tabular-nums text-white">{headline.value}</span>
              <span className="mt-2 block text-base font-bold text-gray-300">{headline.label}</span>
            </p>
          )}
        </div>

        <p className="mt-5 text-lg font-bold leading-snug text-white">
          <Link href={`/product/${product.id}`} className="hover:text-[#a3e635]">
            {pick.name}
          </Link>
        </p>
        <p className="text-sm text-gray-400">{pick.version}</p>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold text-gray-200">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>

        <dl className="mt-4 space-y-3 text-sm leading-relaxed text-gray-300">
          <div>
            <dt className="font-bold text-white">Best for</dt>
            <dd>{pick.bestFor}</dd>
          </div>
          <div>
            <dt className="font-bold text-white">Skip it if</dt>
            <dd>{pick.skipIf}</dd>
          </div>
        </dl>

        {flavors.length > 0 && (
          <details className="mt-4 text-sm text-gray-300">
            <summary className="cursor-pointer py-1 font-bold text-gray-200">
              {flavors.length} more {flavors.length === 1 ? "flavor" : "flavors"}
            </summary>
            <p className="mt-1 leading-relaxed">
              {flavors.join(", ")}. Numbers can vary by flavor.
            </p>
          </details>
        )}

        <div className="mt-auto pt-5">
          {offer && (
            <RetailerClickButton
              href={offer.url}
              label={`View at ${offer.retailer} (paid link)`}
              className="block rounded-lg bg-[#a3e635] px-4 py-3 text-center text-sm font-black text-black transition-colors hover:bg-white"
              event={{
                productId: product.id,
                retailer: offer.retailer,
                pageType: "best",
                buttonPosition: `best-picks-${sectionId}`,
              }}
            />
          )}
          <Link
            href={`/product/${product.id}`}
            className="mt-2 block py-2 text-center text-sm font-bold text-gray-300 underline hover:text-white"
          >
            See the full label
          </Link>
        </div>
      </div>
    </article>
  );
}
