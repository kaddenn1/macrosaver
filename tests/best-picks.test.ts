import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { BEST_PICK_SECTIONS, type PickStat } from "../lib/best-picks.ts";
import { getProductFamilyKey, getServingSizeGrams } from "../lib/macrosaver-engine.ts";
import { products } from "../data/products.ts";
import type { NutritionFacts, Product } from "../data/types.ts";

const catalog = products as Product[];
const find = (id: string) => catalog.find((p) => p.id === id);
const allPicks = BEST_PICK_SECTIONS.flatMap((section) =>
  section.picks.map((pick) => ({ section, pick }))
);
const STAT_KEYS: Record<Exclude<PickStat, "servings">, keyof NutritionFacts> = {
  protein: "proteinGrams",
  calories: "calories",
  sugar: "sugarGrams",
  sodium: "sodiumMilligrams",
  caffeine: "caffeineMilligrams",
  creatine: "creatineGrams",
};

test("every best pick is a buyable product with an image and every stat it shows", () => {
  for (const { section, pick } of allPicks) {
    const product = find(pick.productId);
    const label = `${section.title} / ${pick.award}`;
    assert.ok(product, `${label}: product not found`);
    assert.ok(product.offers.some((o) => o.inStock !== false), `${label}: no offer`);
    assert.ok(product.image && existsSync(`public${product.image}`), `${label}: no image`);
    for (const stat of [pick.headline, ...pick.stats]) {
      if (stat === "servings") continue;
      assert.notEqual(product.nutrition[STAT_KEYS[stat]], undefined, `${label}: missing ${stat}`);
    }
  }
});

test("best picks never mention prices", () => {
  for (const { section, pick } of allPicks) {
    const text = [section.title, pick.award, pick.name, pick.bestFor, pick.skipIf, ...(pick.extraFacts ?? [])].join(" ");
    assert.doesNotMatch(text, /\$|\b(price|cost|cheap|budget|afford|deal|sale|discount|value|save|money)/i);
  }
});

test("picks belong in the protein section they are listed under", () => {
  const grams = (id: string) =>
    BEST_PICK_SECTIONS.find((s) => s.id === id)!.picks.map((p) => find(p.productId)!.nutrition);
  assert.ok(grams("30g-plus-protein").every((n) => n.proteinGrams >= 30));
  assert.ok(grams("20-29g-protein").every((n) => n.proteinGrams >= 20 && n.proteinGrams < 30));
  assert.ok(grams("zero-sugar-protein").every((n) => n.sugarGrams === 0));
});

test("serving weight is read from every label format in the catalog", () => {
  const withServing = (servingSize: string) =>
    getServingSizeGrams({ ...catalog[0], nutrition: { proteinGrams: 20, servingSize } });
  assert.equal(withServing("1 scoop (26g)"), 26);
  assert.equal(withServing("25 g (about 1 scoop)"), 25);
  assert.equal(withServing("5g"), 5);
  assert.equal(withServing("1 bottle (16.9 fl oz)"), null);
  assert.equal(withServing("4 capsules"), null);
});

test("flavors and sizes of one product share a family key", () => {
  assert.equal(getProductFamilyKey(find("1")!), getProductFamilyKey(find("15")!));
  assert.equal(getProductFamilyKey(find("176")!), getProductFamilyKey(find("219")!));
  assert.notEqual(getProductFamilyKey(find("172")!), getProductFamilyKey(find("173")!));
});
