import { useId, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** An option of {@link SelectField}. */
export type SelectOption = {
  /** Value stored when the option is selected. */
  value: string;
  /** Visible text. */
  label: string;
};

/** Props of {@link SelectField}. */
export type SelectFieldProps = Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "children" | "id"
> & {
  /** Visible label, linked to the `<select>` (WCAG 1.3.1, 3.3.2). */
  label: string;
  /** Options to display, in order. */
  options: SelectOption[];
  /** Classes of the wrapper (label + select). */
  className?: string;
};

/**
 * Labelled native `<select>`. A native control keeps keyboard support and
 * screen reader announcements for free, unlike a custom listbox.
 */
export function SelectField({
  label,
  options,
  className,
  ...props
}: SelectFieldProps) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        className="min-h-11 rounded-md border border-control-border bg-background px-3 text-foreground"
        {...props}
      >
        {options.map(({ value, label: optionLabel }) => (
          <option key={value} value={value}>
            {optionLabel}
          </option>
        ))}
      </select>
    </div>
  );
}
