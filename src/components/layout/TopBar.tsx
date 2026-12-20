import Link from "next/link";
import { PiPhoneFill, PiEnvelopeSimpleFill, PiMapPinFill } from "react-icons/pi";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { SOCIAL_PROFILES } from "@/lib/site";

const [FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL] = SOCIAL_PROFILES;

const SOCIAL_LINKS = [
  { label: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
  { label: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
  { label: "YouTube", href: YOUTUBE_URL, Icon: FaYoutube },
];

const QUICK_LINKS = [
  { label: "Track Application", href: "/track", external: false },
  { label: "Student Portal", href: "https://classroom.google.com/", external: true },
  { label: "Alumni", href: "/alumni", external: false },
];

export default function TopBar() {
  return (
    <div className="on-dark hidden md:block bg-navy-dark text-white/80 text-xs">
      <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between gap-5 whitespace-nowrap px-4 md:px-8">
        <div className="flex items-center gap-5">
          {/* On tablets there is only room for the phone and email. */}
          <span className="hidden items-center gap-2 lg:flex">
            <PiMapPinFill size={15} className="shrink-0 text-accent" aria-hidden="true" />
            <span>Mehtab Abbasi Road, Abbottabad</span>
          </span>
          <span className="flex items-center gap-2">
            <PiPhoneFill size={14} className="shrink-0 text-accent" aria-hidden="true" />
            <a href="tel:03423131444" className="hover:text-accent transition-colors">
              0342-3131444
            </a>
          </span>
          <span className="flex items-center gap-2">
            <PiEnvelopeSimpleFill size={14} className="shrink-0 text-accent" aria-hidden="true" />
            <a href="mailto:info@thepeace.edu.pk" className="hover:text-accent transition-colors">
              info@thepeace.edu.pk
            </a>
          </span>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            {QUICK_LINKS.map((link, index) => (
              <span key={link.label} className="flex items-center gap-3">
                {index > 0 && <span className="text-white/30">|</span>}
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link href={link.href} className="hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                )}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-white/70 transition-colors hover:text-accent"
              >
                <Icon size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
