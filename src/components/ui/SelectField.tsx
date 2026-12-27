import { useId, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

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
 *
 * The browser arrow is replaced by a decorative chevron (`appearance-none`)
 * so it sits clear of the rounded edge and matches the accent color.
 *
 * **Accepted impurity:** the `id` linking the label to the control comes from
 * React (`useId`), not from props. Callers would otherwise have to guarantee
 * its uniqueness, and a duplicate would break the label for screen readers.
 *
 * @param props See {@link SelectFieldProps}.
 * @returns The `<label>` and its `<select>`.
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
      <label htmlFor={id} className="eyebrow">
        {label}
      </label>
      <div className="group/select relative">
        <select
          id={id}
          className="min-h-11 w-full cursor-pointer appearance-none rounded-full border border-control-border bg-surface py-2 pr-12 pl-4 text-foreground hover:border-accent motion-safe:transition-colors"
          {...props}
        >
          {options.map(({ value, label: optionLabel }) => (
            <option key={value} value={value}>
              {optionLabel}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-1.5 my-auto flex size-8 items-center justify-center rounded-full bg-tint text-tint-foreground group-hover/select:bg-accent group-hover/select:text-accent-foreground motion-safe:transition-colors"
        >
          <Icon name="chevronDown" className="size-4" />
        </span>
      </div>
    </div>
  );
}
