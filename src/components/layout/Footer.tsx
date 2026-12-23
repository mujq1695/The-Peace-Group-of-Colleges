import Link from "next/link";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { PiArrowSquareOutBold } from "react-icons/pi";
import FacebookFeed from "@/components/layout/FacebookFeed";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { campuses } from "@/data/campuses";
import { SOCIAL_PROFILES } from "@/lib/site";

const QUICK_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Student Affairs", href: "/student-affairs" },
  { label: "Campuses", href: "/campuses" },
  { label: "Alumni", href: "/alumni" },
  { label: "Contact", href: "/contact" },
];

const INFO_LINKS = [
  { label: "Apply Online", href: "/apply" },
  { label: "Track My Application", href: "/track" },
  { label: "Admissions Process", href: "/admissions" },
  { label: "Fee Structure", href: "/admissions/fee-structure" },
  { label: "Uniform & Conduct", href: "/student-affairs#uniform" },
  { label: "News & Events", href: "/news" },
  { label: "Gallery", href: "/gallery" },
  { label: "Achievements", href: "/achievements" },
  { label: "FAQ", href: "/faq" },
];

const PORTAL_LINKS = [
  { label: "Google Classroom", href: "https://classroom.google.com/", external: true },
  { label: "Staff & Faculty Mail", href: "https://bit.ly/35Uiz4i", external: true },
  { label: "Staff Portal", href: "/portal/login", external: false },
];

const [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL] = SOCIAL_PROFILES;

function ExternalIcon() {
  return <PiArrowSquareOutBold size={12} className="shrink-0" aria-hidden="true" />;
}

const SOCIAL_LINKS = [
  { label: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
  { label: "YouTube", href: YOUTUBE_URL, Icon: FaYoutube },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="on-dark bg-navy text-white/80">
      <Container className="grid grid-cols-1 gap-10 py-14 md:grid-cols-2 xl:grid-cols-[1.3fr_0.7fr_1fr_320px]">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={68} />
            <span className="flex flex-col items-center whitespace-nowrap leading-tight">
              <span className="font-heading text-xl font-bold text-white">
                The <span className="text-[#f13333]">PEACE</span> Group
              </span>
              <span className="flex w-full items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.12em] text-accent">
                <span className="h-px flex-1 bg-accent" />
                Schools &amp; Colleges
                <span className="h-px flex-1 bg-accent" />
              </span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Founded in 2001 in Nowshera, The PEACE Group of Schools &amp; Colleges has grown into a
            leading educational network across Khyber Pakhtunkhwa, offering Montessori through F.Sc
            education.
          </p>
          <div className="mt-5 flex items-center gap-4 text-accent">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="hover:text-white transition-colors"
              >
                <Icon size={15} aria-hidden="true" />
              </a>
            ))}
          </div>

          <h3 className="mb-4 mt-8 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
              Mehtab Abbasi Road, Abbottabad, KP
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
              <a href="tel:03423131444" className="hover:text-white transition-colors">
                0342-3131444
              </a>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
              <a href="mailto:info@thepeace.edu.pk" className="hover:text-white transition-colors">
                info@thepeace.edu.pk
              </a>
            </li>
          </ul>

          <div className="mt-6 flex items-center gap-4 text-sm">
            <Link href="/campuses" className="font-semibold text-accent hover:text-white transition-colors">
              View all {campuses.length} campuses →
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/70 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Information
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {INFO_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/70 hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <h3 className="mb-3 mt-6 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Student &amp; Staff Portals
          </h3>
          <ul className="flex flex-col gap-2 text-sm">
            {PORTAL_LINKS.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                    <ExternalIcon />
                  </a>
                ) : (
                  <Link href={link.href} className="text-white/70 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-[0.15em] text-accent">
            Latest on Facebook
          </h3>
          <FacebookFeed />
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 md:flex-row">
          <span>© {year} The PEACE Group of Schools &amp; Colleges. All rights reserved.</span>
          <span className="font-heading italic text-accent/80">PEACE Through Education</span>
        </Container>
      </div>
    </footer>
  );
}
