import Image from "next/image";
import { PiStudentFill } from "react-icons/pi";
import type { Alumnus } from "@/lib/types";

export default function AlumniCard({ alumnus }: { alumnus: Alumnus }) {
  const { name, classOf, achievement, campus, now, photo } = alumnus;

  return (
    <div className="flex items-start gap-5 rounded-lg border border-border bg-white p-5 shadow-sm">
      <div className="on-dark relative flex h-[140px] w-28 shrink-0 items-center justify-center overflow-hidden rounded-md bg-navy">
        {photo ? (
          <Image src={photo} alt={name} fill sizes="112px" className="object-cover object-top" />
        ) : (
          <PiStudentFill size={48} className="text-accent" aria-hidden="true" />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-heading text-xl font-bold leading-tight text-navy">{name}</h3>
        <span className="h-0.5 w-8 bg-accent" aria-hidden="true" />
        <p className="text-sm font-semibold text-accent">
          {campus ? `${classOf} · ${campus}` : classOf}
        </p>
        {achievement && <p className="text-sm text-text-secondary">{achievement}</p>}
        {now && <p className="text-sm text-text-secondary">{now}</p>}
      </div>
    </div>
  );
}
