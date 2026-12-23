/** Horizontal bars, one per category, with the count at the end and the share on hover. */
export default function BarChart({ bars }: { bars: { label: string; count: number }[] }) {
  const max = Math.max(1, ...bars.map((bar) => bar.count));
  const total = bars.reduce((sum, bar) => sum + bar.count, 0);

  return (
    <ul className="flex flex-col">
      {bars.map(({ label, count }) => (
        <li
          key={label}
          className="group grid grid-cols-[minmax(0,8.5rem)_minmax(0,1fr)] items-center gap-3 rounded py-1.5 text-sm hover:bg-background sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)]"
        >
          <span className="text-charcoal">{label}</span>
          <span className="relative flex items-center gap-2 border-l border-text-secondary/40">
            {count > 0 && (
              <span
                className="h-5 min-w-1 rounded-r bg-navy group-hover:bg-navy-dark"
                style={{ width: `calc((100% - 3.5rem) * ${count / max})` }}
              />
            )}
            <span className={`font-semibold text-navy ${count > 0 ? "" : "pl-2"}`}>
              {count.toLocaleString("en")}
            </span>
            {count > 0 && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-2 z-10 mb-1 hidden whitespace-nowrap rounded-md border border-border bg-white px-3 py-2 text-text-secondary shadow-sm group-hover:block"
              >
                <strong className="text-navy">{Math.round((count / total) * 100)}%</strong> of all
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}
