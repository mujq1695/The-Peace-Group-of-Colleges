import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you're looking for doesn't exist.",
};

const HELPFUL_LINKS = [
  { label: "Campuses", href: "/campuses", body: "Find your nearest PEACE campus" },
  { label: "Admissions", href: "/admissions", body: "Session 2026-2027 enrollment" },
  { label: "News & Events", href: "/news", body: "What's happening across PEACE" },
  { label: "Contact", href: "/contact", body: "Reach our head office or a campus" },
];

export default function NotFound() {
  return (
    <SiteShell>
      <div className="on-dark flex min-h-[70vh] flex-col items-center justify-center bg-navy px-4 py-20 text-center">
        <Logo size={48} />
        <span className="mt-6 font-heading text-7xl font-bold text-accent md:text-8xl">404</span>
        <div className="mt-4">
          <GoldDivider />
        </div>
        <h1 className="mt-6 font-heading text-2xl font-bold text-white md:text-3xl">
          This Page Has Wandered Off Campus
        </h1>
        <p className="mt-3 max-w-md text-sm text-white/70 md:text-base">
          The page you&apos;re looking for may have moved, or the address may be mistyped.
          Here&apos;s where you probably meant to go.
        </p>

        <Container className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HELPFUL_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col gap-1 rounded-lg border border-white/15 bg-white/5 p-5 text-left transition-colors hover:border-accent"
            >
              <span className="font-heading text-base font-bold text-white group-hover:text-accent">
                {link.label}
              </span>
              <span className="text-xs text-white/60">{link.body}</span>
            </Link>
          ))}
        </Container>

        <Button href="/" variant="outline-light" className="mt-10">
          Back to Homepage
        </Button>
      </div>
    </SiteShell>
  );
}
