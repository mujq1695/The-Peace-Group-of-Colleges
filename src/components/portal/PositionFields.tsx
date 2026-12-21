import { SelectField } from "@/components/forms/fields";
import { campuses } from "@/data/campuses";
import { ROLE_LABELS } from "@/lib/portal/rules";

const ROLES = Object.entries(ROLE_LABELS).map(([value, label]) => ({ value, label }));
const CAMPUSES = campuses.map(({ slug, name }) => ({ value: slug, label: name }));

/** Role and campus, for a super admin. A super admin account has no campus. */
export default function PositionFields({
  idPrefix = "",
  role,
  campusSlug,
  onChange,
}: {
  idPrefix?: string;
  role: string;
  campusSlug: string;
  onChange: (name: "role" | "campusSlug", value: string) => void;
}) {
  return (
    <>
      <SelectField
        id={`${idPrefix}role`}
        name="role"
        label="Role"
        value={role}
        onChange={(value) => onChange("role", value)}
        placeholder="Choose a role"
        options={ROLES}
        hint="Campus admins also manage their campus's admissions officers."
      />
      {role !== "super-admin" && (
        <SelectField
          id={`${idPrefix}campusSlug`}
          name="campusSlug"
          label="Campus"
          value={campusSlug}
          onChange={(value) => onChange("campusSlug", value)}
          placeholder="Choose a campus"
          options={CAMPUSES}
        />
      )}
    </>
  );
}
