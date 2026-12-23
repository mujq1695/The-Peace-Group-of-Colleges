import type { Metadata } from "next";
import { Suspense } from "react";
import { PiChartBarFill } from "react-icons/pi";
import BarChart from "@/components/portal/BarChart";
import ChartCard from "@/components/portal/ChartCard";
import EmptyState from "@/components/portal/EmptyState";
import ExportButtons from "@/components/portal/ExportButtons";
import ReportFilters from "@/components/portal/ReportFilters";
import TrendChart from "@/components/portal/TrendChart";
import LogoLoader from "@/components/ui/LogoLoader";
import { ADMISSION_SESSION, admissionClasses } from "@/data/admissions";
import { applicationStatuses } from "@/data/applicationStatus";
import { campuses, getCampusBySlug } from "@/data/campuses";
import { LISTED_STATUSES, filterQuery, readFilters } from "@/lib/applications/filters";
import { pakistanDay } from "@/lib/applications/format";
import { listSessions, reportApplications } from "@/lib/applications/store";
import { buildTrend } from "@/lib/applications/trend";
import { canExport } from "@/lib/portal/accounts";
import { requireStaff } from "@/lib/portal/session";

export const metadata: Metadata = { title: "Reports" };

const sum = (counts: Partial<Record<string, number>>) =>
  Object.values(counts).reduce<number>((total, count) => total + (count ?? 0), 0);
const percent = (count: number, total: number) => `${Math.round((count / total) * 100)}%`;

function StatTile({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div className="rounded-lg border border-border bg-white p-5">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd>
        <span className="block py-1 text-3xl font-semibold text-navy">
          {value.toLocaleString("en")}
        </span>
        <span className="text-sm text-text-secondary">{hint}</span>
      </dd>
    </div>
  );
}

async function Report({ searchParams }: Pick<PageProps<"/portal/reports">, "searchParams">) {
  const staff = await requireStaff();
  const params = await searchParams;
  const { campusSlug, session = ADMISSION_SESSION } = readFilters((name) => {
    const value = params[name];
    return typeof value === "string" ? value : "";
  }, staff);

  const [report, stored] = await Promise.all([
    reportApplications(staff, { campusSlug, session }),
    listSessions(staff),
  ]);
  const { byStatus, byCampus, byClass, byDay, overdue } = report;

  const isSuper = staff.role === "super-admin";
  const total = sum(byStatus);
  const waiting = byStatus.submitted ?? 0;
  const enrolled = byStatus.enrolled ?? 0;
  const sessions = [...new Set([ADMISSION_SESSION, session, ...stored])].sort().reverse();
  const where =
    getCampusBySlug((isSuper ? campusSlug : staff.campusSlug) ?? "")?.name ?? "All campuses";

  const statuses = LISTED_STATUSES.map((status) => ({
    label: applicationStatuses[status].label,
    count: byStatus[status] ?? 0,
  }));
  const classes = admissionClasses
    .map(({ value, label }) => ({ label, count: byClass[value] ?? 0 }))
    .filter(({ count }) => count > 0);
  const campusRows = campuses
    .map(({ slug, name }) => ({ label: name, statuses: byCampus[slug] ?? {} }))
    .map((row) => ({ ...row, count: sum(row.statuses) }))
    .sort((a, b) => b.count - a.count);
  // An earlier session's chart stops at its last application instead of running on to today.
  const { unit, points } = buildTrend(
    byDay,
    session === ADMISSION_SESSION ? pakistanDay(new Date()) : undefined
  );
  const shareTable = (header: string, rows: { label: string; count: number }[]) => ({
    headers: [header, "Applications", "Share"],
    rows: rows.map(({ label, count }) => [label, count, percent(count, total)]),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Reports</h1>
          <p className="mt-1 text-text-secondary">
            {where}, <span className="whitespace-nowrap">session {session}</span>
          </p>
        </div>
        {total > 0 && canExport(staff) && (
          <ExportButtons query={filterQuery({ campusSlug, session })} count={total} />
        )}
      </div>

      <ReportFilters
        filters={[
          ...(sessions.length > 1
            ? [
                {
                  label: "Session",
                  name: "session",
                  value: session,
                  options: sessions.map((value) => ({ value, label: value })),
                },
              ]
            : []),
          ...(isSuper
            ? [
                {
                  label: "Campus",
                  name: "campus",
                  value: campusSlug ?? "",
                  options: [
                    { value: "", label: "All campuses" },
                    ...campuses.map(({ slug, name }) => ({ value: slug, label: name })),
                  ],
                },
              ]
            : []),
        ]}
      >
        {total === 0 ? (
          <EmptyState Icon={PiChartBarFill}>
            <p>No applications for this session yet. The charts fill in as families apply.</p>
          </EmptyState>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatTile label="Applications" value={total} hint="Including cancelled" />
              <StatTile
                label="Waiting for review"
                value={waiting}
                hint={overdue > 0 ? `${overdue} for over a week` : "None for over a week"}
              />
              <StatTile
                label="Accepted"
                value={byStatus.accepted ?? 0}
                hint="Not enrolled yet"
              />
              <StatTile
                label="Enrolled"
                value={enrolled}
                hint={`${percent(enrolled, total)} of applications`}
              />
            </dl>

            <ChartCard
              title="Applications received"
              subtitle={`New applications per ${unit}`}
              table={{
                headers: [unit[0].toUpperCase() + unit.slice(1), "Applications"],
                rows: points.map((point) => [point.detail, point.count]),
              }}
            >
              <TrendChart
                points={points}
                label={`Applications received per ${unit}, ${total} in total. The table below has every number.`}
              />
            </ChartCard>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <ChartCard
                title="By status"
                subtitle="Where applications stand now"
                table={shareTable("Status", statuses)}
              >
                <BarChart bars={statuses} />
              </ChartCard>
              <ChartCard
                title="By class"
                subtitle="Classes with at least one application"
                table={shareTable("Class", classes)}
              >
                <BarChart bars={classes} />
              </ChartCard>
              {isSuper && !campusSlug && (
                <ChartCard
                  title="By campus"
                  subtitle="Most applications first"
                  className="lg:col-span-2"
                  table={{
                    headers: ["Campus", "All", "Waiting", "Accepted", "Enrolled"],
                    rows: campusRows.map(({ label, count, statuses: own }) => [
                      label,
                      count,
                      own.submitted ?? 0,
                      own.accepted ?? 0,
                      own.enrolled ?? 0,
                    ]),
                  }}
                >
                  <BarChart bars={campusRows} />
                </ChartCard>
              )}
            </div>
          </>
        )}
      </ReportFilters>
    </div>
  );
}

export default function ReportsPage({ searchParams }: PageProps<"/portal/reports">) {
  return (
    <Suspense fallback={<LogoLoader />}>
      <Report searchParams={searchParams} />
    </Suspense>
  );
}
