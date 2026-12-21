import type { Metadata } from "next";
import { Suspense } from "react";
import { PiLockKeyFill, PiUsersThreeFill } from "react-icons/pi";
import AddStaffForm from "@/components/portal/AddStaffForm";
import EmailRequests from "@/components/portal/EmailRequests";
import EmptyState from "@/components/portal/EmptyState";
import StaffActions from "@/components/portal/StaffActions";
import LogoLoader from "@/components/ui/LogoLoader";
import { getCampusBySlug } from "@/data/campuses";
import { formatDateTime } from "@/lib/applications/format";
import { canManageStaff, listStaff } from "@/lib/portal/accounts";
import { listEmailRequests } from "@/lib/portal/emailChanges";
import { ROLE_LABELS } from "@/lib/portal/rules";
import { requireStaff } from "@/lib/portal/session";

export const metadata: Metadata = { title: "Staff" };

async function StaffAccounts() {
  const viewer = await requireStaff();
  if (!canManageStaff(viewer)) {
    return (
      <EmptyState title="Not Available" Icon={PiLockKeyFill}>
        <p>Your account can&apos;t manage staff. Ask your campus admin.</p>
      </EmptyState>
    );
  }
  const [accounts, requests] = await Promise.all([listStaff(viewer), listEmailRequests(viewer)]);
  const isSuper = viewer.role === "super-admin";

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px]">
      <div className="flex min-w-0 flex-col gap-6">
        <EmailRequests
          requests={requests.map(({ id, name, email, newEmail, reason }) => ({
            id,
            name,
            email,
            newEmail,
            reason,
          }))}
        />
        {accounts.length === 0 ? (
          <EmptyState title="No Staff Yet" Icon={PiUsersThreeFill}>
            <p>Add your first admissions officer with the form.</p>
          </EmptyState>
        ) : (
          <ul className="divide-y divide-border rounded-lg border border-border bg-white">
            {accounts.map((account) => (
              <li
                key={account.id}
                className="flex flex-col gap-3 p-4 md:flex-row md:flex-wrap md:items-center md:gap-6 md:p-5"
              >
                <div className="min-w-0 flex-1">
                  <p className="break-words font-semibold text-navy">
                    {account.name}
                    {account.id === viewer.id && " (you)"}
                    {!account.isActive && <span className="text-red"> (suspended)</span>}
                  </p>
                  <p className="break-words text-sm text-text-secondary">{account.email}</p>
                  <p className="mt-1 text-sm text-charcoal">
                    {ROLE_LABELS[account.role]}
                    {account.campusSlug && `, ${getCampusBySlug(account.campusSlug)?.name}`}
                  </p>
                  <p className="text-sm text-text-secondary">
                    {account.lastLoginAt
                      ? `Last signed in ${formatDateTime(account.lastLoginAt.toISOString())}`
                      : account.hasPassword
                        ? "Never signed in"
                        : "Invited, no password chosen yet"}
                  </p>
                </div>
                {account.id !== viewer.id && (
                  <StaffActions
                    account={{
                      id: account.id,
                      name: account.name,
                      email: account.email,
                      role: account.role,
                      campusSlug: account.campusSlug,
                      hasPassword: account.hasPassword,
                    }}
                    isActive={account.isActive}
                    canChangePosition={isSuper}
                  />
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
      <AddStaffForm
        campusName={isSuper ? null : (getCampusBySlug(viewer.campusSlug)?.name ?? "")}
      />
    </div>
  );
}

export default function StaffPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-heading text-3xl font-bold text-navy">Staff accounts</h1>
      <Suspense fallback={<LogoLoader />}>
        <StaffAccounts />
      </Suspense>
    </div>
  );
}
