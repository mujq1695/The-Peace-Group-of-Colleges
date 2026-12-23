import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import AnnouncementTicker from "@/components/layout/AnnouncementTicker";
import Header from "@/components/layout/Header";
import NoticePopup from "@/components/layout/NoticePopup";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import JsonLd from "@/components/seo/JsonLd";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE_NAME, SITE_URL, SOCIAL_PROFILES } from "@/lib/site";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: SITE_NAME,
  alternateName: "PEACE Group",
  url: SITE_URL,
  foundingDate: "2001",
  slogan: "PEACE Through Education",
  telephone: "+92-342-3131444",
  email: "info@thepeace.edu.pk",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mehtab Abbasi Road",
    addressLocality: "Abbottabad",
    addressRegion: "Khyber Pakhtunkhwa",
    addressCountry: "PK",
  },
  sameAs: SOCIAL_PROFILES,
};

/** The public website's header and footer. The staff portal has its own layout. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <AnnouncementTicker />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
      <NoticePopup />
      <RevealOnScroll />
    </>
  );
}
