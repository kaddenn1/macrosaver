/**
 * Hand-picked winners shown on /best. Rules, enforced by tests/best-picks.test.ts:
 * - never mention prices, in any form
 * - headings and awards must make sense without explanation
 * - every number must match the product's label data in data/products.ts
 */
export type PickStat = "protein" | "calories" | "sugar" | "sodium" | "caffeine" | "creatine" | "servings";

export type BestPick = {
  productId: string;
  award: string;
  /** Product name without flavor, size, or pack count. */
  name: string;
  /** The flavor or version these numbers belong to. */
  version: string;
  /** Shown largest on the card. */
  headline: PickStat;
  /** Replaces the headline when the key number has no catalog field. */
  headlineFact?: { value: string; label: string };
  stats: PickStat[];
  /** Label facts the catalog has no field for. */
  extraFacts?: string[];
  bestFor: string;
  skipIf: string;
  /** List other flavors on the card. Off when other flavors differ in a way that matters. */
  showFlavors?: boolean;
  /** Fill the photo tile. For wide photos with the product centered. */
  cropPhoto?: boolean;
};

export type BestPickSection = {
  id: string;
  title: string;
  picks: BestPick[];
  /** Where to browse everything else in this group. */
  browseHref: string;
};

export const BEST_PICKS_UPDATED = "2026-12-27";

export const BEST_PICK_SECTIONS: BestPickSection[] = [
  {
    id: "30g-plus-protein",
    title: "30g+ Protein",
    browseHref: "/category/protein",
    picks: [
      {
        productId: "7",
        cropPhoto: true,
        award: "Best Powder",
        name: "Premier Protein Powder",
        version: "Vanilla Milkshake",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "Getting 30g of protein from a powder without going over 150 calories.",
        skipIf: "You want a one-scoop serving. This one takes two.",
        showFlavors: true,
      },
      {
        productId: "239",
        cropPhoto: true,
        award: "Best Shake",
        name: "Premier Protein Shake",
        version: "Vanilla",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A grab-and-go 30g with only 1g of sugar.",
        skipIf: "You avoid soy or artificial sweeteners. It contains both.",
        showFlavors: true,
      },
      {
        productId: "173",
        award: "Most Protein",
        name: "Core Power Elite",
        version: "Chocolate",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "The most protein in one bottle of anything we list.",
        skipIf: "You are keeping calories low. It has 230 per bottle.",
        showFlavors: true,
      },
    ],
  },
  {
    id: "20-29g-protein",
    title: "20–29g Protein",
    browseHref: "/category/protein",
    picks: [
      {
        productId: "10",
        award: "Best Powder",
        name: "Gold Standard 100% Whey",
        version: "Double Rich Chocolate",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "An everyday whey: 24g of protein in one scoop, with lots of flavors.",
        skipIf: "You avoid soy. The label lists it as an allergen.",
        showFlavors: true,
      },
      {
        productId: "86",
        cropPhoto: true,
        award: "Best Casein",
        name: "Dymatize Elite Casein",
        version: "Vanilla",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A slower-digesting protein, such as before bed.",
        skipIf: "You want a thin, quick-mixing shake. Casein is thicker than whey.",
        showFlavors: true,
      },
      {
        productId: "172",
        award: "Best Ready-to-Drink",
        name: "Core Power",
        version: "Vanilla",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A milk-based shake with no caffeine on the label.",
        skipIf: "You want zero sugar. It has 5g, none of it added.",
        showFlavors: true,
      },
    ],
  },
  {
    id: "clear-protein",
    title: "Clear Protein",
    browseHref: "/category/protein",
    picks: [
      {
        productId: "176",
        award: "Best Powder",
        name: "Myprotein Clear Whey Isolate",
        version: "Peach Mango",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A light, juice-style protein drink with zero sugar.",
        skipIf: "You avoid sucralose. Isopure Clear is sweetened with stevia instead.",
        showFlavors: true,
      },
      {
        productId: "285",
        award: "Runner-Up",
        name: "Isopure Clear Whey Isolate",
        version: "Citrus Lemonade",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A short ingredient list: whey isolate, natural flavor, stevia, and citric acid.",
        skipIf: "You want zero sugar. It has 1g.",
        showFlavors: true,
      },
      {
        productId: "118",
        award: "Best Ready-to-Drink",
        name: "Protein2o",
        version: "Strawberry Watermelon",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "Clear protein and electrolytes with nothing to mix.",
        skipIf: "Sugar alcohols bother you. It has 4g of erythritol.",
        showFlavors: true,
      },
    ],
  },
  {
    id: "zero-sugar-protein",
    title: "Zero Sugar Protein",
    browseHref: "/category/protein",
    picks: [
      {
        productId: "86",
        cropPhoto: true,
        award: "Most Protein",
        name: "Dymatize Elite Casein",
        version: "Vanilla",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A creamy shake with 25g of protein and no sugar.",
        skipIf: "You want something light and fruity. Go with Myprotein Clear.",
      },
      {
        productId: "176",
        award: "Fewest Calories",
        name: "Myprotein Clear Whey Isolate",
        version: "Peach Mango",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "20g of protein with no sugar, carbs, or fat.",
        skipIf: "You want a creamy shake. This drinks like juice.",
      },
      {
        productId: "118",
        award: "Best Ready-to-Drink",
        name: "Protein2o",
        version: "Strawberry Watermelon",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "Zero sugar protein you can open and drink.",
        skipIf: "Sugar alcohols bother you. It has 4g of erythritol.",
      },
    ],
  },
  {
    id: "protein-with-caffeine",
    title: "Protein With Caffeine",
    browseHref: "/category/protein",
    picks: [
      {
        productId: "177",
        cropPhoto: true,
        award: "Most Protein",
        name: "Premier Protein Shake",
        version: "Café Latte",
        headline: "protein",
        stats: ["calories", "sugar"],
        extraFacts: ["Caffeine of 1 cup of coffee"],
        bestFor: "Replacing a morning latte with 30g of protein.",
        skipIf: "You need an exact caffeine count. The label only compares it to a cup of coffee.",
      },
      {
        productId: "133",
        award: "Most Caffeine",
        name: "Spylt Max",
        version: "Max Chocolate",
        headline: "protein",
        stats: ["caffeine", "calories", "sugar"],
        bestFor: "A bigger caffeine boost with 20g of protein.",
        skipIf: "You are sensitive to caffeine. Spylt Vanilla has less than half as much.",
      },
      {
        productId: "134",
        award: "Lighter Caffeine",
        name: "Spylt",
        version: "Vanilla Milkshake",
        headline: "protein",
        stats: ["caffeine", "calories", "sugar"],
        bestFor: "A small pick-me-up with zero sugar.",
        skipIf: "You want no caffeine at all. Core Power Vanilla lists none.",
      },
    ],
  },
  {
    id: "protein-bars",
    title: "Protein Bars",
    browseHref: "/category/food-drink",
    picks: [
      {
        productId: "138",
        award: "Best Bar",
        name: "Built Puff",
        version: "Coconut",
        headline: "protein",
        stats: ["calories", "sugar"],
        bestFor: "A candy-bar-style snack with 17g of protein.",
        skipIf: "You want an all-whey bar. Part of the protein here is collagen.",
        showFlavors: true,
      },
    ],
  },
  {
    id: "creatine",
    title: "Creatine",
    browseHref: "/category/creatine",
    picks: [
      {
        productId: "21",
        award: "Best Unflavored",
        name: "Nutricost Creatine Monohydrate",
        version: "Unflavored",
        headline: "creatine",
        stats: ["calories", "servings"],
        bestFor: "Pure creatine. The label lists no other ingredients.",
        skipIf: "You don't want to mix it into something with its own flavor.",
      },
      {
        productId: "92",
        award: "Best Flavored",
        name: "Sports Research Creatine",
        version: "Fruit Punch",
        headline: "creatine",
        stats: ["calories", "sugar", "servings"],
        bestFor: "A flavored drink with no artificial sweeteners listed.",
        skipIf: "You already take creatine in a shake. Unflavored is simpler.",
        showFlavors: true,
      },
      {
        productId: "93",
        award: "Best Capsules",
        name: "Sports Research Creatine",
        version: "Capsules",
        headline: "creatine",
        stats: ["calories", "servings"],
        bestFor: "A full 5g with nothing to mix.",
        skipIf: "You don't like swallowing pills. One serving is 4 capsules.",
      },
    ],
  },
  {
    id: "pre-workout",
    title: "Pre-Workout",
    browseHref: "/category/pre-workout",
    picks: [
      {
        productId: "42",
        award: "Best Pre-Workout",
        name: "Ghost Legend",
        version: "Sonic Ocean Water",
        headline: "caffeine",
        stats: ["calories", "sugar"],
        extraFacts: ["6g citrulline", "3.2g beta-alanine"],
        bestFor: "Experienced users who want a strong formula with every dose listed.",
        skipIf: "You are sensitive to caffeine. 300mg is a lot in one scoop.",
      },
      {
        productId: "54",
        award: "Less Caffeine",
        name: "Mr. Hyde Signature",
        version: "Blue Razz Stick Packs",
        headline: "caffeine",
        stats: ["creatine", "sugar"],
        extraFacts: ["3g citrulline", "2g beta-alanine"],
        bestFor: "Single-serve packets for a gym bag.",
        skipIf: "You already take 5g of creatine. This adds another 2.5g.",
      },
      {
        productId: "280",
        award: "Stimulant-Free",
        name: "Kaged Stimulant Free",
        version: "Fruit Punch",
        headline: "calories",
        headlineFact: { value: "6.5g", label: "citrulline" },
        stats: ["calories", "sugar"],
        extraFacts: ["1.6g beta-alanine"],
        bestFor: "Evening workouts.",
        skipIf: "You avoid all caffeine sources. It contains coffee and green tea extracts.",
      },
    ],
  },
  {
    id: "electrolytes",
    title: "Electrolytes",
    browseHref: "/category/electrolytes",
    picks: [
      {
        productId: "94",
        award: "Best Sugar-Free",
        name: "Sports Research Hydrate",
        version: "Cherry Pomegranate",
        headline: "sodium",
        stats: ["sugar", "calories"],
        extraFacts: ["200mg potassium"],
        bestFor: "Everyday hydration without sugar.",
        skipIf: "You are allergic to coconut. It contains coconut water powder.",
        showFlavors: true,
      },
      {
        productId: "43",
        award: "Most Sodium",
        name: "Liquid I.V. Hydration Multiplier",
        version: "Lemon Lime",
        headline: "sodium",
        stats: ["sugar", "calories"],
        extraFacts: ["370mg potassium"],
        bestFor: "Long, sweaty workouts where you want sodium and some sugar.",
        skipIf: "You are limiting sugar. Each stick has 11g added.",
        showFlavors: true,
      },
    ],
  },
  {
    id: "collagen",
    title: "Collagen",
    browseHref: "/category/bariatric",
    picks: [
      {
        productId: "62",
        award: "Best Collagen",
        name: "Vital Proteins Collagen Peptides",
        version: "Unflavored",
        headline: "protein",
        stats: ["calories", "sugar"],
        extraFacts: ["20g collagen peptides"],
        bestFor: "Stirring into coffee, oatmeal, or a smoothie.",
        skipIf: "You need a main protein source. Collagen is an incomplete protein.",
      },
    ],
  },
];
