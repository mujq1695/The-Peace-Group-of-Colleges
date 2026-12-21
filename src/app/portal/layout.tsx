import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PortalNav from "@/components/portal/PortalNav";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { canManageStaff } from "@/lib/portal/accounts";
import { getStaff } from "@/lib/portal/session";

export const metadata: Metadata = {
  title: { default: "Staff Portal", template: "%s | PEACE Staff Portal" },
  description: "Admissions portal for PEACE staff.",
  robots: { index: false, follow: false },
};

async function SignedInNav() {
  const staff = await getStaff();
  return staff && <PortalNav name={staff.name} showStaff={canManageStaff(staff)} />;
}

export default function PortalLayout({ children }: LayoutProps<"/portal">) {
  return (
    <>
      <header className="on-dark border-b-2 border-accent bg-navy text-white">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-2 py-3">
          <Link href="/portal" className="flex items-center gap-3">
            <Logo size={44} />
            <span className="font-heading text-lg font-bold">Staff Portal</span>
          </Link>
          <Suspense>
            <SignedInNav />
          </Suspense>
        </Container>
      </header>
      <main id="main-content" className="flex-1">
        <Container className="py-8 md:py-10">{children}</Container>
      </main>
    </>
  );
}
