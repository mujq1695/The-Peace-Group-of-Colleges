"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFormStatus } from "react-dom";
import { signOut } from "@/app/portal/actions";
import PendingButton from "@/components/ui/PendingButton";

function SignOutButton() {
  return (
    <PendingButton
      type="submit"
      loading={useFormStatus().pending}
      loadingLabel="Signing out..."
      className="font-semibold underline underline-offset-4 hover:text-accent disabled:text-white/70"
    >
      Sign out
    </PendingButton>
  );
}

export default function PortalNav({ name, showStaff }: { name: string; showStaff: boolean }) {
  const pathname = usePathname();
  const onStaff = pathname.startsWith("/portal/staff");
  const onAccount = pathname.startsWith("/portal/account");
  const onReports = pathname.startsWith("/portal/reports");
  const onApplications = !onStaff && !onAccount && !onReports;
  const linkClass = (active: boolean) =>
    `border-b-2 py-1 font-semibold hover:text-accent ${active ? "border-accent" : "border-transparent"}`;

  return (
    <div className="flex basis-full flex-wrap items-center gap-x-6 gap-y-2 whitespace-nowrap text-sm sm:flex-1">
      <nav aria-label="Portal" className="flex gap-6">
        <Link
          href="/portal"
          aria-current={onApplications ? "page" : undefined}
          className={linkClass(onApplications)}
        >
          Applications
        </Link>
        <Link
          href="/portal/reports"
          aria-current={onReports ? "page" : undefined}
          className={linkClass(onReports)}
        >
          Reports
        </Link>
        {showStaff && (
          <Link
            href="/portal/staff"
            aria-current={onStaff ? "page" : undefined}
            className={linkClass(onStaff)}
          >
            Staff
          </Link>
        )}
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <Link
          href="/portal/account"
          aria-current={onAccount ? "page" : undefined}
          aria-label={`${name}, my account`}
          className={`max-w-40 truncate ${linkClass(onAccount)}`}
        >
          {name}
        </Link>
        <form action={signOut}>
          <SignOutButton />
        </form>
      </div>
    </div>
  );
}
