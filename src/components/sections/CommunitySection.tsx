import Link from "next/link";
import { PiQuotes } from "react-icons/pi";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import Button from "@/components/ui/Button";
import { testimonials } from "@/data/testimonials";
import { news } from "@/data/news";

function dateParts(dateStr: string) {
  const [, , day] = dateStr.split("-");
  const monthLabel = new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-GB", { month: "short" });
  return { day, monthLabel };
}

export default function CommunitySection() {
  const testimonial = testimonials[0];
  const announcements = news.slice(0, 3);

  return (
    <section className="bg-background py-16 md:py-24">
      <Container className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-4 rounded-lg border border-border bg-white p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            From Our Community
          </span>
          <PiQuotes size={28} className="text-accent" aria-hidden="true" />
          <p className="font-heading text-base italic leading-relaxed text-navy/90">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <div className="mt-auto border-t border-border pt-3">
            <p className="font-heading text-sm font-bold text-navy">{testimonial.name}</p>
            <p className="text-xs text-text-secondary">{testimonial.role}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-border bg-white p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Latest Announcements
          </span>
          <div className="flex flex-col divide-y divide-border">
            {announcements.map((item) => {
              const { day, monthLabel } = dateParts(item.date);
              return (
                <Link
                  key={item.slug}
                  href={`/news/${item.slug}`}
                  className="group flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="flex shrink-0 flex-col items-center rounded-md bg-navy px-2.5 py-1.5 text-white">
                    <span className="font-heading text-sm font-bold leading-none">{day}</span>
                    <span className="text-[9px] uppercase leading-none">{monthLabel}</span>
                  </div>
                  <div className="flex flex-col">
                    <p className="font-heading text-sm font-bold text-navy group-hover:text-accent">
                      {item.title}
                    </p>
                    <span className="text-xs font-semibold text-accent">Know More →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="on-dark flex flex-col justify-between gap-4 rounded-lg bg-navy p-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Visit Us
            </span>
            <h3 className="mt-2 font-heading text-xl font-bold text-white">
              Schedule a Campus Tour
            </h3>
            <div className="mt-3">
              <GoldDivider align="left" />
            </div>
            <p className="mt-3 text-sm text-white/75">
              Visit your nearest campus and experience the PEACE difference in person.
            </p>
          </div>
          <Button href="/contact" variant="outline-light" className="self-start">
            Book Your Tour
          </Button>
        </div>
      </Container>
    </section>
  );
}
