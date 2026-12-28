import { products } from "@/data/products";
import type { Product } from "@/data/types";
import type { GuideCell, GuideChart, GuideStat } from "@/lib/guides";
import { getProteinConcentration, getServingSizeGrams } from "@/lib/macrosaver-engine";

const catalog = products as Product[];

export function getGuideProduct(id: string): Product {
  const product = catalog.find((p) => p.id === id);
  if (!product) throw new Error(`Guide refers to unknown product ${id}`);
  return product;
}

function required<T>(value: T | null | undefined, id: string, stat: string): T {
  if (value === null || value === undefined) throw new Error(`Guide needs ${stat} for product ${id}`);
  return value;
}

export function getChartValue(id: string, metric: GuideChart["metric"]): number {
  const product = getGuideProduct(id);
  const { nutrition } = product;
  switch (metric) {
    case "proteinShare":
      return Math.round(required(getProteinConcentration(product), id, metric) * 100);
    case "creatineShare":
      return Math.round(
        (required(nutrition.creatineGrams, id, metric) / required(getServingSizeGrams(product), id, metric)) * 100
      );
    case "caffeine":
      return required(nutrition.caffeineMilligrams, id, metric);
    case "sodium":
      return required(nutrition.sodiumMilligrams, id, metric);
  }
}

function formatStat(id: string, stat: GuideStat): string {
  const product = getGuideProduct(id);
  const { nutrition } = product;
  switch (stat) {
    case "protein":
      return `${nutrition.proteinGrams}g`;
    case "calories":
      return String(required(nutrition.calories, id, stat));
    case "sugar":
      return `${required(nutrition.sugarGrams, id, stat)}g`;
    case "sodium":
      return `${required(nutrition.sodiumMilligrams, id, stat)}mg`;
    case "caffeine":
      return `${required(nutrition.caffeineMilligrams, id, stat)}mg`;
    case "creatine":
      return `${required(nutrition.creatineGrams, id, stat)}g`;
    case "servings":
      return String(product.servings);
    case "servingSize":
      return required(nutrition.servingSize, id, stat);
    case "proteinShare":
      return `${getChartValue(id, "proteinShare")}%`;
  }
}

export function readGuideCell(cell: GuideCell): string {
  return typeof cell === "string" ? cell : formatStat(cell.id, cell.stat);
}
