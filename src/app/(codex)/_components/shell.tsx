"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const links = [
  { href: "/garden", label: "Family garden", icon: "✿" },
  { href: "/companion", label: "My companion", icon: "♡" },
  { href: "/challenges", label: "Bonus challenges", icon: "✦" },
  { href: "/timeline", label: "Family activity", icon: "◷" },
  { href: "/parent/settings/rules", label: "Household rules", icon: "⚙" },
];

export function CodexShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  return (
    <div className="min-h-dvh bg-canvas text-ink lg:grid lg:grid-cols-[252px_1fr]">
      <aside className="hidden border-r border-line bg-[#fffdf7] px-5 py-6 lg:flex lg:flex-col">
        <Link href="/" className="mb-9 inline-flex items-center" aria-label="Homelytics home">
          <Image src="/brand/homelytics-logo.webp" alt="Homelytics" width={176} height={58} priority className="h-auto w-44" />
        </Link>
        <p className="mb-3 px-3 text-[11px] font-extrabold uppercase tracking-[.16em] text-ink-muted">Your household</p>
        <nav className="space-y-1" aria-label="Main navigation">
          {links.map((item) => {
            const active = path === item.href || (item.href === "/parent/settings/rules" && path.startsWith("/parent/settings"));
            return <Link key={item.href} href={item.href} className={`flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-bold transition ${active ? "bg-forest-100 text-forest-900" : "text-ink-soft hover:bg-cream-100"}`}>
              <span className="grid size-8 place-items-center rounded-xl bg-white text-lg text-forest-800 shadow-sm" aria-hidden="true">{item.icon}</span>{item.label}
            </Link>;
          })}
        </nav>
        <div className="mt-auto rounded-3xl bg-forest-900 p-4 text-white">
          <div className="mb-3 grid size-10 place-items-center rounded-2xl bg-white/15 text-xl" aria-hidden="true">🌱</div>
          <p className="font-display text-base font-extrabold">Small steps grow together.</p>
          <p className="mt-1 text-xs leading-5 text-white/75">Every helpful moment makes home feel a little brighter.</p>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-line bg-canvas/95 px-4 backdrop-blur sm:px-7 lg:px-10">
          <Link href="/" className="lg:hidden"><Image src="/brand/homelytics-logo.webp" alt="Homelytics" width={132} height={44} className="h-auto w-[132px]" /></Link>
          <div className="hidden items-center gap-2 text-xs font-semibold text-ink-muted sm:flex"><span className="size-2 rounded-full bg-sun-500" /> DEMO PREVIEW <span className="text-line">/</span> Sample household</div>
          <div className="ml-auto flex items-center gap-3">
            <span className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink-soft">Parent view</span>
            <span className="grid size-9 place-items-center rounded-full bg-sun-100 text-lg" aria-label="Parent profile">👩</span>
          </div>
        </header>
        <main className="mx-auto max-w-[1440px] px-4 pb-28 pt-7 sm:px-7 sm:pt-9 lg:px-10 lg:pb-12">
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-sun-100 bg-sun-50 px-4 py-3 text-sm text-ink-soft">
            <span aria-hidden="true">✦</span><p><strong className="text-ink">Preview mode.</strong> Sample data and changes are temporary and aren’t saved.</p>
          </div>
          {children}
        </main>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-line bg-white/95 px-1 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 backdrop-blur lg:hidden" aria-label="Mobile navigation">
        {links.map((item) => {
          const active = path === item.href;
          return <Link key={item.href} href={item.href} className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold ${active ? "text-forest-900" : "text-ink-muted"}`}><span className={`grid size-8 place-items-center rounded-xl text-lg ${active ? "bg-forest-100" : ""}`} aria-hidden="true">{item.icon}</span><span className="max-w-full truncate">{item.label.split(" ")[0]}</span></Link>;
        })}
      </nav>
    </div>
  );
}

export function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-2 text-xs font-extrabold uppercase tracking-[.16em] text-forest-700">{eyebrow}</p><h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-[40px]">{title}</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted sm:text-base">{description}</p></div>{action}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) { return <section className={`rounded-card border border-line bg-white p-5 shadow-card sm:p-6 ${className}`}>{children}</section>; }

export function DemoToast({ message, onClose }: { message: string; onClose: () => void }) {
  return <div role="status" className="fixed bottom-24 right-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl bg-forest-900 px-4 py-3 text-sm font-semibold text-white shadow-pop lg:bottom-6"><span>{message}</span><button className="ml-2 rounded-full p-1 text-white/70 hover:bg-white/10 hover:text-white" onClick={onClose} aria-label="Dismiss">×</button></div>;
}
