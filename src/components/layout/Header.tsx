import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import DesktopNav from "@/components/layout/DesktopNav";
import MobileNav from "@/components/layout/MobileNav";
import SearchOverlay from "@/components/layout/SearchOverlay";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <TopBar />
      <Container className="flex h-20 items-center justify-between gap-3 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 xl:gap-3">
          <Logo size={70} />
          <span className="hidden flex-col items-center whitespace-nowrap leading-tight sm:flex">
            <span className="font-heading text-xl font-bold text-navy xl:text-2xl">
              The <span className="text-peace-red">PEACE</span> Group
            </span>
            <span className="flex w-full items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-accent xl:text-xs">
              <span className="h-px flex-1 bg-accent" />
              Schools &amp; Colleges
              <span className="h-px flex-1 bg-accent" />
            </span>
          </span>
        </Link>

        <DesktopNav />

        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          <SearchOverlay />
          <Button href="/admissions" className="hidden whitespace-nowrap sm:inline-flex">
            Apply Now
            <span aria-hidden="true">→</span>
          </Button>
          <MobileNav />
        </div>
      </Container>
      <div className="border-b border-border" />
    </header>
  );
}
