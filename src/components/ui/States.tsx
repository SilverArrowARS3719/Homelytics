import type { ReactNode } from "react";
import { Button } from "./Button";
import { cn } from "./cn";

export function EmptyState({
  icon = "🌱",
  title,
  description,
  action,
  className,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 rounded-card px-6 py-10 text-center",
        !/(^|\s)border-0\b/.test(className ?? "") && "border border-dashed border-line",
        !/(^|\s)bg-/.test(className ?? "") && "bg-surface/60",
        className,
      )}
    >
      <span aria-hidden className="text-4xl">
        {icon}
      </span>
      <h3 className="text-lg font-bold text-forest-900">{title}</h3>
      {description && <p className="max-w-sm text-ink-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function ErrorState({ error, onRetry }: { error?: Error | string | null; onRetry?: () => void }) {
  const msg = typeof error === "string" ? error : error?.message;
  return (
    <div role="alert" className="flex flex-col items-center gap-2 rounded-card border border-danger/20 bg-danger-soft px-6 py-8 text-center">
      <span aria-hidden className="text-3xl">
        😕
      </span>
      <h3 className="text-lg font-bold text-danger">We couldn&apos;t load this</h3>
      <p className="max-w-sm text-sm text-ink-soft">{msg || "Something went wrong. Nothing was lost; please try again."}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-2">
          Try again
        </Button>
      )}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-shimmer rounded-control bg-indigo-600", className)} />;
}

export function PageSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-4">
      <Skeleton className="h-9 w-56" />
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-24 w-full rounded-card" />
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

/** Skeleton shaped like the app shell (sidebar + header + cards) while a profile loads. */
export function ShellSkeleton() {
  return (
    <div role="status" aria-label="Loading" className="min-h-dvh md:flex">
      <div className="hidden w-64 shrink-0 flex-col gap-3 border-r border-line p-4 md:flex">
        <Skeleton className="mb-4 h-12 w-40" />
        {Array.from({ length: 7 }, (_, i) => <Skeleton key={i} className="h-10 w-full" />)}
      </div>
      <div className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 sm:px-6">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-2 h-5 w-80 max-w-full" />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-20 rounded-card" />)}
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <Skeleton className="h-56 rounded-card" />
          <Skeleton className="h-56 rounded-card" />
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
