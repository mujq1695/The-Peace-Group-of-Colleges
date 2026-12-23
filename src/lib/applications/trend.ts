const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_DAYS = 14;
const MAX_DAILY = 31;
const MAX_WEEKLY = 26 * 7;

export type TrendPoint = { label: string; detail: string; count: number };

const format = (time: number, options: Intl.DateTimeFormatOptions) =>
  new Date(time).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

/**
 * Turns days with applications into evenly spaced points up to `end` or the last of them, with zeros where nothing
 * came in. Days for the first month, then weeks (from Monday), then months, so the chart stays
 * readable. Days are YYYY-MM-DD.
 */
export function buildTrend(
  days: { day: string; count: number }[],
  end?: string
): { unit: "day" | "week" | "month"; points: TrendPoint[] } {
  if (days.length === 0) return { unit: "day", points: [] };
  const newest = Date.parse(days[days.length - 1].day);
  const last = end ? Math.max(Date.parse(end), newest) : newest;
  const first = Math.min(Date.parse(days[0].day), last - (MIN_DAYS - 1) * DAY_MS);
  const length = (last - first) / DAY_MS + 1;
  const unit = length <= MAX_DAILY ? "day" : length <= MAX_WEEKLY ? "week" : "month";

  const startOf = (time: number) => {
    const date = new Date(time);
    if (unit === "month") return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1);
    return unit === "week" ? time - ((date.getUTCDay() + 6) % 7) * DAY_MS : time;
  };
  const next = (time: number) => {
    if (unit === "day") return time + DAY_MS;
    if (unit === "week") return time + 7 * DAY_MS;
    const date = new Date(time);
    return Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1);
  };

  const counts = new Map<number, number>();
  for (const { day, count } of days) {
    const start = startOf(Date.parse(day));
    counts.set(start, (counts.get(start) ?? 0) + count);
  }

  const points: TrendPoint[] = [];
  for (let time = startOf(first); time <= last; time = next(time)) {
    const day = format(time, { day: "numeric", month: "short" });
    const long = format(time, { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    points.push({
      label: unit === "month" ? format(time, { month: "short", year: "2-digit" }) : day,
      detail:
        unit === "month"
          ? format(time, { month: "long", year: "numeric" })
          : unit === "week"
            ? `Week of ${format(time, { day: "numeric", month: "long", year: "numeric" })}`
            : long,
      count: counts.get(time) ?? 0,
    });
  }
  return { unit, points };
}
