"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Member, Role } from "@/lib/contracts/types";
import { useQuery } from "@/lib/data/hooks";
import { useRepository } from "@/lib/data/provider";
import { DEMO_SETUP_ACTOR, isDemoRepository } from "@/lib/data/demo/demo-repository";
import { useSession } from "@/lib/session/session";
import { Avatar, Badge, Button, Card, Checkbox, EmptyState, Modal, TextField, cn, useToast } from "@/components/ui";
import { DemoBanner } from "@/components/app/DemoBanner";
import { Logo } from "@/components/app/Logo";
import { MemberForm } from "@/components/app/MemberForm";
import { QueryBoundary } from "@/components/app/QueryBoundary";
import { errorMessage } from "@/lib/data/hooks";

const STEPS = ["Your family", "Who's at home", "All set"] as const;

function Stepper({ step }: { step: number }) {
  return (
    <ol aria-label="Setup progress" className="mb-8 flex items-center justify-center gap-2">
      {STEPS.map((label, i) => (
        <li key={label} aria-current={i === step ? "step" : undefined} className="flex items-center gap-2">
          <span
            className={cn(
              "grid size-8 place-items-center rounded-full text-sm font-bold transition-colors duration-200",
              i < step ? "bg-gold-500 text-indigo-900" : i === step ? "bg-gold-soft text-gold-400 ring-2 ring-gold-500" : "bg-raised text-ink-muted",
            )}
          >
            {i < step ? "✓" : i + 1}
          </span>
          <span className={cn("hidden text-sm font-semibold sm:inline", i === step ? "text-heading" : "text-ink-muted")}>{label}</span>
          {i < STEPS.length - 1 && <span aria-hidden className={cn("mx-1 h-0.5 w-8 rounded-full", i < step ? "bg-gold-500" : "bg-indigo-500")} />}
        </li>
      ))}
    </ol>
  );
}

/**
 * Family setup wizard (demo: the "setup" actor may add/edit members before any
 * profile exists; real sign-up must create the first parent server-side).
 */
export default function OnboardingPage() {
  const router = useRouter();
  const repo = useRepository();
  const { signOut } = useSession();
  const toast = useToast();
  const [step, setStep] = useState(0);
  const [name, setName] = useState<string | null>(null);
  const [mode, setMode] = useState<"fresh" | "sample">("fresh");
  const [starters, setStarters] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Member | { role: Role } | null>(null);
  const q = useQuery(async (r) => ({ household: await r.getHousehold(), members: await r.listMembers() }));

  async function continueFromFamily(currentName: string) {
    // "Start fresh" shows an empty field, so never fall back to the sample family's name.
    const familyName = (name ?? (mode === "fresh" ? "" : currentName)).trim();
    if (!familyName) return setError("Give your family a name. Something like “The Tan Family” works.");
    setError(null);
    setBusy(true);
    try {
      if (mode === "fresh" && isDemoRepository(repo)) {
        repo.reset({ mode: "blank", starters, householdName: familyName });
        signOut();
      } else {
        await repo.updateHousehold({ name: familyName });
      }
      setStep(1);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-dvh">
      <DemoBanner />
      <main id="main" className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <Logo className="mx-auto mb-6 w-52" priority />
        <Stepper step={step} />
        <QueryBoundary query={q}>
          {({ household, members }) => {
            const parents = members.filter((m) => m.role === "parent");
            const kids = members.filter((m) => m.role === "child");

            if (step === 0) {
              return (
                <section aria-labelledby="s0" className="flex flex-col gap-5">
                  <div className="text-center">
                    <h1 id="s0" className="text-3xl font-extrabold">Welcome home 👋</h1>
                    <p className="mt-2 text-ink-soft">Homelytics helps your family share chores fairly and celebrate the effort. Let&apos;s start with your family&apos;s name.</p>
                  </div>
                  <Card>
                    <TextField label="Family name" value={name ?? (mode === "fresh" ? "" : household.name)} onChange={(e) => setName(e.target.value)} placeholder="e.g. The Tan Family" error={error} autoFocus />
                  </Card>
                  <fieldset className="grid gap-3 sm:grid-cols-2">
                    <legend className="mb-2 text-sm font-semibold text-heading">How would you like to start?</legend>
                    {([
                      ["fresh", "🌱", "Start fresh", "Add your own family members."],
                      ["sample", "🏡", "Explore the sample family", "Keep the demo family and look around."],
                    ] as const).map(([v, icon, title, desc]) => (
                      <label key={v} className={cn("lift flex cursor-pointer gap-3 rounded-card border bg-surface p-4", mode === v ? "border-gold-500 shadow-glow" : "border-line")}>
                        <input type="radio" name="mode" value={v} checked={mode === v} onChange={() => setMode(v)} className="sr-only" />
                        <span aria-hidden className="text-2xl">{icon}</span>
                        <span><span className="block font-bold text-heading">{title}</span><span className="block text-sm text-ink-muted">{desc}</span></span>
                      </label>
                    ))}
                  </fieldset>
                  {mode === "fresh" && (
                    <Checkbox label="Add starter chores and rewards" description="Common chores with checklists and age hints. You can edit or delete any of them." checked={starters} onChange={setStarters} />
                  )}
                  <div className="flex justify-between gap-3">
                    <Button variant="ghost" onClick={() => router.push("/")}>Back</Button>
                    <Button size="lg" loading={busy} onClick={() => continueFromFamily(household.name)}>Continue</Button>
                  </div>
                </section>
              );
            }

            if (step === 1) {
              const group = (title: string, list: Member[], role: Role, addLabel: string, hint: string) => (
                <Card>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-lg font-bold">{title}</h2>
                      <p className="text-sm text-ink-muted">{hint}</p>
                    </div>
                    <Button size="sm" variant="secondary" onClick={() => setEditing({ role })}>+ {addLabel}</Button>
                  </div>
                  {list.length === 0 ? (
                    <p className="rounded-control border border-dashed border-line px-4 py-5 text-center text-sm text-ink-muted">No one added yet.</p>
                  ) : (
                    <ul className="grid gap-2 sm:grid-cols-2">
                      {list.map((m) => (
                        <li key={m.id}>
                          <button type="button" onClick={() => setEditing(m)} className="lift flex w-full items-center gap-3 rounded-control border border-line bg-raised p-3 text-left" aria-label={`Edit ${m.name}`}>
                            <Avatar member={m} />
                            <span className="min-w-0 flex-1"><span className="block truncate font-bold text-heading">{m.name}</span><span className="text-xs text-ink-muted">{m.role === "child" ? `Age ${m.age}` : "Grown-up"}</span></span>
                            <span className="text-sm font-semibold text-gold-400">Edit</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              );
              return (
                <section aria-labelledby="s1" className="flex flex-col gap-4">
                  <div className="text-center">
                    <h1 id="s1" className="text-3xl font-extrabold">Who&apos;s at home?</h1>
                    <p className="mt-2 text-ink-soft">Add everyone who helps out. We only ask for a first name, an age for children, and a fun avatar.</p>
                  </div>
                  {group("Grown-ups", parents, "parent", "Add a grown-up", "Parents and carers manage chores, rewards and rules.")}
                  {group("Children", kids, "child", "Add a child", "Ages only suggest suitable chores. You always decide.")}
                  <div className="flex justify-between gap-3">
                    <Button variant="ghost" onClick={() => setStep(0)}>Back</Button>
                    <Button size="lg" disabled={parents.length === 0} onClick={() => setStep(2)}>{parents.length === 0 ? "Add a grown-up to continue" : "Continue"}</Button>
                  </div>
                  <Modal open={!!editing} onClose={() => setEditing(null)} title={editing && "id" in editing ? `Edit ${editing.name}` : editing?.role === "parent" ? "Add a grown-up" : "Add a child"}>
                    {editing && (
                      <MemberForm
                        key={"id" in editing ? editing.id : `new-${editing.role}`}
                        initial={"id" in editing ? editing : undefined}
                        defaultRole={editing.role}
                        seed={members.length}
                        lockRole
                        submitLabel={"id" in editing ? "Save" : "Add"}
                        onCancel={() => setEditing(null)}
                        onSubmit={async (v) => {
                          if ("id" in editing) await repo.updateMember(editing.id, v, DEMO_SETUP_ACTOR);
                          else await repo.createMember(v, DEMO_SETUP_ACTOR);
                          toast.success("id" in editing ? `${v.name} updated` : `${v.name} added`);
                          setEditing(null);
                        }}
                      />
                    )}
                  </Modal>
                </section>
              );
            }

            return (
              <section aria-labelledby="s2" className="flex flex-col gap-5 text-center">
                <h1 id="s2" className="text-3xl font-extrabold">You&apos;re all set, {household.name}! 🎉</h1>
                <p className="text-ink-soft">Here&apos;s who&apos;s joining:</p>
                <ul className="flex flex-wrap justify-center gap-4">
                  {members.map((m) => (
                    <li key={m.id} className="flex flex-col items-center gap-1"><Avatar member={m} size="lg" /><span className="font-semibold text-heading">{m.name}</span><Badge tone={m.role === "parent" ? "brand" : "sun"}>{m.role === "parent" ? "Grown-up" : `Age ${m.age}`}</Badge></li>
                  ))}
                </ul>
                {kids.length === 0 && <EmptyState icon="🧒" title="No children yet" description="You can add children later from Family." className="py-6" />}
                <Card className="text-left">
                  <h2 className="mb-2 font-bold">What happens next</h2>
                  <ol className="list-decimal space-y-1 pl-5 text-ink-soft">
                    <li>A grown-up picks their profile and plans the week.</li>
                    <li>Children see their chores and what &ldquo;done well&rdquo; looks like.</li>
                    <li>Points add up towards rewards you agree on together.</li>
                  </ol>
                </Card>
                <div className="flex justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
                  <Button size="lg" onClick={() => { signOut(); router.push("/"); }}>Choose your profile →</Button>
                </div>
              </section>
            );
          }}
        </QueryBoundary>
      </main>
    </div>
  );
}
