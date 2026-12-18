import type { Metadata } from "next";
import {
  PiSparkleFill,
  PiClock,
  PiFileText,
  PiUsersThree,
  PiShieldCheck,
  PiTShirt,
  PiSignOut,
} from "react-icons/pi";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import GoldDivider from "@/components/ui/GoldDivider";
import {
  coCurricularActivities,
  attendancePolicy,
  resultsPolicy,
  ptmPolicy,
  conductPolicy,
  uniformDetails,
  withdrawalSteps,
} from "@/data/studentAffairs";

export const metadata: Metadata = {
  title: "Student Affairs",
  description:
    "Attendance, results, Parent-Teacher Meetings, conduct, uniform, co-curricular activities, and withdrawal policies at The PEACE Group of Schools & Colleges.",
};

function ActivityIcon() {
  return <PiSparkleFill size={18} className="text-accent" aria-hidden="true" />;
}
function ClockIcon() {
  return <PiClock size={18} className="text-accent" aria-hidden="true" />;
}
function DocumentIcon() {
  return <PiFileText size={18} className="text-accent" aria-hidden="true" />;
}
function PeopleIcon() {
  return <PiUsersThree size={18} className="text-accent" aria-hidden="true" />;
}
function ShieldIcon() {
  return <PiShieldCheck size={18} className="text-accent" aria-hidden="true" />;
}
function ShirtIcon() {
  return <PiTShirt size={18} className="text-accent" aria-hidden="true" />;
}
function ExitIcon() {
  return <PiSignOut size={18} className="text-accent" aria-hidden="true" />;
}

const QUICK_LINKS = [
  { href: "#activities", label: "Co-Curricular", Icon: ActivityIcon },
  { href: "#attendance", label: "Attendance", Icon: ClockIcon },
  { href: "#results", label: "Results", Icon: DocumentIcon },
  { href: "#ptm", label: "PTMs", Icon: PeopleIcon },
  { href: "#conduct", label: "Conduct", Icon: ShieldIcon },
  { href: "#uniform", label: "Uniform", Icon: ShirtIcon },
  { href: "#withdrawal", label: "Withdrawal", Icon: ExitIcon },
];

export default function StudentAffairsPage() {
  const sportsActivities = coCurricularActivities.filter((a) => a.category === "Sports");
  const literaryActivities = coCurricularActivities.filter((a) => a.category === "Literary & Cultural");

  return (
    <div className="flex flex-col">
      <section className="bg-background py-16 md:py-20">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Policies & Campus Life"
            title="Student Affairs"
            description="How attendance, results, conduct, and campus life work day-to-day at PEACE — built on the same principle as everything else we do: fairness applied consistently."
            align="left"
          />
        </Container>
      </section>

      <nav
        aria-label="Student Affairs sections"
        className="sticky top-20 md:top-[117px] z-30 border-y border-border bg-white"
      >
        <Container className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_LINKS.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              className="flex shrink-0 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-navy transition-colors hover:border-accent hover:text-accent"
            >
              <Icon />
              {label}
            </a>
          ))}
        </Container>
      </nav>

      <section id="activities" className="scroll-mt-40 bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Beyond the Classroom
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy md:text-3xl">
              Co-Curricular Activities
            </h2>
            <div className="mt-4">
              <GoldDivider align="left" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-lg font-bold text-navy">Sports</h3>
              <div className="flex flex-wrap gap-2">
                {sportsActivities.map((activity) => (
                  <span
                    key={activity.name}
                    className="rounded-full border border-accent/50 bg-background px-4 py-1.5 text-sm text-navy"
                  >
                    {activity.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-lg font-bold text-navy">Literary &amp; Cultural</h3>
              <div className="flex flex-wrap gap-2">
                {literaryActivities.map((activity) => (
                  <span
                    key={activity.name}
                    className="rounded-full border border-accent/50 bg-background px-4 py-1.5 text-sm text-navy"
                  >
                    {activity.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="on-dark rounded-lg bg-navy px-6 py-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Since 2014
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-white md:text-2xl">
                The PEACE Festival
              </h3>
              <p className="mt-3 text-sm text-white/75 md:text-base">
                Our annual inter-campus festival brings every PEACE campus together for a week of
                sport and cultural competition. Students also represent PEACE internationally
                through the Copernicus Olympiad and the Kangaroo Test.
              </p>
            </div>
            <div className="rounded-lg border-2 border-accent px-6 py-8">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Literary Life
              </span>
              <h3 className="mt-2 font-heading text-xl font-bold text-navy md:text-2xl">
                Literary Societies &amp; the College Magazine
              </h3>
              <p className="mt-3 text-sm text-text-secondary md:text-base">
                The English Literary Society and Bazm-e-Adab give students a forum to grow
                intellectually, and student creative writing is published each year in the
                College Annual Magazine.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="attendance" className="scroll-mt-40 bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <ClockIcon />
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">Attendance</h2>
          </div>
          <GoldDivider align="left" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {attendancePolicy.map((point) => (
              <div key={point.title} className="flex flex-col gap-2 border-t-2 border-accent pt-5">
                <h3 className="font-heading text-base font-bold text-navy">{point.title}</h3>
                <p className="text-sm text-text-secondary">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="results" className="scroll-mt-40 bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <DocumentIcon />
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Results &amp; Assessment
            </h2>
          </div>
          <GoldDivider align="left" />
          <div className="flex flex-col divide-y divide-border">
            {resultsPolicy.map((point) => (
              <div key={point.title} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6">
                <h3 className="w-full shrink-0 font-heading text-base font-bold text-navy sm:w-56">
                  {point.title}
                </h3>
                <p className="text-sm text-text-secondary">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="ptm" className="scroll-mt-40 bg-background py-16 md:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr] lg:items-start">
          <div className="flex items-start gap-3">
            <PeopleIcon />
            <div>
              <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
                Parent-Teacher Meetings
              </h2>
              <div className="mt-4">
                <GoldDivider align="left" />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-5">
            {ptmPolicy.map((point) => (
              <div key={point.title} className="flex flex-col gap-1">
                <h3 className="font-heading text-base font-bold text-navy">{point.title}</h3>
                <p className="text-sm text-text-secondary">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="conduct" className="scroll-mt-40 bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <ShieldIcon />
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">Student Conduct</h2>
          </div>
          <GoldDivider align="left" />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {conductPolicy.map((point) => (
              <li key={point.title} className="flex items-start gap-3 rounded-lg border border-border bg-background p-5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-bold text-navy">{point.title}</p>
                  <p className="mt-1 text-sm text-text-secondary">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-text-secondary">
            Detailed disciplinary procedures are outlined in the student handbook available from
            your campus office.
          </p>
        </Container>
      </section>

      <section id="uniform" className="scroll-mt-40 bg-background py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <ShirtIcon />
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">Uniform</h2>
          </div>
          <GoldDivider align="left" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {uniformDetails.map((set) => (
              <div key={`${set.level}-${set.season}`} className="rounded-lg border border-border bg-white p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-accent">
                  {set.level} — {set.season}
                </span>
                <ul className="mt-3 flex flex-col gap-2">
                  {set.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="text-sm text-text-secondary">
            Shown above: Montessori and Classes 1st–10th (boys). Girls&apos; uniform and Intermediate
            (11th–12th) specifics vary by campus — your campus office will confirm exact
            requirements and approved suppliers at admission.
          </p>
        </Container>
      </section>

      <section id="withdrawal" className="scroll-mt-40 bg-white py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className="flex items-center gap-3">
            <ExitIcon />
            <h2 className="font-heading text-2xl font-bold text-navy md:text-3xl">
              Withdrawal &amp; Discharge Process
            </h2>
          </div>
          <GoldDivider align="left" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {withdrawalSteps.map((item) => (
              <div key={item.step} className="flex flex-col gap-3">
                <span className="font-heading text-3xl font-bold text-accent">{item.step}</span>
                <h3 className="font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-text-secondary">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
