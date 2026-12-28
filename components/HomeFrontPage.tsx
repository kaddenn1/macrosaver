import Image from "next/image";
import Link from "next/link";
import { capitalize, readStat } from "@/components/BestPickCard";
import { products } from "@/data/products";
import type { Product } from "@/data/types";
import { BEST_PICK_SECTIONS, type BestPick, type BestPickSection } from "@/lib/best-picks";
import { BEST_VALUE_ARTICLES } from "@/lib/best-value";
import { BRAND_COMPARISON_ARTICLES } from "@/lib/brand-comparison";
import { CATEGORY_SLUGS, CATEGORY_TITLES } from "@/lib/categories";
import { GUIDES } from "@/lib/guides";
import { RECIPES } from "@/lib/recipes";

const catalog = products as Product[];

/** Nothing on the front page talks about prices, including headlines pulled from elsewhere. */
const PRICE_TALK = /price|cost|expensive|cheap|value|fancy|\$/i;

type SectionPick = { section: BestPickSection; pick: BestPick };

function getSection(id: string): BestPickSection {
  const section = BEST_PICK_SECTIONS.find((s) => s.id === id);
  if (!section) throw new Error(`Unknown best-picks section: ${id}`);
  return section;
}

const picksFrom = (id: string): SectionPick[] => {
  const section = getSection(id);
  return section.picks.map((pick) => ({ section, pick }));
};
const topPickFrom = (id: string): SectionPick => picksFrom(id)[0];

const RECIPE_ROW = [
  "protein-french-toast",
  "protein-ice-cream",
  "protein-overnight-oats",
  "protein-cheesecake-cups",
  "protein-blondies",
];
const recipeRow = RECIPE_ROW.map((slug) => RECIPES.find((r) => r.slug === slug)).filter(
  (r) => r !== undefined
);
const waffles = RECIPES.find((r) => r.slug === "protein-waffles");

/** Six questions, so the list ends level with the stories beside it. */
const quickAnswers = GUIDES.flatMap((guide, index) =>
  guide.faqs
    .filter((faq) => !PRICE_TALK.test(faq.question))
    .slice(0, index === 0 ? 2 : 1)
    .map((faq) => ({ guide, question: faq.question }))
);
const rankings = [...BEST_VALUE_ARTICLES, ...BRAND_COMPARISON_ARTICLES]
  .filter((article) => !PRICE_TALK.test(article.title))
  .slice(0, 5);

function RowHeading({ id, title, href, linkLabel }: { id: string; title: string; href: string; linkLabel: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-4 border-t-8 border-gray-100 pt-3">
      <h2 id={id} className="text-2xl font-black tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      <Link href={href} className="shrink-0 py-2 text-sm font-bold text-gray-300 underline hover:text-white">
        {linkLabel}
      </Link>
    </div>
  );
}

function getPickDetails({ pick }: SectionPick) {
  const product = catalog.find((p) => p.id === pick.productId);
  if (!product) return null;
  const headline = pick.headlineFact ?? readStat(product, pick.headline);
  const calories = pick.headline === "calories" ? null : readStat(product, "calories");
  const facts = [headline, calories]
    .filter((s) => s !== null)
    .map((s) => `${s.value} ${s.label}`)
    .join(", ");
  return { product, facts, headline, calories };
}

function PickPhoto({
  product,
  crop,
  tight,
  className,
  sizes,
}: {
  product: Product;
  crop?: boolean;
  /** Less white space around the product, for small photos. */
  tight?: boolean;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-white ${className}`}>
      {product.image && (
        <Image
          src={product.image}
          alt=""
          fill
          sizes={sizes}
          className={crop ? "object-cover" : tight ? "object-contain" : "object-contain p-3"}
        />
      )}
    </div>
  );
}

/** Photo on top, headline below. */
function PickTile(entry: SectionPick) {
  const details = getPickDetails(entry);
  if (!details) return null;
  const { section, pick } = entry;
  return (
    <Link href={`/best#${section.id}`} className="group block">
      <PickPhoto
        product={details.product}
        crop={pick.cropPhoto}
        className="aspect-[4/3]"
        sizes="(max-width: 1024px) 50vw, 300px"
      />
      {details.headline && (
        <div className="bg-white px-3 pb-2 text-black">
          <p className="flex items-end justify-between gap-2 border-t-8 border-black pt-2">
            <span className="font-extrabold">{capitalize(details.headline.label)}</span>
            <span className="text-2xl font-black sm:text-3xl leading-none tabular-nums">{details.headline.value}</span>
          </p>
          {details.calories && (
            <p className="mt-2 flex justify-between gap-2 border-t border-black/40 pt-1 text-sm font-bold">
              <span>Calories</span>
              <span className="tabular-nums">{details.calories.value}</span>
            </p>
          )}
        </div>
      )}
      <span className="mt-3 block text-sm font-bold text-[#a3e635]">{section.title}</span>
      <h3 className="mt-1 text-lg font-bold leading-snug text-white group-hover:underline">
        {pick.award}: {pick.name}
      </h3>
    </Link>
  );
}

/** Small photo on the left, headline on the right. */
function PickListItem(entry: SectionPick) {
  const details = getPickDetails(entry);
  if (!details) return null;
  const { section, pick } = entry;
  return (
    <li className="border-b border-gray-800 last:border-b-0">
      <Link href={`/best#${section.id}`} className="group flex items-center gap-4 py-4">
        <PickPhoto product={details.product} crop={pick.cropPhoto} className="h-20 w-20 shrink-0" sizes="160px" />
        <span className="min-w-0">
          <span className="block text-sm font-bold text-[#a3e635]">{pick.award}</span>
          <span className="block text-lg font-bold leading-snug text-white group-hover:underline">
            {pick.name}
          </span>
          <span className="block text-sm text-gray-300">{details.facts}</span>
        </span>
      </Link>
    </li>
  );
}

function PhotoStory({
  href,
  image,
  label,
  title,
  text,
  size = "small",
  priority = false,
}: {
  href: string;
  image: string;
  label: string;
  title: string;
  text?: string;
  size?: "lead" | "small";
  priority?: boolean;
}) {
  const lead = size === "lead";
  return (
    <Link href={href} className="group block">
      <div className={`relative overflow-hidden rounded-lg bg-panel ${lead ? "aspect-[3/2]" : "aspect-[16/9]"}`}>
        <Image
          src={image}
          alt=""
          fill
          priority={priority}
          sizes={lead ? "(max-width: 1024px) 100vw, 640px" : "(max-width: 640px) 100vw, 320px"}
          className="object-cover"
        />
      </div>
      <span className="mt-3 block text-sm font-bold text-[#a3e635]">{label}</span>
      <h3
        className={`mt-1 text-white group-hover:underline ${
          lead
            ? "text-3xl font-black leading-tight tracking-tight sm:text-4xl"
            : "text-lg font-bold leading-snug"
        }`}
      >
        {title}
      </h3>
      {text && <p className="mt-2 max-w-[60ch] leading-relaxed text-gray-300">{text}</p>}
    </Link>
  );
}

export const PROTEIN_CHOICES = [
  "30g-plus-protein",
  "20-29g-protein",
  "clear-protein",
  "zero-sugar-protein",
  "protein-with-caffeine",
];

/** The one question the front page asks first, set as a nutrition label you can tap. */
function ProteinChooser() {
  return (
    <section aria-labelledby="protein-chooser" className="bg-[#a3e635] text-black">
      <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-14">
        <div className="min-w-0">
          <h1 id="protein-chooser" className="text-[clamp(2.75rem,6.4vw,5.75rem)] font-black leading-[0.95] tracking-tight">
            How much protein do you want?
          </h1>
          <p className="mt-5 max-w-[42ch] text-lg font-medium leading-relaxed sm:text-xl">
            {`Pick one. We’ll show you the best few, chosen from ${catalog.length} products by what’s on the label.`}
          </p>
        </div>
        <div className="min-w-0 border-[3px] border-black bg-white px-4 pb-2 pt-3">
          <p className="border-b-[10px] border-black pb-2 text-3xl font-black tracking-tight [font-stretch:112%] sm:text-4xl">
            Protein Picks
          </p>
          <ul>
            {PROTEIN_CHOICES.map((id) => {
              const section = getSection(id);
              const details = getPickDetails(topPickFrom(id));
              return (
                <li key={id} className="border-b border-black last:border-b-0">
                  <Link href={`/best#${id}`} className="group -mx-4 flex items-center gap-4 px-4 py-2.5 hover:bg-black hover:text-white focus-visible:outline-black">
                    {details && (
                      <PickPhoto product={details.product} crop={section.picks[0].cropPhoto} className="h-16 w-16 shrink-0" sizes="96px" tight />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block text-xl font-black leading-tight sm:text-2xl">{section.title}</span>
                      <span className="block truncate text-sm font-medium">
                        {[...new Set(section.picks.map((pick) => pick.name))].join(", ")}
                      </span>
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default function HomeFrontPage() {
  const [leadRecipe, ...moreRecipes] = recipeRow;

  return (
    <>
    <ProteinChooser />
    <div className="mx-auto w-full max-w-[1300px] space-y-16 px-4 pb-24 pt-14 sm:px-6 lg:px-8">
      <section aria-label="Top stories" className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <PhotoStory
            size="lead"
            href="/best#protein-with-caffeine"
            image="/products/premier-protein-cafe-latte.jpg"
            label="Protein With Caffeine"
            title={`${getSection("protein-with-caffeine").picks.length} protein drinks that can replace your coffee`}
            text="See how much caffeine and protein is in each one."
          />
        </div>

        <div className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-1">
          <PhotoStory
            href="/recipes/protein-smoothie"
            image="/recipes/protein-smoothie.png"
            label="Recipe"
            title="A protein smoothie you can make in 5 minutes"
          />
          {waffles?.image && (
            <PhotoStory
              href={`/recipes/${waffles.slug}`}
              image={waffles.image}
              label="Recipe"
              title={`${waffles.title} with ${waffles.nutrition.protein.replace("~", "about ")} of protein`}
            />
          )}
        </div>

        <div className="lg:col-span-3">
          <h2 className="border-t-8 border-gray-100 pt-3 text-xl font-black text-white">Quick answers</h2>
          <ul>
            {quickAnswers.map(({ guide, question }) => (
              <li key={question} className="border-b border-gray-800 last:border-b-0">
                <Link href={`/guides/${guide.slug}`} className="group block py-3">
                  <span className="block font-bold leading-snug text-gray-100 group-hover:underline">
                    {question}
                  </span>
                  <span className="mt-0.5 block text-sm text-gray-400">{guide.categoryLabel}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="home-protein">
        <RowHeading id="home-protein" title="Protein" href="/category/protein" linkLabel="All protein" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {["30g-plus-protein", "20-29g-protein", "clear-protein", "zero-sugar-protein"].map((id) => (
            <PickTile key={id} {...topPickFrom(id)} />
          ))}
        </div>
      </section>

      {leadRecipe?.image && (
        <section aria-labelledby="home-recipes">
          <RowHeading id="home-recipes" title="Recipes" href="/recipes" linkLabel="All recipes" />
          <div className="grid gap-8 lg:grid-cols-2">
            <PhotoStory
              size="lead"
              href={`/recipes/${leadRecipe.slug}`}
              image={leadRecipe.image}
              label={leadRecipe.recipeCategory}
              title={leadRecipe.title}
              text={`${leadRecipe.nutrition.protein.replace("~", "About ")} of protein, ready in ${leadRecipe.totalTime}.`}
            />
            <div className="grid grid-cols-2 content-start gap-x-5 gap-y-7">
              {moreRecipes.map(
                (recipe) =>
                  recipe.image && (
                    <PhotoStory
                      key={recipe.slug}
                      href={`/recipes/${recipe.slug}`}
                      image={recipe.image}
                      label={recipe.recipeCategory}
                      title={recipe.title}
                    />
                  )
              )}
            </div>
          </div>
        </section>
      )}

      <div className="grid gap-x-10 gap-y-16 lg:grid-cols-2">
        {["creatine", "pre-workout"].map((id) => {
          const section = getSection(id);
          return (
            <section key={id} aria-labelledby={`home-${id}`}>
              <RowHeading
                id={`home-${id}`}
                title={section.title}
                href={section.browseHref}
                linkLabel={`All ${section.title.toLowerCase()}`}
              />
              <ul>
                {picksFrom(id).map((entry) => (
                  <PickListItem key={entry.pick.productId} {...entry} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="home-more-picks">
        <RowHeading id="home-more-picks" title="Hydration, bars, and collagen" href="/best" linkLabel="All best picks" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
          {[...picksFrom("electrolytes"), topPickFrom("protein-bars"), topPickFrom("collagen")].map((entry) => (
            <PickTile key={entry.pick.productId} {...entry} />
          ))}
        </div>
      </section>

      <div className="grid gap-x-10 gap-y-16 lg:grid-cols-2">
        <section aria-labelledby="home-guides">
          <RowHeading id="home-guides" title="Buying guides" href="/guides" linkLabel="All guides" />
          <ul>
            {GUIDES.map((guide) => (
              <li key={guide.slug} className="border-b border-gray-800 last:border-b-0">
                <Link href={`/guides/${guide.slug}`} className="block py-4 text-lg font-bold text-white hover:underline">
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="home-rankings">
          <RowHeading id="home-rankings" title="Rankings" href="/best#full-rankings" linkLabel="All rankings" />
          <ul>
            {rankings.map((article) => (
              <li key={article.slug} className="border-b border-gray-800 last:border-b-0">
                <Link href={`/best/${article.slug}`} className="block py-4 text-lg font-bold text-white hover:underline">
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="home-explore">
        <RowHeading id="home-explore" title="Browse every product" href="/brands" linkLabel="Shop by brand" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {CATEGORY_SLUGS.map((slug) => (
            <li key={slug}>
              <Link
                href={`/category/${slug}`}
                className="block rounded-lg border border-gray-700 bg-panel px-4 py-4 font-bold text-gray-100 transition-colors hover:border-[#a3e635] hover:text-[#a3e635]"
              >
                {CATEGORY_TITLES[slug]}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
    </>
  );
}
