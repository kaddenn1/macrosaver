import Image from "next/image";
import Link from "next/link";
import LabelPanel from "@/components/LabelPanel";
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

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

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
  const rows = pick.stats
    .map((stat) => readStat(product, stat))
    .filter((s) => s !== null)
    .map((s) => ({ name: capitalize(s.label), value: s.value }));
  const offer = product.offers.find((o) => o.inStock !== false);
  const flavors = pick.showFlavors ? getOtherFlavors(product) : [];

  return (
    <article className="flex h-full flex-col bg-panel">
      <div className="relative h-52 bg-white">
        {product.image && (
          <Image
            src={product.image}
            alt=""
            fill
            className={pick.cropPhoto ? "object-cover" : "object-contain p-4"}
            sizes="(max-width: 768px) 100vw, 400px"
          />
        )}
        <h3 className="absolute left-0 top-0 bg-[#a3e635] px-3 py-1.5 text-sm font-extrabold text-black">
          {pick.award}
        </h3>
      </div>
      <LabelPanel
        headline={headline && { name: capitalize(headline.label), value: headline.value }}
        rows={rows}
      />

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xl font-extrabold leading-snug text-white">
          <Link href={`/product/${product.id}`} className="hover:text-[#a3e635]">
            {pick.name}
          </Link>
        </p>
        <p className="text-sm text-gray-400">{pick.version}</p>
        {pick.extraFacts && <p className="mt-2 text-sm font-bold text-gray-200">{pick.extraFacts.join(", ")}</p>}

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
