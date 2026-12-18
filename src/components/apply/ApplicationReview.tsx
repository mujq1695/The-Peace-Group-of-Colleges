import { campuses } from "@/data/campuses";
import {
  admissionClasses,
  examBoards,
  genders,
  guardianRelations,
  intermediatePrograms,
  optionLabel,
  residenceOptions,
  resultStatuses,
} from "@/data/admissions";
import type { ApplicationValues } from "@/lib/applications/types";
import { hasPreviousSchool, isIntermediate, needsBoard } from "@/lib/applications/validation";

type Row = [label: string, value: string | false];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function readableDate(value: string) {
  const [year, month, day] = value.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

export default function ApplicationReview({
  values,
  onEdit,
}: {
  values: ApplicationValues;
  onEdit: (step: number) => void;
}) {
  const sections: { title: string; step: number; rows: Row[] }[] = [
    {
      title: "Student",
      step: 0,
      rows: [
        ["Name", values.studentName],
        ["Father's name", values.fatherName],
        ["Gender", optionLabel(genders, values.gender)],
        ["Date of birth", readableDate(values.dateOfBirth)],
        ["B-Form / CNIC", values.studentCnic],
      ],
    },
    {
      title: "Campus & class",
      step: 1,
      rows: [
        ["Campus", campuses.find((campus) => campus.slug === values.campusSlug)?.name ?? ""],
        ["Class", optionLabel(admissionClasses, values.classApplied)],
        ["Program", isIntermediate(values) && optionLabel(intermediatePrograms, values.program)],
        ["Residence", optionLabel(residenceOptions, values.residence)],
      ],
    },
    {
      title: "Previous education",
      step: 2,
      rows: hasPreviousSchool(values)
        ? [
            ["School", values.previousSchool],
            ["Last class", optionLabel(admissionClasses, values.previousClass)],
            ["Year", values.previousYear],
            ["Board", needsBoard(values) && optionLabel(examBoards, values.board)],
            ["Result", optionLabel(resultStatuses, values.resultStatus)],
            [
              "Marks",
              values.resultStatus === "declared" &&
                values.marksObtained !== "" &&
                `${values.marksObtained} / ${values.marksTotal}`,
            ],
          ]
        : [["Schooling", "First-time admission"]],
    },
    {
      title: "Parent & contact",
      step: 3,
      rows: [
        [
          optionLabel(guardianRelations, values.guardianRelation),
          values.guardianRelation === "father" ? values.fatherName : values.guardianName,
        ],
        ["Mobile", values.phone],
        ["Second phone", values.alternatePhone],
        ["Email", values.email],
        ["City", values.city],
        ["Address", values.address],
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
      {sections.map((section) => (
        <section key={section.title} className="rounded-lg border border-border bg-background p-5">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
            <h3 className="font-heading text-lg font-bold text-navy">{section.title}</h3>
            <button
              type="button"
              onClick={() => onEdit(section.step)}
              className="text-sm font-semibold text-accent hover:text-navy"
            >
              Edit<span className="sr-only"> {section.title}</span>
            </button>
          </div>
          <dl className="mt-3 flex flex-col gap-2 text-sm">
            {section.rows
              .filter(([, value]) => value)
              .map(([label, value]) => (
                <div key={label} className="grid grid-cols-[7.5rem_1fr] gap-3">
                  <dt className="text-text-secondary">{label}</dt>
                  <dd className="min-w-0 break-words font-medium text-charcoal">{value}</dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
