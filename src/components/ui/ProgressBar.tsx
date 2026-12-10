import { cn } from "./cn";

/** Gentle progress: no red, no countdown pressure. */
export function ProgressBar({
  value,
  max,
  label,
  className,
}: {
  value: number;
  max: number;
  label: string;
  className?: string;
}) {
  const pct = max <= 0 ? 0 : Math.max(0, Math.min(100, Math.round((value / max) * 100)));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.min(value, max)}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("h-3 w-full overflow-hidden rounded-full bg-forest-100", className)}
    >
      <div className="h-full rounded-full bg-gradient-to-r from-forest-500 to-sun-500 transition-[width] duration-500" style={{ width: `${pct}%` }} />
    </div>
  );
}
