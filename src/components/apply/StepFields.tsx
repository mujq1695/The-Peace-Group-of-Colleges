import ApplicationReview from "@/components/apply/ApplicationReview";
import { ChoiceField, ErrorMessage, SelectField, TextField } from "@/components/forms/fields";
import {
  admissionClasses,
  examBoards,
  genders,
  guardianRelations,
  intermediatePrograms,
  residenceOptions,
  resultStatuses,
  yesNo,
} from "@/data/admissions";
import { campuses } from "@/data/campuses";
import type {
  ApplicationErrors,
  ApplicationField,
  ApplicationValues,
} from "@/lib/applications/types";
import {
  FIELD_LIMITS,
  formatCnic,
  hasPreviousSchool,
  isIntermediate,
  needsBoard,
} from "@/lib/applications/validation";

const campusOptions = campuses.map((campus) => ({
  value: campus.slug,
  label: campus.name,
  group: campus.region,
}));

type StepFieldsProps = {
  step: number;
  values: ApplicationValues;
  errors: ApplicationErrors;
  setValue: (name: ApplicationField, value: string) => void;
  onEdit: (step: number) => void;
};

/** The inputs for one step. Step order matches STEP_FIELDS in the validation module. */
export default function StepFields({ step, values, errors, setValue, onEdit }: StepFieldsProps) {
  const field = (name: ApplicationField) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (value: string) => setValue(name, value),
  });
  const text = (name: ApplicationField) => ({ ...field(name), maxLength: FIELD_LIMITS[name] });
  const intermediate = isIntermediate(values);

  if (step === 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <TextField
          {...text("studentName")}
          label="Student's full name"
          hint="As written on the B-Form or birth certificate"
        />
        <TextField {...text("fatherName")} label="Father's full name" />
        <ChoiceField {...field("gender")} label="Gender" options={genders} />
        <TextField {...text("dateOfBirth")} type="date" label="Date of birth" />
        <TextField
          {...text("studentCnic")}
          onChange={(value) => setValue("studentCnic", formatCnic(value))}
          label="B-Form or CNIC number"
          inputMode="numeric"
          placeholder="12345-1234567-1"
          optional
        />
      </div>
    );
  }

  if (step === 1) {
    const campus = campuses.find((item) => item.slug === values.campusSlug);
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <SelectField
            {...field("campusSlug")}
            label="Campus"
            placeholder="Select a campus"
            options={campusOptions}
            hint={campus?.contact.address}
          />
        </div>
        <SelectField
          {...field("classApplied")}
          label="Class applying for"
          placeholder="Select a class"
          options={admissionClasses}
        />
        {intermediate && (
          <SelectField
            {...field("program")}
            label="Program"
            placeholder="Select a program"
            options={intermediatePrograms}
          />
        )}
        <div className="md:col-span-2">
          <ChoiceField
            {...field("residence")}
            label="Day scholar or boarder?"
            options={residenceOptions}
            hint="Your campus will confirm whether boarding is available."
          />
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {!intermediate && (
          <div className="md:col-span-2">
            <ChoiceField
              {...field("hasPreviousSchool")}
              label="Has the student attended a school before?"
              options={yesNo}
            />
          </div>
        )}
        {hasPreviousSchool(values) && (
          <>
            <div className="md:col-span-2">
              <TextField {...text("previousSchool")} label="Last school or college attended" />
            </div>
            <SelectField
              {...field("previousClass")}
              label="Last class attended"
              placeholder="Select a class"
              options={admissionClasses}
            />
            <TextField
              {...field("previousYear")}
              maxLength={4}
              label="Year completed or expected"
              inputMode="numeric"
            />
            {needsBoard(values) && (
              <div className="md:col-span-2">
                <SelectField
                  {...field("board")}
                  label="Exam board"
                  placeholder="Select a board"
                  options={examBoards}
                />
              </div>
            )}
            <div className="md:col-span-2">
              <ChoiceField
                {...field("resultStatus")}
                label="Result of that class"
                options={resultStatuses}
              />
            </div>
            {values.resultStatus === "declared" && (
              <>
                <TextField
                  {...field("marksObtained")}
                  maxLength={5}
                  label="Marks obtained"
                  inputMode="numeric"
                  optional={!intermediate}
                />
                <TextField
                  {...field("marksTotal")}
                  maxLength={5}
                  label="Total marks"
                  inputMode="numeric"
                  optional={!intermediate}
                />
              </>
            )}
          </>
        )}
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <ChoiceField
            {...field("guardianRelation")}
            label="Who should the campus contact?"
            options={guardianRelations}
          />
        </div>
        {values.guardianRelation !== "father" && (
          <div className="md:col-span-2">
            <TextField
              {...text("guardianName")}
              label={values.guardianRelation === "mother" ? "Mother's name" : "Guardian's name"}
              autoComplete="name"
            />
          </div>
        )}
        <TextField
          {...text("phone")}
          type="tel"
          label="Mobile number"
          autoComplete="tel"
          placeholder="0342-3131444"
          hint="The campus will call or message this number."
        />
        <TextField {...text("alternatePhone")} type="tel" label="Second phone number" optional />
        <TextField
          {...text("email")}
          type="email"
          label="Email address"
          autoComplete="email"
          hint="Recommended, so we can also reach you in writing."
          optional
        />
        <TextField {...text("city")} label="City or town" autoComplete="address-level2" />
        <div className="md:col-span-2">
          <TextField
            {...text("address")}
            rows={2}
            label="Home address"
            autoComplete="street-address"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ApplicationReview values={values} onEdit={onEdit} />
      <TextField
        {...text("notes")}
        rows={3}
        label="Anything else the campus should know?"
        optional
      />
      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-charcoal">
          <input
            id="declaration"
            type="checkbox"
            checked={values.declaration === "yes"}
            onChange={(event) => setValue("declaration", event.target.checked ? "yes" : "")}
            aria-required
            aria-invalid={Boolean(errors.declaration)}
            aria-describedby={errors.declaration ? "declaration-error" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-navy"
          />
          I am the student&apos;s parent or guardian, or have their permission to apply. The details
          are correct, and PEACE may use them to process this application and contact us about it.
        </label>
        <ErrorMessage name="declaration" error={errors.declaration} />
      </div>
    </div>
  );
}
