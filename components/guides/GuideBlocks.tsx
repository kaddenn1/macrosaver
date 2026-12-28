import Image from "next/image";
import Link from "next/link";
import GuideText from "@/components/guides/GuideText";
import LabelPanel from "@/components/LabelPanel";
import { readStat, capitalize } from "@/components/BestPickCard";
import { BEST_PICK_SECTIONS } from "@/lib/best-picks";
import { getChartValue, getGuideProduct, readGuideCell } from "@/lib/guide-stats";
import type { GuideChart, GuideDecision, GuideLabel, GuideSourceId, GuideTable } from "@/lib/guides";

type WithSources = { sources: GuideSourceId[] };

export function GuideHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 border-t-8 border-gray-100 pt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">
      {children}
    </h2>
  );
}

/** Our picks with a photo and the number that matters, for people who won't read the whole guide. */
export function GuidePicks({ pickIds }: { pickIds: string[] }) {
  const picks = pickIds
    .map((id) => {
      const section = BEST_PICK_SECTIONS.find((s) => s.picks.some((p) => p.productId === id));
      const pick = section?.picks.find((p) => p.productId === id);
      return section && pick ? { id, section, pick } : null;
    })
    .filter((entry) => entry !== null);
  // "Best Powder" three times says nothing, so name the group when awards repeat.
  const awardsRepeat = new Set(picks.map(({ pick }) => pick.award)).size < picks.length;

  return (
    <ul className="grid gap-px bg-gray-800 sm:grid-cols-2 lg:grid-cols-1">
      {picks.map(({ id, section, pick }) => {
        const product = getGuideProduct(id);
        const headline = pick.headlineFact ?? readStat(product, pick.headline);
        return (
          <li key={id} className="bg-panel">
            <Link href={`/product/${id}`} className="group flex h-full items-stretch">
              <span className="relative w-28 shrink-0 bg-white sm:w-32">
                {product.image && (
                  <Image src={product.image} alt="" fill className={`${pick.cropPhoto ? "object-cover" : "object-contain p-2"}`} sizes="128px" />
                )}
              </span>
              <span className="flex min-w-0 flex-1 flex-col justify-center p-4">
                <span className="text-sm font-bold text-[#a3e635]">{awardsRepeat ? `${pick.award}: ${section.title}` : pick.award}</span>
                <span className="mt-0.5 text-lg font-extrabold leading-snug text-white group-hover:underline">
                  {pick.name}
                </span>
                {headline && (
                  <span className="mt-1 text-sm text-gray-300">
                    <span className="font-extrabold text-white">{headline.value}</span> {headline.label}, {pick.version}
                  </span>
                )}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function GuideDecisions({ rows }: { rows: GuideDecision[] }) {
  return (
    <ul className="mt-5 border-b border-gray-800">
      {rows.map((row) => (
        <li
          key={row.want}
          className="grid gap-x-6 gap-y-1 border-t border-gray-800 py-4 sm:grid-cols-[1fr_1.2fr_1fr] sm:items-baseline"
        >
          <p className="text-lg font-extrabold leading-snug text-white">{row.want}</p>
          <p className="leading-relaxed text-gray-300">{row.look}</p>
          {row.pick && (
            <p>
              <Link
                href={`/product/${row.pick.id}`}
                className="inline-block py-1 font-bold text-[#a3e635] underline hover:text-white"
              >
                {row.pick.name}
              </Link>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

/** A real label with numbered lines, and a plain explanation for each number. */
export function GuideLabelWalkthrough({ label, sources }: { label: GuideLabel } & WithSources) {
  const [first, ...rest] = label.rows.map((row, index) => ({
    name: row.name,
    value: readGuideCell(row.value),
    marker: index + 1,
  }));
  return (
    <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-[minmax(0,320px)_1fr] md:items-start">
      <figure className="md:sticky md:top-28">
        <div className="bg-white p-1.5">
          <div className="border-2 border-black">
            <p className="border-b border-black px-3 pb-1 pt-2 text-3xl font-black tracking-tight text-black">
              {label.panelTitle}
            </p>
            <LabelPanel headline={first} rows={rest} />
          </div>
        </div>
        <figcaption className="mt-2 text-sm leading-relaxed text-gray-400">
          Selected lines from the label of{" "}
          <Link href={`/product/${label.productId}`} className="underline hover:text-white">
            {label.productName}
          </Link>
          . We moved the most important one to the top.
        </figcaption>
      </figure>
      <ol className="space-y-5">
        {label.rows.map((row, index) => (
          <li key={row.name} className="flex gap-4">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-black text-black"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-extrabold leading-8 text-white">{row.title}</h3>
              <p className="leading-relaxed text-gray-300">
                <GuideText text={row.note} sources={sources} />
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function GuideBarChart({ chart }: { chart: GuideChart }) {
  const unit = chart.metric === "caffeine" || chart.metric === "sodium" ? "mg" : "%";
  const hasOthers = chart.bars.some((bar) => !bar.ourPick);
  return (
    <figure className="mt-6 bg-panel p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm text-gray-300">
        <p className="font-bold">{chart.axis}</p>
        {hasOthers && (
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-3 w-3 bg-[#a3e635]" /> One of our picks
            </span>
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-3 w-3 bg-gray-500" /> Also listed
            </span>
          </p>
        )}
      </div>
      <ul className="space-y-4">
        {chart.bars.map((bar) => {
          const value = getChartValue(bar.id, chart.metric);
          return (
            <li key={bar.id}>
              <Link href={`/product/${bar.id}`} className="group block">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-bold text-gray-100 group-hover:underline">
                    {bar.name}
                    {bar.ourPick && <span className="sr-only"> (one of our picks)</span>}
                  </span>
                  <span className="text-lg font-black tabular-nums text-white">
                    {value}
                    {unit}
                  </span>
                </span>
                <span aria-hidden="true" className="mt-1 block h-3 bg-gray-800">
                  <span
                    className={`block h-full rounded-r-[4px] transition-opacity group-hover:opacity-80 ${bar.ourPick ? "bg-[#a3e635]" : "bg-gray-500"}`}
                    style={{ width: `${(value / chart.max) * 100}%` }}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      {chart.reference && (
        <p className="mt-3 border-r-2 border-white pr-3 text-right text-sm font-bold text-white">
          {chart.reference.label}
        </p>
      )}
      <figcaption className="mt-5 border-t border-gray-800 pt-3 text-sm leading-relaxed text-gray-400">
        {chart.note}
      </figcaption>
    </figure>
  );
}

export function GuideDataTable({ table, sources }: { table: GuideTable } & WithSources) {
  const wide = table.columns.length > 3;
  return (
    <figure className="mt-6">
      {wide && (
        <div className="sm:hidden">
          <p className="border-b-4 border-gray-100 pb-2 text-lg font-extrabold text-white">{table.caption}</p>
          {table.rows.map((row, rowIndex) => (
            <div key={rowIndex} className="border-b border-gray-800 py-4">
              <p className="text-lg font-extrabold text-white">
                <GuideText text={readGuideCell(row[0])} sources={sources} />
              </p>
              <dl className="mt-1.5 space-y-1.5">
                {row.slice(1).map((cell, index) => (
                  <div key={index} className="grid grid-cols-[7rem_1fr] gap-3">
                    <dt className="text-gray-400">{table.columns[index + 1]}</dt>
                    <dd className="tabular-nums text-gray-100">
                      <GuideText text={capitalize(readGuideCell(cell))} sources={sources} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
      <div className={wide ? "hidden sm:block" : undefined}>
        <table className="w-full border-collapse text-left">
          <caption className="pb-2 text-left text-lg font-extrabold text-white">{table.caption}</caption>
          <thead>
            <tr className="border-b-4 border-gray-100">
              {table.columns.map((column, index) => (
                <th key={index} scope="col" className="py-2 pr-4 align-bottom text-sm font-bold text-gray-300 last:pr-0">
                  {column || <span className="sr-only">Detail</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-gray-800">
                {row.map((cell, index) =>
                  index === 0 ? (
                    <th key={index} scope="row" className="py-3 pr-4 align-top font-extrabold text-white">
                      <GuideText text={readGuideCell(cell)} sources={sources} />
                    </th>
                  ) : (
                    <td key={index} className="py-3 pr-4 align-top leading-relaxed tabular-nums text-gray-200 last:pr-0">
                      <GuideText text={capitalize(readGuideCell(cell))} sources={sources} />
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <figcaption className="mt-3 text-sm leading-relaxed text-gray-400">
          <GuideText text={table.note} sources={sources} />
        </figcaption>
      )}
    </figure>
  );
}
