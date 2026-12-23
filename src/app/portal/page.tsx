import Link from "next/link";
import { Suspense } from "react";
import { PiMagnifyingGlassBold, PiUserFill } from "react-icons/pi";
import ApplicationBrowser, { ListLink } from "@/components/portal/ApplicationBrowser";
import EmptyState from "@/components/portal/EmptyState";
import ExportButtons from "@/components/portal/ExportButtons";
import StatusBadge from "@/components/portal/StatusBadge";
import LogoLoader from "@/components/ui/LogoLoader";
import { applicationStatuses } from "@/data/applicationStatus";
import { campuses, getCampusBySlug } from "@/data/campuses";
import { LISTED_STATUSES, filterQuery, readFilters } from "@/lib/applications/filters";
import { classLabel, formatDate } from "@/lib/applications/format";
import { countByStatus, listApplications } from "@/lib/applications/store";
import { localPhone } from "@/lib/applications/validation";
import { canExport } from "@/lib/portal/accounts";
import { requireStaff } from "@/lib/portal/session";

const PAGE_SIZE = 25;

async function Applications({ searchParams }: Pick<PageProps<"/portal">, "searchParams">) {
  const staff = await requireStaff();
  const params = await searchParams;
  const param = (name: string) => {
    const value = params[name];
    return typeof value === "string" ? value : "";
  };

  const isSuper = staff.role === "super-admin";
  const { campusSlug, status, search = "" } = readFilters(param, staff);
  const page = Math.min(Math.max(Math.trunc(Number(param("page"))) || 1, 1), 10_000);

  const [{ applications, total }, counts] = await Promise.all([
    listApplications(staff, {
      campusSlug,
      status,
      search,
      limit: PAGE_SIZE,
      offset: (page - 1) * PAGE_SIZE,
    }),
    countByStatus(staff, campusSlug),
  ]);

  const link = (changes: Parameters<typeof filterQuery>[0]) => {
    const query = filterQuery({ campusSlug, status, search, ...changes });
    return query ? `/portal?${query}` : "/portal";
  };
  const all = Object.values(counts).reduce((sum, count) => sum + count, 0);
  const where = isSuper
    ? (getCampusBySlug(campusSlug ?? "")?.name ?? "All campuses")
    : getCampusBySlug(staff.campusSlug)?.name;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-navy">Applications</h1>
          <p className="mt-1 text-text-secondary">{where}</p>
        </div>
        {total > 0 && canExport(staff) && (
          <ExportButtons query={filterQuery({ campusSlug, status, search })} count={total} />
        )}
      </div>

      <ApplicationBrowser
        filters={[undefined, ...LISTED_STATUSES].map((item) => ({
          status: item ?? "",
          label: item ? applicationStatuses[item].label : "All",
          count: item ? (counts[item] ?? 0) : all,
          href: link({ status: item }),
        }))}
        status={status ?? ""}
        search={search}
        campusSlug={campusSlug ?? ""}
        campuses={isSuper ? campuses.map(({ slug, name }) => ({ slug, name })) : undefined}
      >
        {applications.length === 0 ? (
          <EmptyState Icon={search ? PiMagnifyingGlassBold : PiUserFill}>
            {all === 0 ? (
              <p>No applications yet. New ones appear here as soon as families apply.</p>
            ) : (
              <>
                <p>No applications match {search ? `"${search}"` : "this filter"}.</p>
                <ListLink
                  href={link({ status: undefined, search: "" })}
                  status=""
                  className="font-semibold text-navy underline underline-offset-4"
                >
                  Show all applications
                </ListLink>
              </>
            )}
          </EmptyState>
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border bg-white">
            {applications.map((record) => (
              <li key={record.reference}>
                <Link
                  href={`/portal/applications/${record.reference}`}
                  className="grid gap-x-6 gap-y-2 p-4 hover:bg-background sm:grid-cols-2 md:p-5 lg:grid-cols-[1.4fr_1.4fr_1fr_auto] lg:items-center"
                >
                  <span className="min-w-0">
                    <span className="block break-words font-semibold text-navy">
                      {record.student.name}
                    </span>
                    <span className="text-sm text-text-secondary">{record.reference}</span>
                  </span>
                  <span className="text-sm">
                    <span className="block text-charcoal">{classLabel(record)}</span>
                    {isSuper && (
                      <span className="text-text-secondary">
                        {getCampusBySlug(record.campusSlug)?.name}
                      </span>
                    )}
                  </span>
                  <span className="text-sm">
                    <span className="block text-charcoal">{localPhone(record.guardian.phone)}</span>
                    <span className="text-text-secondary">{formatDate(record.submittedAt)}</span>
                  </span>
                  <span className="lg:w-52 lg:text-right">
                    <StatusBadge status={record.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {(page > 1 || total > PAGE_SIZE) && (
          <nav aria-label="Pages" className="flex items-center gap-6 text-sm font-semibold text-navy">
            {page > 1 && (
              <ListLink href={link({ page: page - 1 })} className="underline underline-offset-4">
                Newer
              </ListLink>
            )}
            <span className="font-normal text-text-secondary">
              Page {page}
              {total > 0 && ` of ${Math.ceil(total / PAGE_SIZE)}`}
            </span>
            {page * PAGE_SIZE < total && (
              <ListLink href={link({ page: page + 1 })} className="underline underline-offset-4">
                Older
              </ListLink>
            )}
          </nav>
        )}
      </ApplicationBrowser>
    </div>
  );
}

export default function PortalPage({ searchParams }: PageProps<"/portal">) {
  return (
    <Suspense fallback={<LogoLoader />}>
      <Applications searchParams={searchParams} />
    </Suspense>
  );
}
