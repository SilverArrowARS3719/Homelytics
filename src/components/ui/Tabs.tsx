"use client";

import { cn } from "./cn";

/** Segmented control: used for filters (all / withheld / rewards ...). */
export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex max-w-full overflow-x-auto rounded-control bg-cream-100 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "min-h-9 shrink-0 rounded-[0.65rem] px-3.5 text-sm font-semibold transition-colors",
            value === o.value ? "bg-white text-forest-900 shadow-sm" : "text-ink-soft hover:text-forest-900",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
