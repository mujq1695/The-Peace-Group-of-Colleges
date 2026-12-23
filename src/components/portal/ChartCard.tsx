import type { ReactNode } from "react";

/** A titled chart with the same numbers as a table underneath, for anyone who prefers or needs it. */
export default function ChartCard({
  title,
  subtitle,
  table,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  /** The first column names the row; the rest are numbers. */
  table: { headers: string[]; rows: (string | number)[][] };
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`flex min-w-0 flex-col gap-5 rounded-lg border border-border bg-white p-5 md:p-6 ${className}`}
    >
      <div>
        <h2 className="font-heading text-xl font-bold text-navy">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>}
      </div>
      {children}
      <details className="mt-auto text-sm">
        <summary className="w-fit cursor-pointer font-semibold text-navy underline underline-offset-4">
          Show as a table
        </summary>
        <div className="mt-3 max-h-80 overflow-auto">
          <table className="w-full text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b border-border text-navy">
                {table.headers.map((header, index) => (
                  <th key={header} scope="col" className={`py-2 ${index > 0 ? "pl-4 text-right" : ""}`}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {table.rows.map(([name, ...values]) => (
                <tr key={name}>
                  <th scope="row" className="py-2 font-normal text-charcoal">
                    {name}
                  </th>
                  {values.map((value, index) => (
                    <td key={index} className="py-2 pl-4 text-right tabular-nums text-charcoal">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
