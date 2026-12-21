"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/portal/actions";

export default function PortalNav({ name, showStaff }: { name: string; showStaff: boolean }) {
  const pathname = usePathname();
  const onStaff = pathname.startsWith("/portal/staff");
  const onAccount = pathname.startsWith("/portal/account");
  const onApplications = !onStaff && !onAccount;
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
          <button type="submit" className="font-semibold underline underline-offset-4 hover:text-accent">
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
