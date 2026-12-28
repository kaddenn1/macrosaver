import type { SupplementCategory } from "@/data/types";

/**
 * Buying guides. Rules, enforced by tests/guides.test.ts:
 * - never mention prices, in any form
 * - every [[source]] marker must match an entry in GUIDE_SOURCES
 * - product numbers come from data/products.ts through a StatCell. Typed-in amounts
 *   (for ingredients the catalog has no field for) must be read off the label photo.
 * Text may contain [[source-id]] citations and [label](/path) links.
 */
export const GUIDES_UPDATED = "2026-12-27";

export const GUIDE_SOURCES = {
  "issn-protein": {
    title: "Position stand: protein and exercise",
    publisher: "International Society of Sports Nutrition, 2017",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5477153/",
  },
  "issn-creatine": {
    title: "Position stand: safety and efficacy of creatine supplementation",
    publisher: "International Society of Sports Nutrition, 2017",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5469049/",
  },
  "creatine-myths": {
    title: "Common questions and misconceptions about creatine supplementation",
    publisher: "Journal of the International Society of Sports Nutrition, 2021",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7871530/",
  },
  "issn-caffeine": {
    title: "Position stand: caffeine and exercise performance",
    publisher: "International Society of Sports Nutrition, 2021",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221/",
  },
  "issn-beta-alanine": {
    title: "Position stand: beta-alanine",
    publisher: "International Society of Sports Nutrition, 2015",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4501114/",
  },
  "citrulline-review": {
    title: "Citrulline and post-exercise exertion, soreness, and lactate: a systematic review",
    publisher: "Journal of Sport and Health Science, 2020",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7749242/",
  },
  "nata-fluid": {
    title: "Position statement: fluid replacement for the physically active",
    publisher: "National Athletic Trainers’ Association, 2017",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5634236/",
  },
  "fda-caffeine": {
    title: "Spilling the beans: how much caffeine is too much?",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much",
  },
  "fda-sodium": {
    title: "Sodium in your diet",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/nutrition-education-resources-materials/sodium-your-diet",
  },
  "fda-added-sugars": {
    title: "Added sugars on the Nutrition Facts label",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/nutrition-facts-label/added-sugars-nutrition-facts-label",
  },
  "fda-daily-value": {
    title: "Daily Value on the Nutrition and Supplement Facts labels",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/nutrition-facts-label/daily-value-nutrition-and-supplement-facts-labels",
  },
  "fda-nutrition-facts": {
    title: "How to understand and use the Nutrition Facts label",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/nutrition-facts-label/how-understand-and-use-nutrition-facts-label",
  },
  "fda-supplement-panel": {
    title: "Dietary Supplement Labeling Guide, chapter IV: nutrition labeling",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-iv-nutrition-labeling",
  },
  "fda-ingredients": {
    title: "Dietary Supplement Labeling Guide, chapter V: ingredient labeling",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-v-ingredient-labeling",
  },
  "fda-claims": {
    title: "Dietary Supplement Labeling Guide, chapter VI: claims",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/dietary-supplements-guidance-documents-regulatory-information/dietary-supplement-labeling-guide-chapter-vi-claims",
  },
  "fda-supplements": {
    title: "Information for consumers on using dietary supplements",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/dietary-supplements/information-consumers-using-dietary-supplements",
  },
  "fda-allergens": {
    title: "Food allergies",
    publisher: "U.S. Food and Drug Administration",
    url: "https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies",
  },
  "cfr-nutrition": {
    title: "21 CFR 101.9: nutrition labeling of food",
    publisher: "Code of Federal Regulations, via Cornell Law School",
    url: "https://www.law.cornell.edu/cfr/text/21/101.9",
  },
  "nsf-sport": {
    title: "NSF Certified for Sport",
    publisher: "NSF",
    url: "https://www.nsfsport.com/",
  },
} as const;

export type GuideSourceId = keyof typeof GUIDE_SOURCES;

export type GuideStat = "protein" | "calories" | "sugar" | "sodium" | "caffeine" | "creatine" | "servings" | "servingSize" | "proteinShare";

/** A number read from the catalog, so guides stay right when label data is corrected. */
export type StatCell = { id: string; stat: GuideStat };
export type GuideCell = string | StatCell;

export type GuideTable = {
  caption: string;
  columns: string[];
  /** The first cell of each row is its heading. */
  rows: GuideCell[][];
  note?: string;
};

export type GuideSection = {
  heading: string;
  body: string[];
  bullets?: string[];
  table?: GuideTable;
  after?: string[];
};

export type GuideDecision = { want: string; look: string; pick?: { id: string; name: string } };

export type GuideLabel = {
  heading: string;
  intro: string;
  productId: string;
  productName: string;
  panelTitle: "Nutrition Facts" | "Supplement Facts";
  /** The first row is shown largest. */
  rows: { name: string; value: GuideCell; title: string; note: string }[];
};

export type GuideChart = {
  heading: string;
  takeaway: string;
  metric: "proteinShare" | "creatineShare" | "caffeine" | "sodium";
  max: number;
  axis: string;
  bars: { id: string; name: string; ourPick?: boolean }[];
  reference?: { value: number; label: string };
  note: string;
};

export type GuideFaq = { question: string; answer: string };

export type Guide = {
  slug: string;
  title: string;
  /** Missing on guides that apply to every category. */
  category?: SupplementCategory;
  categoryLabel: string;
  summary: string;
  short: string[];
  /** Products from lib/best-picks.ts. */
  pickIds: string[];
  decisions?: { heading: string; rows: GuideDecision[] };
  label?: GuideLabel;
  chart?: GuideChart;
  sections: GuideSection[];
  mistakes: { title: string; body: string }[];
  checklist: string[];
  faqs: GuideFaq[];
};

export const GUIDES: Guide[] = [
  {
    slug: "protein-powder",
    title: "Protein Powder Buying Guide",
    category: "protein",
    categoryLabel: "Protein Powder",
    summary:
      "How much protein you need, how to tell whey, casein, and clear protein apart, and the one bit of label math that shows how much of a scoop is really protein.",
    short: [
      "Look for 20 to 30g of protein per serving. Sports nutrition researchers suggest 20 to 40g at a time for people who train.[[issn-protein]]",
      "Divide the protein by the serving size. In the powders we list, between 63% and 83% of the scoop is protein.",
      "Regular whey suits most people. Pick clear whey if you want something light, casein if you want something thick, and isolate if you want less lactose.",
      "Compare protein per scoop, not tub size. One brand’s serving can be two scoops.",
    ],
    pickIds: ["10", "7", "176"],
    decisions: {
      heading: "Which protein is right for you?",
      rows: [
        { want: "An everyday shake", look: "20 to 25g of protein in one scoop", pick: { id: "10", name: "Gold Standard 100% Whey" } },
        { want: "More protein in one shake", look: "30g per serving, at 150 to 160 calories", pick: { id: "7", name: "Premier Protein Powder" } },
        { want: "Something light, not creamy", look: "“Clear” whey isolate", pick: { id: "176", name: "Myprotein Clear Whey Isolate" } },
        { want: "Something thick and filling", look: "Casein, or micellar casein", pick: { id: "86", name: "Dymatize Elite Casein" } },
        { want: "Less lactose", look: "Whey isolate as the only protein listed", pick: { id: "285", name: "Isopure Clear Whey Isolate" } },
        { want: "Nothing to mix", look: "A ready-to-drink shake", pick: { id: "239", name: "Premier Protein Shake" } },
      ],
    },
    label: {
      heading: "How to read a protein label",
      intro: "This is Gold Standard 100% Whey in Double Rich Chocolate. Five lines tell you almost everything.",
      productId: "10",
      productName: "Gold Standard 100% Whey, Double Rich Chocolate",
      panelTitle: "Nutrition Facts",
      rows: [
        { name: "Protein", value: { id: "10", stat: "protein" }, title: "Protein", note: "The number you are buying it for. It covers one serving, not one tub." },
        { name: "Serving size", value: { id: "10", stat: "servingSize" }, title: "Serving size", note: "Check how many scoops count as one serving, then use the grams for the math: 24 divided by 31 means 77% of this scoop is protein." },
        { name: "Calories", value: { id: "10", stat: "calories" }, title: "Calories", note: "A gram of protein has 4 calories,[[cfr-nutrition]] so 24g accounts for about 96 of these 120. The rest comes from carbs and fat." },
        { name: "Sugars", value: { id: "10", stat: "sugar" }, title: "Sugars", note: "A gram or two is normal in whey, because milk sugar comes along with the protein." },
        { name: "Sodium", value: { id: "10", stat: "sodium" }, title: "Sodium", note: "Easy to miss. It adds up if you drink two shakes a day." },
      ],
    },
    chart: {
      heading: "How much of each scoop is protein",
      takeaway: "The top two are clear whey isolates with very little added. But “clear” is no guarantee: another clear whey comes last.",
      metric: "proteinShare",
      max: 100,
      axis: "Protein as a share of one serving, by weight",
      bars: [
        { id: "176", name: "Myprotein Clear Whey", ourPick: true },
        { id: "285", name: "Isopure Clear Whey", ourPick: true },
        { id: "10", name: "Gold Standard Whey", ourPick: true },
        { id: "7", name: "Premier Protein Powder", ourPick: true },
        { id: "6", name: "Ascent Clear Whey" },
        { id: "86", name: "Dymatize Elite Casein", ourPick: true },
        { id: "158", name: "Ghost Whey" },
        { id: "294", name: "Oath Clear Whey" },
      ],
      note: "One flavor of each: Peach Mango, Citrus Lemonade, Double Rich Chocolate, Vanilla Milkshake, Pineapple Coconut, Vanilla, Cinnabon, and Frosty Lemonade, in that order. Other flavors can differ by a few points.",
    },
    sections: [
      {
        heading: "How much protein do you need?",
        body: [
          "For most people who exercise, researchers suggest 1.4 to 2.0g of protein per kilogram of body weight each day.[[issn-protein]] For a 165-pound person, that is about 105 to 150g a day from everything they eat.",
          "They also suggest spreading it out: 20 to 40g every three to four hours, rather than most of it at dinner.[[issn-protein]] That makes powder a gap-filler. If your meals already get you there, you may not need it.",
        ],
        after: [
          "These figures are for healthy, active adults. If you have kidney disease, are pregnant, or have had bariatric surgery, get your number from your care team instead.",
        ],
      },
      {
        heading: "Concentrate, isolate, casein, or plant?",
        body: [
          "Ingredients are listed heaviest first,[[fda-ingredients]] so the first one tells you which kind you have. The difference between concentrate and isolate is how much has been filtered out.",
        ],
        table: {
          caption: "The main types of protein powder",
          columns: ["Type", "What it is", "Choose it for", "Skip it if"],
          rows: [
            ["Whey concentrate", "Milk protein, usually 70 to 80% protein in sports powders[[issn-protein]]", "A creamy everyday shake", "Lactose bothers you"],
            ["Whey isolate", "Filtered further, to more than 90% protein[[issn-protein]]", "Less lactose, carbs, and fat", "You are allergic to milk"],
            ["Clear whey", "Whey isolate made to drink like juice", "Hot days, or if you dislike milky shakes", "You want a creamy texture"],
            ["Casein", "The thicker milk protein that digests slowly", "A filling shake, or before bed", "You want it thin and quick to mix"],
            ["Plant blends", "Pea, rice, or soy", "Avoiding dairy", "You want the most-studied option"],
          ],
          note: "The percentages describe the protein ingredient itself. Cocoa, flavor, and sweetener lower the share in the finished powder.",
        },
        after: [
          "Many popular powders are blends. Gold Standard lists isolate first, followed by concentrate. On the plant side, research on how well pea, rice, and hemp proteins support training is still limited.[[issn-protein]] We don’t list any plant powders yet, so our picks are all dairy-based.",
        ],
      },
      {
        heading: "Powder, shake, or bar?",
        body: ["The format changes the numbers more than the brand does. Here is one of each, from their labels."],
        table: {
          caption: "One serving of each format",
          columns: ["Format", "Protein", "Calories", "Sugar"],
          rows: [
            ["Whey powder (Gold Standard)", { id: "10", stat: "protein" }, { id: "10", stat: "calories" }, { id: "10", stat: "sugar" }],
            ["Clear whey powder (Myprotein)", { id: "176", stat: "protein" }, { id: "176", stat: "calories" }, { id: "176", stat: "sugar" }],
            ["Casein powder (Dymatize)", { id: "86", stat: "protein" }, { id: "86", stat: "calories" }, { id: "86", stat: "sugar" }],
            ["Ready-to-drink shake (Premier)", { id: "239", stat: "protein" }, { id: "239", stat: "calories" }, { id: "239", stat: "sugar" }],
            ["Protein bar (Built Puff)", { id: "138", stat: "protein" }, { id: "138", stat: "calories" }, { id: "138", stat: "sugar" }],
          ],
          note: "Powder numbers are for powder mixed with water. Milk adds its own calories, sugar, and protein.",
        },
      },
      {
        heading: "Does timing matter?",
        body: [
          "Less than people think. Protein helps whether you have it before or after a workout, and the best time comes down to what suits you.[[issn-protein]] Getting enough across the whole day comes first.",
          "Casein before bed has some support: 30 to 40g before sleep raised overnight muscle-building in studies.[[issn-protein]] That is more than one serving of most casein powders.",
        ],
      },
      {
        heading: "What about sweeteners and allergens?",
        body: [
          "Most flavored powders use sucralose, acesulfame potassium, or stevia. If one of them upsets your stomach or leaves an aftertaste, look for it in the ingredient list before you pick a flavor.",
          "Whey and casein come from milk, so they are off the table for a milk allergy, even as isolate. Many powders also list soy. Both are major allergens,[[fda-allergens]] and the “Contains” line under the ingredients is the quickest check.",
        ],
      },
    ],
    mistakes: [
      { title: "Comparing scoops instead of grams", body: "Premier’s powder has 30g per serving and Gold Standard has 24g, but both are 77% protein. Premier’s serving is simply bigger: two scoops instead of one." },
      { title: "Assuming every flavor is the same", body: "Cookies, cereal, and peanut butter flavors often have a bigger scoop, or more calories, for the same protein." },
      { title: "Counting collagen as your main protein", body: "Collagen is missing an essential amino acid, so it is not a complete protein. Treat it as an extra." },
    ],
    checklist: [
      "At least 20g of protein per serving",
      "Protein is about three-quarters of the serving size, or more",
      "The first ingredient is the protein type you want",
      "The number of scoops per serving is one you will stick with",
      "No allergens or sweeteners you avoid",
    ],
    faqs: [
      {
        question: "How much protein do I actually need per day?",
        answer: "For most people who exercise, researchers suggest 1.4 to 2.0g per kilogram of body weight, or about 105 to 150g for a 165-pound person.[[issn-protein]] Food counts toward that. A dietitian can set a target for your health and goals.",
      },
      {
        question: "Can I take protein powder if I'm lactose intolerant?",
        answer: "Often, but it depends on you. Whey isolate has less lactose than concentrate because more of it is filtered out. Start with a small serving, or choose a dairy-free powder to avoid lactose completely.",
      },
      {
        question: "Is clear protein as good as regular whey?",
        answer: "Yes, for protein. Clear powders are whey isolate, and the ones we list have 20g per serving. A creamy whey usually has a little more, at 24 to 30g, but in a bigger scoop.",
      },
      {
        question: "Can I use protein powder to replace a meal?",
        answer: "Not on its own. Most powders have 80 to 160 calories and very little fiber. Blend one with fruit, oats, or nut butter if you want it to hold you like a meal.",
      },
    ],
  },
  {
    slug: "creatine",
    title: "Creatine Buying Guide",
    category: "creatine",
    categoryLabel: "Creatine",
    summary:
      "Which form to buy, how much to take, whether you need to load, and what the research says about water weight, hair loss, and kidneys.",
    short: [
      "Buy creatine monohydrate. It is the most studied form, and the one researchers recommend.[[issn-creatine]]",
      "Look for 3 to 5g per serving. That is the usual daily amount for keeping muscles stocked.[[issn-creatine]]",
      "You don’t have to load. Taking the same amount every day gets you there too.[[creatine-myths]]",
      "Flavored tubs have fewer servings. The extra weight is flavoring, not creatine.",
    ],
    pickIds: ["21", "92", "93"],
    decisions: {
      heading: "Which creatine is right for you?",
      rows: [
        { want: "The simplest option", look: "Unflavored powder with one ingredient", pick: { id: "21", name: "Nutricost Unflavored" } },
        { want: "Something that tastes good in water", look: "Flavored monohydrate, still 5g per scoop", pick: { id: "92", name: "Sports Research Fruit Punch" } },
        { want: "Nothing to mix", look: "Capsules. Check how many make 5g", pick: { id: "93", name: "Sports Research Capsules" } },
        { want: "Creatine and other ingredients together", look: "A blend that lists each amount", pick: { id: "274", name: "Clean Nutraceuticals Creatine for Women" } },
      ],
    },
    chart: {
      heading: "How much of each scoop is creatine",
      takeaway: "All four give you the same 5g of creatine. What changes is how much else is in the scoop.",
      metric: "creatineShare",
      max: 100,
      axis: "Creatine as a share of one serving, by weight",
      bars: [
        { id: "21", name: "Nutricost Unflavored", ourPick: true },
        { id: "22", name: "Nutricost Fruit Punch" },
        { id: "92", name: "Sports Research Fruit Punch", ourPick: true },
        { id: "274", name: "Clean Nutraceuticals blend" },
      ],
      note: "A lower share is not a flaw. In flavored creatine the rest is flavor and sweetener. In the blend it is collagen, amino acids, and vitamins.",
    },
    sections: [
      {
        heading: "What does creatine do?",
        body: [
          "Your muscles store creatine and use it for short, hard efforts, such as a heavy set or a sprint. Your body makes some, and you get a little from food: a pound of raw beef or salmon has about 1 to 2g.[[issn-creatine]]",
          "A supplement tops up those stores. The sports nutrition society’s review calls creatine monohydrate the most effective supplement available to athletes for high-intensity exercise and for gaining lean mass while training.[[issn-creatine]] It works alongside training, not instead of it.",
        ],
      },
      {
        heading: "Which form should you buy?",
        body: [
          "Monohydrate. Labels may offer creatine HCl or other forms with promises about absorption, but the research points one way: monohydrate is the most studied form and the most effective for getting creatine into muscle.[[issn-creatine]]",
          "Whichever you buy, find the line that says “creatine” in the Supplement Facts and read the grams. Ignore the weight of the scoop.",
        ],
        table: {
          caption: "Four ways to take it",
          columns: ["Format", "Creatine", "One serving", "Calories"],
          rows: [
            ["Unflavored powder (Nutricost)", { id: "21", stat: "creatine" }, { id: "21", stat: "servingSize" }, { id: "21", stat: "calories" }],
            ["Flavored powder (Nutricost Fruit Punch)", { id: "22", stat: "creatine" }, { id: "22", stat: "servingSize" }, { id: "22", stat: "calories" }],
            ["Capsules (Sports Research)", { id: "93", stat: "creatine" }, { id: "93", stat: "servingSize" }, { id: "93", stat: "calories" }],
            ["Blend (Clean Nutraceuticals)", { id: "274", stat: "creatine" }, { id: "274", stat: "servingSize" }, { id: "274", stat: "calories" }],
          ],
        },
      },
      {
        heading: "How much should you take, and do you need to load?",
        body: ["There are two ways to start. Both end up in the same place."],
        table: {
          caption: "Two ways to start creatine",
          columns: ["", "Loading", "Steady"],
          rows: [
            ["How", "5g four times a day for 5 to 7 days, then 3 to 5g a day[[issn-creatine]]", "3 to 5g a day from the first day"],
            ["Good for", "Filling your muscles faster", "Keeping it simple"],
            ["Watch for", "Water weight, and an upset stomach from large amounts", "It takes longer to build up"],
          ],
          note: "Loading is optional. A 2021 research review concluded that it is not required.[[creatine-myths]]",
        },
        after: [
          "Bigger athletes may need more, up to 5 to 10g a day.[[issn-creatine]] Time of day matters far less than taking it every day, so attach it to something you already do, like breakfast.",
        ],
      },
      {
        heading: "What about side effects?",
        body: ["Creatine is one of the most researched supplements, and most of the scary stories have been checked."],
        table: {
          caption: "Common worries, and what the research found",
          columns: ["Worry", "What the research says"],
          rows: [
            ["Water weight", "It can happen in the first days, mostly with loading. Several longer studies found no change in body water relative to muscle.[[creatine-myths]]"],
            ["Hair loss", "This traces back mainly to one study of rugby players that measured a hormone called DHT. Reviewers found that the evidence overall does not show creatine causes hair loss.[[creatine-myths]]"],
            ["Kidney damage", "Reviewers found no harm to kidney function in healthy people taking recommended amounts.[[creatine-myths]]"],
            ["It’s a steroid", "It isn’t. Steroids are versions of testosterone. Creatine is a compound found in meat and fish.[[creatine-myths]]"],
          ],
        },
        after: [
          "Those findings are about healthy people. Talk to your doctor first if you have kidney disease, are pregnant, or take medication that affects your kidneys. Creatine can also raise the creatinine number on a blood test, so tell your doctor you take it.",
        ],
      },
      {
        heading: "Is a creatine blend a good idea?",
        body: [
          "Only if you want the other ingredients too. Read the amount of each one rather than counting how many there are.",
          "Watch for overlap. Many pre-workouts already include 1 to 2.5g of creatine, and a blend with vitamins can stack on top of your multivitamin. Clean Nutraceuticals’ blend, for example, has 10,000mcg of biotin, which its label puts at 33,333% of the Daily Value.",
        ],
      },
    ],
    mistakes: [
      { title: "Judging by tub weight", body: "Nutricost’s 500g tub gives 100 servings unflavored but 76 in Fruit Punch. The tubs weigh the same, but one is part flavoring." },
      { title: "Missing days and doubling up", body: "Creatine works by keeping your muscles stocked. A small amount every day beats a big scoop now and then." },
      { title: "Miscounting capsules", body: "Four capsules make one 5g serving of Sports Research’s creatine, so 120 capsules last 30 days, not 120." },
    ],
    checklist: [
      "The label says creatine monohydrate",
      "3 to 5g of creatine per serving, separate from the scoop weight",
      "Enough servings to last at least a month",
      "Short ingredient list, unless you want a blend",
      "You have counted any creatine already in your pre-workout",
    ],
    faqs: [
      {
        question: "Does creatine cause bloating or water retention?",
        answer: "Some people gain a little water weight in the first days, mostly when loading with about 20g a day. Several longer studies found no lasting change in body water relative to muscle.[[creatine-myths]] Skipping the loading phase makes it less likely.",
      },
      {
        question: "Is creatine safe to take every day, long term?",
        answer: "In healthy people, studies up to five years long found it safe and well tolerated.[[issn-creatine]] Ask your doctor first if you have kidney disease, are pregnant, or take medication.",
      },
      {
        question: "Do I need flavored creatine, or is unflavored fine?",
        answer: "Unflavored is fine, and simpler. It has little taste and mixes into juice, coffee, or a shake. Flavored versions give you the same creatine in a bigger scoop.",
      },
      {
        question: "Does creatine work for women, or is it mainly for men?",
        answer: "It works for both. Research includes women as well as men, and the same 3 to 5g a day is a normal amount. Products labeled “for women” usually add other ingredients to the same creatine.",
      },
      {
        question: "When is the best time to take creatine?",
        answer: "Whenever you will remember it. What matters is keeping your muscles stocked by taking it daily, on rest days too.",
      },
    ],
  },
  {
    slug: "pre-workout",
    title: "Pre-Workout Buying Guide",
    category: "pre-workout",
    categoryLabel: "Pre-Workout",
    summary:
      "How much caffeine is in each scoop, which ingredients have research behind them, and how three popular formulas compare with the amounts used in studies.",
    short: [
      "Check caffeine first. The caffeinated ones we list have 100 to 300mg per serving, and the FDA cites 400mg a day as a limit for most adults.[[fda-caffeine]]",
      "Then check three others: citrulline, beta-alanine, and creatine. They have the most research behind them.",
      "Pass on formulas that hide amounts in a “proprietary blend.” You can’t compare what you can’t see.",
      "Train in the evening? Go stimulant-free. Half the caffeine can still be in your body 4 to 6 hours later.[[issn-caffeine]]",
    ],
    pickIds: ["42", "54", "280"],
    decisions: {
      heading: "Which pre-workout is right for you?",
      rows: [
        { want: "A strong, full formula", look: "Every amount listed, about 300mg of caffeine", pick: { id: "42", name: "Ghost Legend" } },
        { want: "Less caffeine", look: "200mg or under", pick: { id: "54", name: "Mr. Hyde Signature Stick Packs" } },
        { want: "To train in the evening", look: "“Stimulant free,” then read the ingredients", pick: { id: "280", name: "Kaged Stimulant Free" } },
        { want: "Focus without the pump", look: "A small amount of caffeine with L-theanine", pick: { id: "97", name: "Sports Research L-Theanine + Caffeine" } },
      ],
    },
    label: {
      heading: "How to read a pre-workout label",
      intro: "This is Mr. Hyde Signature in Blue Razz Stick Packs. It shows every amount, which is what you want to see.",
      productId: "54",
      productName: "Mr. Hyde Signature, Blue Razz Stick Packs",
      panelTitle: "Supplement Facts",
      rows: [
        { name: "Caffeine", value: { id: "54", stat: "caffeine" }, title: "Caffeine", note: "Often near the bottom, and sometimes split across several sources. Add up every line that mentions caffeine." },
        { name: "Serving size", value: { id: "54", stat: "servingSize" }, title: "Serving size", note: "Some tubs list a one-scoop serving but suggest two. Two scoops doubles the caffeine as well." },
        { name: "L-Citrulline", value: "3g", title: "Citrulline", note: "Included for blood flow. If a label says citrulline malate, only part of the weight is citrulline." },
        { name: "Beta-Alanine", value: "2g", title: "Beta-alanine", note: "The one that makes your skin tingle. It helps with hard efforts lasting one to four minutes, once you have taken it daily for weeks." },
        { name: "Creatine", value: { id: "54", stat: "creatine" }, title: "Creatine", note: "Half of a usual daily 5g. Count it if you also take creatine on its own." },
      ],
    },
    chart: {
      heading: "How much caffeine is in one serving",
      takeaway: "One serving of the strongest formula uses up three-quarters of the FDA’s daily figure before you have had any coffee.",
      metric: "caffeine",
      max: 400,
      axis: "Milligrams of caffeine per serving",
      bars: [
        { id: "42", name: "Ghost Legend", ourPick: true },
        { id: "277", name: "Kaged Original" },
        { id: "54", name: "Mr. Hyde Stick Packs", ourPick: true },
        { id: "97", name: "Sports Research L-Theanine + Caffeine" },
      ],
      reference: { value: 400, label: "400mg: the FDA’s daily figure for most adults" },
      note: "Kaged Stimulant Free is left out because it has no added caffeine. Its fruit and herb blend does include small amounts of coffee and green tea extracts.",
    },
    sections: [
      {
        heading: "How much caffeine is right?",
        body: [
          "Studies show caffeine improves performance at 3 to 6mg per kilogram of body weight, usually taken about an hour beforehand. Some people benefit from as little as 2mg.[[issn-caffeine]] For a 165-pound person, 2 to 3mg works out to 150 to 225mg, well under what the strongest tubs contain.",
          "The ceiling matters more. The FDA cites 400mg a day, from everything, as an amount not usually linked to negative effects in most adults.[[fda-caffeine]] After a 300mg scoop, you have 100mg left for the day. A 12-ounce coffee can go over that.",
        ],
        after: [
          "Sensitivity varies a lot. Talk to a doctor first if you have a heart condition, take medication, or are pregnant, trying to become pregnant, or breastfeeding. Pre-workout is not for children or teens.",
        ],
      },
      {
        heading: "How the big formulas compare with the research",
        body: ["Use this to check any tub. Each row starts with the amount used in studies, followed by what each label lists."],
        table: {
          caption: "Key ingredients in one serving",
          columns: ["Ingredient", "Amount in studies", "Ghost Legend", "Kaged Original", "Mr. Hyde"],
          rows: [
            ["Caffeine", "3 to 6mg per kg, or 225 to 450mg at 165 lb[[issn-caffeine]]", { id: "42", stat: "caffeine" }, { id: "277", stat: "caffeine" }, { id: "54", stat: "caffeine" }],
            ["Citrulline", "3 to 4g, an hour before[[citrulline-review]]", "6g", "6.5g", "3g"],
            ["Beta-alanine", "4 to 6g every day[[issn-beta-alanine]]", "3.2g", "1.6g", "2g"],
            ["Creatine", "3 to 5g every day[[issn-creatine]]", "None listed", "1.5g (HCl)", "2.5g"],
          ],
          note: "Ghost Legend Sonic Ocean Water, Kaged Original Berry Blast, and Mr. Hyde Signature Blue Razz Stick Packs.",
        },
        after: [
          "Two things stand out. All three reach the studied amount of citrulline. None of them reach it for beta-alanine or creatine in one serving, and both of those only work when taken every day. If you want them, buy them on their own and treat what’s in the scoop as a bonus.",
        ],
      },
      {
        heading: "What each ingredient does",
        body: ["These four do the work in most formulas."],
        bullets: [
          "Caffeine: more alertness and better performance, in both strength and endurance exercise.[[issn-caffeine]]",
          "Citrulline: a review of 13 small studies found that workouts felt easier and muscles were less sore the next day.[[citrulline-review]]",
          "Beta-alanine: helps most in hard efforts lasting one to four minutes, after two to four weeks of daily use.[[issn-beta-alanine]]",
          "Creatine: more strength and power over time. See our [creatine guide](/guides/creatine).",
        ],
      },
      {
        heading: "Should you go stimulant-free?",
        body: [
          "Yes, if you train within about six hours of bedtime, or already drink a lot of coffee. Caffeine’s half-life is around 4 to 6 hours.[[issn-caffeine]] Take 300mg at 6 p.m. and you could still have about 150mg in you at 11.",
          "“Stimulant free” on the front is a starting point, not proof. Check the ingredients for coffee, green tea, guarana, or yerba mate, which all carry some caffeine.",
        ],
      },
      {
        heading: "Why proprietary blends are a problem",
        body: [
          "A company can group ingredients under one name and list only the total weight. The rules require them to be listed from most to least by weight, but not how much of each.[[fda-supplement-panel]]",
          "So a “5g performance blend” could be nearly all of the first ingredient, with a dusting of the rest. Every pre-workout in our picks lists its key ingredients one by one.",
        ],
      },
    ],
    mistakes: [
      { title: "Forgetting the rest of the day’s caffeine", body: "Coffee, energy drinks, cola, and some headache pills all count toward the same 400mg." },
      { title: "Starting with a full scoop", body: "Try half a serving first. You can’t undo 300mg of caffeine once you have swallowed it." },
      { title: "Taking more when it stops working", body: "Your body gets used to caffeine. Take it only on your hardest days instead of adding another scoop." },
    ],
    checklist: [
      "The caffeine amount is on the label and fits your day",
      "Every key ingredient has its own amount",
      "At least 3g of citrulline, if you want that effect",
      "You know how many scoops the label counts as a serving",
      "If you compete, it carries a third-party certification",
    ],
    faqs: [
      {
        question: "How long before a workout should I take pre-workout?",
        answer: "About an hour is the most common timing in caffeine studies.[[issn-caffeine]] Follow the label if it says something different, and count back from bedtime as well as from your workout.",
      },
      {
        question: "Is the tingling feeling from pre-workout dangerous?",
        answer: "It is usually beta-alanine, and it fades. Tingling is the only side effect reported in studies of healthy people, and smaller amounts make it milder.[[issn-beta-alanine]] Hives, swelling, chest pain, or trouble breathing are not normal. Get medical help.",
      },
      {
        question: "Can I take pre-workout and creatine together?",
        answer: "Yes, but do the math. If your pre-workout has 2.5g of creatine, you need about 2.5g more to reach 5g for the day.",
      },
      {
        question: "Do I need pre-workout at all?",
        answer: "No. Coffee gives you the ingredient that does most of the work. Pre-workout adds citrulline and other extras, and an exact caffeine count.",
      },
    ],
  },
  {
    slug: "electrolytes",
    title: "Electrolyte Drink Buying Guide",
    category: "electrolytes",
    categoryLabel: "Electrolytes",
    summary:
      "When plain water is enough, how much sodium to look for, and when the sugar in a hydration mix helps instead of getting in the way.",
    short: [
      "Working out for less than an hour? Water is all most people need.[[nata-fluid]]",
      "Going longer, or sweating hard? Electrolytes, carbs, or both may help.[[nata-fluid]]",
      "Compare sodium first. The mixes we list run from 100 to 500mg per stick.",
      "Sugar has a job in long workouts. At your desk, choose a sugar-free mix.",
    ],
    pickIds: ["94", "43"],
    decisions: {
      heading: "Which electrolyte mix is right for you?",
      rows: [
        { want: "Everyday hydration", look: "Zero sugar, 400mg of sodium or less", pick: { id: "94", name: "Sports Research Hydrate" } },
        { want: "Long, sweaty workouts", look: "About 500mg of sodium, with some sugar", pick: { id: "43", name: "Liquid I.V. Hydration Multiplier" } },
        { want: "High sodium without the sugar", look: "500mg of sodium, 0g sugar", pick: { id: "169", name: "Liquid I.V. Sugar-Free" } },
        { want: "Flavor with very little salt", look: "About 100mg of sodium", pick: { id: "168", name: "Sooergy Hydration Packets" } },
      ],
    },
    label: {
      heading: "How to read an electrolyte label",
      intro: "This is Liquid I.V. Hydration Multiplier in Lemon Lime. The order that matters is not the order on the box.",
      productId: "43",
      productName: "Liquid I.V. Hydration Multiplier, Lemon Lime",
      panelTitle: "Nutrition Facts",
      rows: [
        { name: "Sodium", value: { id: "43", stat: "sodium" }, title: "Sodium", note: "The main mineral you lose in sweat, and the reason to buy a mix. This is 22% of the most you should have in a day." },
        { name: "Serving size", value: { id: "43", stat: "servingSize" }, title: "Serving size", note: "Check how much water the label says to use. The same stick in half the water is twice as strong." },
        { name: "Potassium", value: "370mg", title: "Potassium", note: "Useful, but small next to a 4,700mg Daily Value.[[fda-daily-value]] Food is where most of yours comes from." },
        { name: "Sugars", value: { id: "43", stat: "sugar" }, title: "Sugars", note: "All of it is added sugar. That is 22% of the Daily Value of 50g in one stick." },
        { name: "Calories", value: { id: "43", stat: "calories" }, title: "Calories", note: "Nearly all from the sugar. A sugar-free mix has 0 to 20." },
      ],
    },
    chart: {
      heading: "How much sodium is in one stick",
      takeaway: "Four mixes that look alike on the shelf, and the saltiest has five times the sodium of the mildest.",
      metric: "sodium",
      max: 500,
      axis: "Milligrams of sodium per serving",
      bars: [
        { id: "43", name: "Liquid I.V. Hydration Multiplier", ourPick: true },
        { id: "169", name: "Liquid I.V. Sugar-Free" },
        { id: "94", name: "Sports Research Hydrate", ourPick: true },
        { id: "168", name: "Sooergy Hydration Packets" },
      ],
      note: "All Lemon Lime except Hydrate, which is Cherry Pomegranate.",
    },
    sections: [
      {
        heading: "Do you need electrolytes at all?",
        body: [
          "Often, no. The National Athletic Trainers’ Association says that, as a general rule, activity under an hour calls for nothing but water.[[nata-fluid]] Regular meals replace the salt you lose on a normal day.",
          "Most of us are not short on sodium, either. Americans average about 3,400mg a day, against a recommended limit of 2,300mg.[[fda-sodium]]",
        ],
        table: {
          caption: "What to drink, and when",
          columns: ["Your day", "What to reach for"],
          rows: [
            ["Desk work, errands, a short walk", "Water"],
            ["A workout under an hour", "Water"],
            ["More than an hour, or hard intervals", "A mix with electrolytes, carbs, or both"],
            ["Hours outside in the heat", "Sodium and carbs, with regular drinks"],
            ["You just like flavored water", "A sugar-free, low-sodium mix"],
          ],
        },
      },
      {
        heading: "How much sodium should you look for?",
        body: [
          "It depends on how much you sweat. If you finish long workouts with white streaks on your shirt or hat, the higher end makes sense. If you barely sweat, it doesn’t.",
          "Use the percentage on the label. The FDA counts 5% of the Daily Value or less as low, and 20% or more as high.[[fda-sodium]] A 500mg stick is 22%, so two or three a day is a lot of salt on top of food.",
        ],
      },
      {
        heading: "Is the sugar good or bad?",
        body: [
          "It depends on what you are doing. In workouts over an hour, carbs in the drink can help keep you going.[[nata-fluid]] On the couch, it is just sugar: 11g in one stick, against a Daily Value of 50g for added sugar.[[fda-added-sugars]]",
        ],
        table: {
          caption: "One stick of each",
          columns: ["Mix", "Sodium", "Potassium", "Sugar", "Calories"],
          rows: [
            ["Liquid I.V. Hydration Multiplier", { id: "43", stat: "sodium" }, "370mg", { id: "43", stat: "sugar" }, { id: "43", stat: "calories" }],
            ["Liquid I.V. Sugar-Free", { id: "169", stat: "sodium" }, "370mg", { id: "169", stat: "sugar" }, { id: "169", stat: "calories" }],
            ["Sports Research Hydrate", { id: "94", stat: "sodium" }, "200mg", { id: "94", stat: "sugar" }, { id: "94", stat: "calories" }],
            ["Sooergy Hydration Packets", { id: "168", stat: "sodium" }, "380mg", { id: "168", stat: "sugar" }, { id: "168", stat: "calories" }],
          ],
        },
      },
      {
        heading: "How much should you drink?",
        body: [
          "Performance tends to drop once you have lost about 2% of your body weight in sweat, or a little over 3 pounds for a 165-pound person.[[nata-fluid]] To learn your own number, weigh yourself before and after a long workout.",
          "More is not better. Drinking far beyond what you sweat out can push blood sodium dangerously low, and that can happen with sports drinks too.[[nata-fluid]] If you don’t know your sweat rate, drinking when you are thirsty is a safe plan.",
        ],
      },
      {
        heading: "Who should be careful?",
        body: [
          "Check with your doctor before using these every day if you have high blood pressure, heart or kidney disease, or take medication that affects sodium or potassium.",
          "Vomiting, diarrhea, confusion, or fainting is a medical problem, not a shopping one. Get care instead of relying on a drink mix.",
        ],
      },
    ],
    mistakes: [
      { title: "Drinking them all day out of habit", body: "Three 500mg sticks come to 1,500mg of sodium, or 65% of the daily limit, before you eat anything." },
      { title: "Reading “electrolytes” as one number", body: "Some labels add the minerals together. Look for the sodium line, since that is what you mostly lose in sweat." },
      { title: "Buying on vitamins", body: "Added B vitamins make a label look busy. They don’t replace anything you sweat out in meaningful amounts." },
    ],
    checklist: [
      "Sodium per stick matches how much you sweat",
      "Sugar only if it is for long workouts",
      "You know how much water to mix it with",
      "It fits with the salt in the rest of your day",
      "No allergens. Some mixes contain coconut water",
    ],
    faqs: [
      {
        question: "Do I need electrolytes if I'm not exercising heavily?",
        answer: "Usually not. Water and regular meals cover most people on a normal day. Heat, long workouts, and heavy sweating are the main reasons to add a mix.",
      },
      {
        question: "What's the difference between electrolyte drinks and sports drinks like Gatorade?",
        answer: "Mostly the balance. Classic sports drinks lean on sugar for fuel, with modest sodium. Stick mixes usually have more sodium and less sugar, or none. Compare sodium and sugar per serving and you will see which kind you have.",
      },
      {
        question: "Can you get too much sodium from electrolyte drinks?",
        answer: "Yes. One 500mg stick is 22% of the 2,300mg daily limit.[[fda-sodium]] Several a day adds up quickly, especially if you have high blood pressure.",
      },
      {
        question: "Do electrolytes help with muscle cramps?",
        answer: "Sometimes, but don’t count on it. Tired muscles cause cramps too, not just lost salt. If you cramp often, or when you are not exercising, ask a doctor.",
      },
    ],
  },
  {
    slug: "how-to-read-supplement-labels",
    title: "How to Read a Supplement Label",
    categoryLabel: "Every category",
    summary:
      "A line-by-line walk through a real label: serving sizes, Daily Values, proprietary blends, hidden zeros, and which claims on the front mean something.",
    short: [
      "Turn it around. The front is advertising. The panel on the back is where the rules are.",
      "Read the serving size first. Every other number depends on it.",
      "Look for an amount next to every ingredient you care about. If there isn’t one, you can’t compare it.",
      "Remember that nobody approved it first. The FDA does not sign off on supplements before they are sold.[[fda-supplements]]",
    ],
    pickIds: [],
    label: {
      heading: "A real label, line by line",
      intro: "This is Clean Nutraceuticals Creatine for Women in Strawberry Watermelon. We chose it because one panel shows nearly everything a label can throw at you.",
      productId: "274",
      productName: "Clean Nutraceuticals Creatine for Women, Strawberry Watermelon",
      panelTitle: "Supplement Facts",
      rows: [
        { name: "Creatine Monohydrate", value: "5,000mg", title: "The ingredient you came for", note: "Listed by name, with its own amount. Labels often switch to milligrams, which looks bigger: 5,000mg is 5g." },
        { name: "Serving size", value: { id: "274", stat: "servingSize" }, title: "Serving size", note: "Every number below is for this much powder. Creatine is 5g of the 9.8g scoop, so about half is something else." },
        { name: "Servings per container", value: "About 30", title: "Servings per container", note: "How many days it lasts if you take one a day." },
        { name: "Biotin", value: "10,000mcg (33,333%)", title: "Percent Daily Value", note: "How one serving compares with a day’s reference amount. Numbers this far past 100% are a cue to check what else you take." },
        { name: "Multi-Collagen Proprietary Blend", value: "1,143mg", title: "A proprietary blend", note: "Four kinds of collagen share this one total. The label does not say how much of each you get." },
        { name: "Myo-Inositol", value: "500mg †", title: "The little dagger", note: "It means there is no Daily Value for this ingredient. It is not a warning, and not a sign of quality." },
      ],
    },
    sections: [
      {
        heading: "Nutrition Facts or Supplement Facts?",
        body: ["They look alike, but they follow different rules. Which one you see depends on whether the product is sold as a food or as a supplement."],
        table: {
          caption: "The two panels",
          columns: ["", "Nutrition Facts", "Supplement Facts"],
          rows: [
            ["Found on", "Protein powders, shakes, bars, many drink mixes", "Creatine, pre-workout, capsules, vitamins"],
            ["Built around", "Calories, fat, carbs, sugar, protein", "The amount of each active ingredient"],
            ["Missing lines mean", "Not a significant source, often noted at the bottom", "Zero or close to it. Those don’t get listed[[fda-supplement-panel]]"],
            ["Can hide amounts in a blend", "No", "Yes, as a proprietary blend"],
          ],
        },
      },
      {
        heading: "Start with the serving size",
        body: [
          "A serving can be a scoop, two scoops, four capsules, or a whole bottle. On food labels it reflects what people typically have. It is not a recommendation.[[fda-nutrition-facts]]",
          "That is why two products can look different when they are nearly the same. Here is a real case.",
        ],
        table: {
          caption: "Bigger serving, not better powder",
          columns: ["", "Gold Standard Whey", "Premier Protein Powder"],
          rows: [
            ["Serving size", { id: "10", stat: "servingSize" }, { id: "7", stat: "servingSize" }],
            ["Protein", { id: "10", stat: "protein" }, { id: "7", stat: "protein" }],
            ["Calories", { id: "10", stat: "calories" }, { id: "7", stat: "calories" }],
            ["Share that is protein", { id: "10", stat: "proteinShare" }, { id: "7", stat: "proteinShare" }],
          ],
          note: "To get the last row, divide the grams of protein by the grams in one serving.",
        },
        after: ["Premier looks 25% stronger. Gram for gram, they are the same."],
      },
      {
        heading: "Make sense of the percentages",
        body: [
          "Percent Daily Value, or %DV, shows how much of a day’s reference amount is in one serving. The quick rule: 5% or less is low, and 20% or more is high.[[fda-daily-value]]",
          "High is good for something you want more of, like fiber. It is a reason to slow down for sodium and added sugar. Two Daily Values to remember are 2,300mg for sodium and 50g for added sugar.[[fda-daily-value]]",
        ],
        after: [
          "Ingredients like creatine, caffeine, and citrulline have no Daily Value, so their percentage column holds a symbol instead.[[fda-supplement-panel]] For those, compare the amount with what studies used. Our [creatine](/guides/creatine) and [pre-workout](/guides/pre-workout) guides list those amounts.",
        ],
      },
      {
        heading: "When zero doesn’t mean zero",
        body: ["Labels are allowed to round small amounts down.[[cfr-nutrition]] One serving hardly matters. Several a day might."],
        table: {
          caption: "What a label can call zero",
          columns: ["The label says", "One serving can have"],
          rows: [
            ["0 calories", "Less than 5 calories"],
            ["0g sugar", "Less than 0.5g"],
            ["0g fat", "Less than 0.5g"],
            ["0mg sodium", "Less than 5mg"],
          ],
        },
      },
      {
        heading: "Read the ingredient list from the front",
        body: [
          "Ingredients are listed by weight, heaviest first.[[fda-ingredients]] The first two or three are most of what is in the tub.",
        ],
        bullets: [
          "On a protein powder, the first word tells you the type: whey isolate, whey concentrate, or casein.",
          "Sweeteners have many names. Sucralose, acesulfame potassium, stevia (or steviol glycosides), and erythritol are the common ones.",
          "On a Supplement Facts panel, “Other ingredients” covers everything that is not active, such as flavors, colors, capsules, and sweeteners.",
          "Look for the “Contains” line for allergens. The nine major ones are milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, and sesame.[[fda-allergens]]",
        ],
      },
      {
        heading: "Spot a proprietary blend",
        body: [
          "A blend can go by any name: “matrix,” “complex,” “performance blend.” The giveaway is one weight for a group of ingredients. The company has to list them from most to least, but does not have to say how much of each.[[fda-supplement-panel]]",
          "A small blend of extras is nothing to worry about. A blend that hides the main ingredient is a good reason to choose something else.",
        ],
      },
      {
        heading: "What the front of the tub really tells you",
        body: ["Front-label phrases are written to sell. Each one has a line on the back that confirms it or doesn’t."],
        table: {
          caption: "Common claims, and what to check",
          columns: ["The front says", "Check this on the back"],
          rows: [
            ["“Zero sugar”", "Which sweeteners or sugar alcohols it uses instead"],
            ["“Clinically studied”", "Whether the amount matches the amount in the study"],
            ["“Stimulant free”", "Coffee, green tea, guarana, or yerba mate in the ingredients"],
            ["“3X the electrolytes”", "The sodium line, in milligrams"],
            ["“Supports muscle growth”", "The disclaimer. Claims like this are not reviewed by the FDA first"],
          ],
        },
        after: [
          "That last kind must carry a set disclaimer: “This statement has not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.”[[fda-claims]]",
        ],
      },
      {
        heading: "Do certification seals matter?",
        body: [
          "They can. The FDA does not approve supplements for safety or effectiveness before they are sold.[[fda-supplements]] An independent seal means someone other than the brand has checked the product.",
          "NSF Certified for Sport, for example, tests for more than 280 banned substances.[[nsf-sport]] Informed Choice and Informed Sport are similar programs. If you compete in a tested sport, look for one of these, and confirm the product on the program’s own website. A logo on a tub is easy to print.",
          "A seal doesn’t promise that a product will work for you, and a missing one doesn’t make it bad.",
        ],
      },
    ],
    mistakes: [
      { title: "Mixing up mg, mcg, and g", body: "1g is 1,000mg, and 1mg is 1,000mcg. A label that says 5,000mg and one that says 5g are offering the same thing." },
      { title: "Reading the scoop weight as the dose", body: "A 7g scoop of flavored creatine holds 5g of creatine. The other 2g is flavor and sweetener." },
      { title: "Checking one product at a time", body: "Caffeine, biotin, creatine, and sodium turn up in several products. Line up the labels of everything you take in a day." },
    ],
    checklist: [
      "Read the serving size, and the number of scoops or pills in it",
      "Find the main ingredient and its own amount",
      "Compare that amount with what studies used",
      "Look for blends that hide amounts",
      "Read the first three ingredients, then the “Contains” line",
      "Add it to whatever else you already take",
    ],
    faqs: [
      {
        question: "What does the † symbol mean on a supplement label?",
        answer: "It usually means “Daily Value not established.” There is no official daily reference amount for that ingredient, so the label can’t show a percentage.[[fda-supplement-panel]]",
      },
      {
        question: "Does the FDA approve supplements?",
        answer: "No, not before they are sold. Companies are responsible for making sure their products are safe and labeled correctly, and the FDA can step in afterward.[[fda-supplements]]",
      },
      {
        question: "Is more than 100% of the Daily Value bad?",
        answer: "Not always, but it is a reason to look closer. Some vitamins pass out of the body easily and others build up. Add up what you get from everything you take, and ask a pharmacist or doctor about anything far above 100%.",
      },
      {
        question: "Why do two flavors of the same product have different numbers?",
        answer: "Flavoring takes up space. Cocoa, cookie pieces, and sweeteners change the scoop size, calories, and sugar. Always read the label for the flavor you are buying.",
      },
    ],
  },
];

/** The id of a heading on a guide page. */
export function guideAnchor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuideByCategory(category: string): Guide | undefined {
  return GUIDES.find((g) => g.category === category);
}

const CITATION = /\[\[([a-z-]+)\]\]/g;
const LINK = /\[([^\]]+)\]\((\/[^)]+)\)/g;

/** Every string in a guide, in reading order. */
function collectStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(collectStrings);
  return [];
}

/** Sources a guide cites, numbered in the order they first appear. */
export function getGuideSources(guide: Guide): GuideSourceId[] {
  const { short, decisions, label, chart, sections, mistakes, faqs } = guide;
  const ids = collectStrings([short, decisions, label, chart, sections, mistakes, faqs]).flatMap((text) =>
    [...text.matchAll(CITATION)].map((match) => match[1] as GuideSourceId)
  );
  return [...new Set(ids)];
}

/** Guide text without citation markers or link syntax. */
export function plainGuideText(text: string): string {
  return text.replace(CITATION, "").replace(LINK, "$1");
}

export function getGuideReadingMinutes(guide: Guide): number {
  const { slug, title, category, categoryLabel, pickIds, ...content } = guide;
  void [slug, title, category, categoryLabel, pickIds];
  const words = collectStrings(content).map(plainGuideText).join(" ").split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
