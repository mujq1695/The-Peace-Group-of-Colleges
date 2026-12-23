import { NextResponse } from "next/server";
import { getCampusBySlug } from "@/data/campuses";
import { toCsv, toExcel } from "@/lib/applications/export";
import { readFilters } from "@/lib/applications/filters";
import { pakistanDay } from "@/lib/applications/format";
import { listApplications } from "@/lib/applications/store";
import { canExport } from "@/lib/portal/accounts";
import { getStaff } from "@/lib/portal/session";
import { isOverLimit, tooManyRequests } from "@/lib/rateLimit";

/** Per person in 15 minutes. */
const MAX_EXPORTS = 20;
const MAX_ROWS = 5000;

const TYPES = {
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv; charset=utf-8",
};

const fail = (error: string, status: number) =>
  NextResponse.json({ ok: false, error }, { status });

/** Applications as a file, with the same filters in the address as the list. */
export async function GET(request: Request) {
  const staff = await getStaff();
  if (!staff) return fail("signed-out", 401);
  if (!canExport(staff)) return fail("not-allowed", 403);

  const query = new URL(request.url).searchParams;
  const format = query.get("format") === "csv" ? "csv" : "xlsx";
  const filters = readFilters((name) => query.get(name) ?? "", staff);

  try {
    if (await isOverLimit(`export:${staff.id}`, MAX_EXPORTS)) return tooManyRequests();
    const { applications, total } = await listApplications(staff, { ...filters, limit: MAX_ROWS });
    if (total > MAX_ROWS) return fail("too-large", 413);

    const file = format === "csv" ? toCsv(applications) : await toExcel(applications);
    const campusSlug = staff.role === "super-admin" ? filters.campusSlug : staff.campusSlug;
    const name = [
      "applications",
      getCampusBySlug(campusSlug ?? "")?.slug,
      filters.session,
      filters.status,
      pakistanDay(new Date()),
    ]
      .filter(Boolean)
      .join("-");
    // Streamed, because the host caps the size of a response sent in one piece.
    return new Response(new Blob([new Uint8Array(file)]).stream(), {
      headers: {
        "Content-Type": TYPES[format],
        "Content-Disposition": `attachment; filename="${name}.${format}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Applications not exported:", error);
    return fail("unavailable", 503);
  }
}
