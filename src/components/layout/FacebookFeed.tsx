import { FaFacebookF } from "react-icons/fa6";
import { PiArrowSquareOutBold } from "react-icons/pi";
import { SOCIAL_PROFILES } from "@/lib/site";

const [FACEBOOK_URL] = SOCIAL_PROFILES;

// Facebook's official Page Plugin. It can't be limited to a single post, so the frame height
// is set to show the page header plus the newest post, and `scrolling="no"` keeps older posts
// out of view. The link below the frame leads to the full page.
const FEED_WIDTH = 320;
const FEED_HEIGHT = 680;

const PLUGIN_URL = `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
  href: FACEBOOK_URL,
  tabs: "timeline",
  width: String(FEED_WIDTH),
  height: String(FEED_HEIGHT),
  small_header: "true",
  adapt_container_width: "true",
  hide_cover: "true",
  show_facepile: "false",
  locale: "en_US",
})}`;

export default function FacebookFeed() {
  return (
    <div className="w-full max-w-[320px]">
      <div
        className="relative overflow-hidden rounded-lg border border-white/10 bg-navy-dark"
        style={{ height: FEED_HEIGHT }}
      >
        {/* Sits behind the frame: visible while it loads, or if a browser blocks Facebook. */}
        <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-white/60">
          Our latest post appears here. If it doesn&apos;t load, visit our Facebook page below.
        </p>
        <iframe
          src={PLUGIN_URL}
          title="Latest post from The PEACE Group on Facebook"
          loading="lazy"
          scrolling="no"
          allow="encrypted-media; picture-in-picture; web-share"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white"
      >
        <FaFacebookF size={14} className="shrink-0" aria-hidden="true" />
        See more on Facebook
        <PiArrowSquareOutBold size={12} className="shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
