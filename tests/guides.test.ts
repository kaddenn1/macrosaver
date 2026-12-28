import test from "node:test";
import assert from "node:assert/strict";
import { BEST_PICK_SECTIONS } from "../lib/best-picks.ts";
import { GUIDES, GUIDE_SOURCES, getGuideSources, type StatCell } from "../lib/guides.ts";
import { getProteinConcentration, getServingSizeGrams } from "../lib/macrosaver-engine.ts";
import { products } from "../data/products.ts";
import type { Product } from "../data/types.ts";

const catalog = products as Product[];
const find = (id: string) => catalog.find((p) => p.id === id);

function walk(value: unknown, visit: (node: unknown) => void) {
  visit(value);
  if (value && typeof value === "object") Object.values(value).forEach((child) => walk(child, visit));
}

test("guides cite only known sources, and every source is used", () => {
  const used = new Set<string>();
  for (const guide of GUIDES) {
    const sources = getGuideSources(guide);
    assert.ok(sources.length >= 2, `${guide.slug}: too few sources`);
    for (const id of sources) {
      assert.ok(id in GUIDE_SOURCES, `${guide.slug}: unknown source ${id}`);
      used.add(id);
    }
    // Lists that are not rendered through GuideText would print the raw marker.
    for (const text of [guide.summary, ...guide.checklist, guide.chart?.takeaway, guide.chart?.note, guide.label?.intro]) {
      assert.ok(!text?.includes("[["), `${guide.slug}: citation where it cannot render: ${text}`);
    }
  }
  assert.deepEqual(Object.keys(GUIDE_SOURCES).filter((id) => !used.has(id)), []);
});

test("every product number in a guide exists in the catalog", () => {
  const fields = {
    calories: "calories",
    sugar: "sugarGrams",
    sodium: "sodiumMilligrams",
    caffeine: "caffeineMilligrams",
    creatine: "creatineGrams",
    servingSize: "servingSize",
  } as const;
  for (const guide of GUIDES) {
    walk(guide, (node) => {
      if (!node || typeof node !== "object" || !("stat" in node)) return;
      const { id, stat } = node as StatCell;
      const product = find(id);
      assert.ok(product, `${guide.slug}: product ${id} not found`);
      if (stat in fields) {
        assert.notEqual(product.nutrition[fields[stat as keyof typeof fields]], undefined, `${guide.slug}: ${id} has no ${stat}`);
      }
    });
    for (const bar of guide.chart?.bars ?? []) {
      const product = find(bar.id);
      assert.ok(product, `${guide.slug}: chart product ${bar.id} not found`);
      if (guide.chart?.metric.endsWith("Share")) assert.ok(getServingSizeGrams(product), `${bar.id}: no serving weight`);
    }
    for (const row of guide.decisions?.rows ?? []) {
      if (row.pick) assert.ok(find(row.pick.id), `${guide.slug}: ${row.pick.id} not found`);
    }
  }
});

test("chart bars run from largest to smallest and mark only real picks", () => {
  const picks = new Set(BEST_PICK_SECTIONS.flatMap((s) => s.picks.map((p) => p.productId)));
  for (const guide of GUIDES) {
    for (const id of guide.pickIds) assert.ok(picks.has(id), `${guide.slug}: ${id} is not a best pick`);
    const { chart } = guide;
    if (!chart) continue;
    const values = chart.bars.map((bar) => {
      const product = find(bar.id)!;
      const grams = getServingSizeGrams(product) ?? 1;
      if (chart.metric === "proteinShare") return getProteinConcentration(product)!;
      if (chart.metric === "creatineShare") return product.nutrition.creatineGrams! / grams;
      return chart.metric === "caffeine" ? product.nutrition.caffeineMilligrams! : product.nutrition.sodiumMilligrams!;
    });
    assert.deepEqual(values, [...values].sort((a, b) => b - a), `${guide.slug}: bars out of order`);
    for (const bar of chart.bars) assert.equal(!!bar.ourPick, picks.has(bar.id), `${guide.slug}: ${bar.name} pick flag`);
  }
});

test("the protein share range quoted in the protein guide matches the catalog", () => {
  const shares = catalog
    .filter((p) => p.category === "protein" && p.brand !== "Built Bar")
    .map(getProteinConcentration)
    .filter((share) => share !== null)
    .map((share) => Math.round(share * 100));
  const guide = GUIDES.find((g) => g.slug === "protein-powder")!;
  assert.ok(
    guide.short.some((point) => point.includes(`${Math.min(...shares)}% and ${Math.max(...shares)}%`)),
    `catalog range is ${Math.min(...shares)}% to ${Math.max(...shares)}%`
  );
});

test("guides never mention prices", () => {
  walk(GUIDES, (node) => {
    if (typeof node === "string") {
      assert.doesNotMatch(node, /\$|\b(price|prices|priced|cost|costs|cheap|cheaper|budget|afford\w*|expensive|bargain|deal|deals)\b/i);
    }
  });
});
