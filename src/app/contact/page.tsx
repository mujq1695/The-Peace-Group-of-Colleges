import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import ContactForm from "@/components/forms/ContactForm";
import CampusContactPanel from "@/components/contact/CampusContactPanel";
import { campuses } from "@/data/campuses";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with The PEACE Group of Schools & Colleges — head office and campus contacts.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Get in Touch"
            title="Contact Us"
            description="Reach our head office or any campus directly — we're happy to help."
            align="left"
          />
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl font-bold text-navy">Send Us a Message</h2>
            <GoldDivider align="left" />
            <ContactForm />
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="font-heading text-2xl font-bold text-navy">Head Office</h2>
            <GoldDivider align="left" />
            <div className="flex flex-col gap-2 text-text-secondary">
              <p>Mehtab Abbasi Road, Abbottabad, KP</p>
              <a href="tel:03423131444" className="font-semibold text-navy hover:text-accent">
                0342-3131444
              </a>
              <a href="mailto:info@thepeace.edu.pk" className="font-semibold text-navy hover:text-accent">
                info@thepeace.edu.pk
              </a>
            </div>

            <h3 className="mt-6 font-heading text-lg font-bold text-navy">Campus Contacts</h3>
            <GoldDivider align="left" />
            <CampusContactPanel campuses={campuses} />
          </div>
        </Container>
      </section>
    </div>
  );
}
