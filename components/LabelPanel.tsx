export type LabelRow = { name: string; value: string };

/** Black-on-white panel set like a nutrition label. The site's signature graphic: use it for label facts only. */
export default function LabelPanel({
  title,
  headline,
  rows,
  className = "",
}: {
  title?: string;
  headline?: LabelRow | null;
  rows: LabelRow[];
  className?: string;
}) {
  return (
    <div className={`bg-white p-3 text-black ${className}`}>
      {title && <h2 className="border-b border-black pb-1 text-3xl font-black tracking-tight">{title}</h2>}
      <dl>
        {headline && (
          <div className="flex items-end justify-between gap-3 border-b-8 border-black pb-1.5">
            <dt className="text-lg font-extrabold leading-tight">{headline.name}</dt>
            <dd className="text-5xl font-black leading-none tracking-tight tabular-nums">{headline.value}</dd>
          </div>
        )}
        {rows.map((row) => (
          <div
            key={row.name}
            className="flex items-baseline justify-between gap-3 border-b border-black/40 py-1.5 text-[15px] last:border-b-0 last:pb-0"
          >
            <dt className="font-bold">{row.name}</dt>
            <dd className="text-right font-extrabold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
