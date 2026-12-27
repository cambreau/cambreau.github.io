import { SelectField } from "@/components/ui/SelectField";

/** Props of {@link FilterSelect}. */
export type FilterSelectProps = {
  /** Visible label of the field. */
  label: string;
  /** Translated text of the option that removes the filter (e.g. "All"). */
  allLabel: string;
  /** Values to choose from, already sorted. */
  values: readonly string[];
  /** Selected value, or `undefined` when the filter is off. */
  value: string | undefined;
  /** Called with the new value, or `undefined` when the filter is removed. */
  onValueChange: (value: string | undefined) => void;
};

/**
 * List filter of the project explorer: a {@link SelectField} whose first
 * option removes the filter.
 *
 * Hides the empty string a native `<select>` needs for "no value", so callers
 * only deal with `undefined`.
 *
 * @param props See {@link FilterSelectProps}.
 * @returns The labelled select.
 */
export function FilterSelect({
  label,
  allLabel,
  values,
  value,
  onValueChange,
}: FilterSelectProps) {
  return (
    <SelectField
      label={label}
      value={value ?? ""}
      onChange={(event) => onValueChange(event.target.value || undefined)}
      options={[
        { value: "", label: allLabel },
        ...values.map((option) => ({ value: option, label: option })),
      ]}
      className="min-w-56"
    />
  );
}
