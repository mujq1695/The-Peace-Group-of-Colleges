import Image from "next/image";
import {
  PiBookOpenTextFill,
  PiChalkboardTeacherFill,
  PiShieldCheckFill,
  PiSoccerBallFill,
  PiChartLineUpFill,
} from "react-icons/pi";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

const HIGHLIGHTS = [
  { icon: PiBookOpenTextFill, label: "Holistic Education" },
  { icon: PiChalkboardTeacherFill, label: "Experienced Faculty" },
  { icon: PiShieldCheckFill, label: "Disciplined Environment" },
  { icon: PiSoccerBallFill, label: "Co-Curricular Focus" },
  { icon: PiChartLineUpFill, label: "Proven Results" },
];

export default function Hero() {
  return (
    <section className="on-dark relative w-full overflow-hidden bg-navy">
      <Image
        src="/hero_img02.png"
        alt="A PEACE Group campus"
        fill
        preload
        className="hero-zoom object-cover"
      />
      {/* On small screens the text spans the photo, so the whole photo is darkened behind it. */}
      <div className="absolute inset-0 bg-navy/80 xl:hidden" />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-navy from-0% via-navy/100 via-25% to-transparent to-100% xl:block" />

      <Container className="relative z-10 flex min-h-[85vh] flex-col justify-center py-20">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            PEACE Through Education
          </span>
          <h1 className="font-heading font-bold leading-[0.95] text-white">
            <span className="block text-6xl sm:text-7xl md:text-8xl">PEACE</span>
            <span className="mt-1 block text-3xl sm:text-4xl md:text-5xl">Through Education</span>
          </h1>
          <span className="h-1 w-20 bg-accent" aria-hidden="true" />
          <p className="max-w-xl text-base text-white/80 md:text-lg">
            Since 2001, The PEACE Group of Schools &amp; Colleges has grown from a single campus in
            Nowshera into a network of {`8+`} districts, delivering Montessori-to-F.Sc education built
            on discipline, fairness, and academic excellence.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Button href="/apply">
              Apply Now <span aria-hidden="true">→</span>
            </Button>
            <Button href="/campuses" variant="outline-light">
              Explore Our Campuses
            </Button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-3 md:grid-cols-5">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                  <Icon size={26} className="text-accent" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-white/80">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
