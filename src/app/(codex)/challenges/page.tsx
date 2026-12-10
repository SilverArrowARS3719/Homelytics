"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Card, DemoToast, PageHeading } from "../_components/shell";

type Challenge = { title: string; detail: string; points: number; due: string; status: "Open" | "Awaiting review" | "Celebrated"; people: string[] };
const starting: Challenge[] = [
  { title: "Tidy the reading nook", detail: "Put books back and fluff the cushions", points: 15, due: "Today", status: "Open", people: ["Maya", "Leo"] },
  { title: "Water the herb pots", detail: "Check the soil first, then give each pot a little water", points: 10, due: "Tomorrow", status: "Open", people: ["Maya"] },
  { title: "Family table reset", detail: "Clear, wipe, and set out the placemats", points: 20, due: "Friday", status: "Celebrated", people: ["Leo", "Maya"] },
];

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState(starting);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title") || "").trim();
    const detail = String(data.get("detail") || "").trim();
    if (!title || !detail) return;
    const eligible = data.getAll("eligible").map(String);
    setChallenges([{ title, detail, points: Number(data.get("points")) || 5, due: String(data.get("due")), status: "Open", people: eligible.length ? eligible : ["Maya"] }, ...challenges]);
    event.currentTarget.reset(); setOpen(false); setToast("Preview challenge added for this session");
  }
  return <>
    <PageHeading eyebrow="A little extra, by choice" title="Bonus challenges" description="Optional family challenges with clear expectations, a fair point value, and room for everyone to help." action={<button onClick={()=>setOpen(!open)} className="rounded-control bg-forest-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-800">＋ Create a challenge</button>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><Card className="flex items-center gap-3"><span className="text-2xl">🌱</span><div><p className="text-xl font-extrabold">{challenges.filter(c=>c.status==="Open").length}</p><p className="text-xs text-ink-muted">available now</p></div></Card><Card className="flex items-center gap-3"><span className="text-2xl">🎉</span><div><p className="text-xl font-extrabold">{challenges.filter(c=>c.status==="Celebrated").length}</p><p className="text-xs text-ink-muted">celebrated together</p></div></Card><Card className="flex items-center gap-3"><span className="text-2xl">💛</span><div><p className="text-xl font-extrabold">Optional</p><p className="text-xs text-ink-muted">no penalties for skipping</p></div></Card></div>
    {open && <Card className="mb-5 border-forest-200 bg-forest-50"><div className="mb-4 flex items-start justify-between"><div><h2 className="font-display text-xl font-extrabold">Create a family challenge</h2><p className="mt-1 text-sm text-ink-muted">This preview stays in the current session.</p></div><button onClick={()=>setOpen(false)} aria-label="Close" className="text-xl text-ink-muted">×</button></div><form onSubmit={submit} className="grid gap-3 md:grid-cols-2"><label className="text-xs font-bold text-ink-soft">Challenge name<input name="title" required maxLength={70} placeholder="e.g. Make the entryway sparkle" className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-forest-500" /></label><label className="text-xs font-bold text-ink-soft">What needs doing?<input name="detail" required maxLength={140} placeholder="A clear, kind description" className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-forest-500" /></label><label className="text-xs font-bold text-ink-soft">Points<input name="points" type="number" min="1" max="100" defaultValue="10" className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-forest-500" /></label><label className="text-xs font-bold text-ink-soft">Deadline<select name="due" className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-normal"><option>Today</option><option>Tomorrow</option><option>This week</option></select></label><fieldset className="md:col-span-2"><legend className="mb-2 text-xs font-bold text-ink-soft">Who can join?</legend><div className="flex gap-4">{["Maya","Leo"].map(name=><label key={name} className="flex items-center gap-2 text-sm"><input type="checkbox" name="eligible" value={name} defaultChecked className="accent-forest-800"/>{name}</label>)}</div></fieldset><div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-ink-muted">Completion should follow the usual parent review before points are awarded.</p><button className="rounded-xl bg-forest-900 px-5 py-2.5 text-sm font-bold text-white">Add to preview</button></div></form></Card>}
    <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-xl font-extrabold">Around the house</h2><span className="text-xs font-semibold text-ink-muted">Preview challenges · not saved</span></div>
    <div className="grid gap-4 xl:grid-cols-2">{challenges.map((challenge,index)=><Card key={`${challenge.title}-${index}`} className="relative overflow-hidden"><div className={`absolute inset-y-0 left-0 w-1.5 ${challenge.status === "Celebrated" ? "bg-forest-500" : "bg-sun-500"}`} /><div className="flex flex-col gap-4 sm:flex-row sm:items-start"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cream-100 text-2xl">{challenge.status === "Celebrated" ? "🌼" : "✨"}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-display text-lg font-extrabold">{challenge.title}</h3><span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wide ${challenge.status === "Celebrated" ? "bg-success-soft text-success" : challenge.status === "Awaiting review" ? "bg-info-soft text-info" : "bg-sun-50 text-warning"}`}>{challenge.status}</span></div><p className="mt-1 text-sm leading-6 text-ink-muted">{challenge.detail}</p><div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-ink-soft"><span>✦ {challenge.points} bonus points</span><span>◷ Due {challenge.due}</span><span>👥 {challenge.people.join(" & ")}</span></div><p className="mt-3 text-xs text-ink-muted">Parent reviews completion using the usual chore flow.</p></div>{challenge.status === "Open" && <button onClick={()=>{setChallenges(challenges.map((c,i)=>i===index?{...c,status:"Awaiting review"}:c));setToast("Submitted in this preview — a parent still needs to review it");}} className="shrink-0 rounded-xl border border-line px-3 py-2 text-xs font-bold text-forest-800 hover:bg-forest-50">Preview submit</button>}</div></Card>)}</div>
    {toast && <DemoToast message={toast} onClose={()=>setToast("")} />}
  </>;
}
