import type { Metadata } from "next";
import { Suspense } from "react";
import { EmailForm, NameForm, PasswordForm } from "@/components/portal/OwnAccountForms";
import LogoLoader from "@/components/ui/LogoLoader";
import { getCampusBySlug } from "@/data/campuses";
import { getOwnEmailChange } from "@/lib/portal/emailChanges";
import { ROLE_LABELS } from "@/lib/portal/rules";
import { requireStaff } from "@/lib/portal/session";

export const metadata: Metadata = { title: "My Account" };

async function OwnAccount() {
  const staff = await requireStaff();
  const change = await getOwnEmailChange(staff.id);
  const campus = staff.role !== "super-admin" && getCampusBySlug(staff.campusSlug)?.name;

  return (
    <>
      <div className="rounded-lg border border-border bg-white p-5 md:p-6">
        <p className="break-words text-lg font-semibold text-navy">{staff.email}</p>
        <p className="text-text-secondary">
          {ROLE_LABELS[staff.role]}
          {campus && `, ${campus}`}
        </p>
        {change && (
          <p className="mt-4 break-words border-l-4 border-gold bg-background p-4 text-sm text-charcoal">
            {change.stage === "approval"
              ? `Your request to change your email to ${change.newEmail} is waiting for approval.`
              : `Open the link sent to ${change.newEmail} to finish changing your email.`}
          </p>
        )}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <NameForm name={staff.name} />
          <EmailForm needsApproval={staff.role !== "super-admin"} />
        </div>
        <PasswordForm />
      </div>
    </>
  );
}

export default function AccountPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-heading text-3xl font-bold text-navy">My account</h1>
      <Suspense fallback={<LogoLoader />}>
        <OwnAccount />
      </Suspense>
    </div>
  );
}
