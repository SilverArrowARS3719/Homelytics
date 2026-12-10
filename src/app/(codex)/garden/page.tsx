"use client";

import { useState } from "react";
import { Card, PageHeading } from "../_components/shell";

const plants = [
  { icon: "🌻", name: "Sunny days", detail: "8 helpful moments", tone: "bg-sun-50" },
  { icon: "🌿", name: "Fresh starts", detail: "5 chores completed", tone: "bg-forest-50" },
  { icon: "🌼", name: "Kindness patch", detail: "3 cheers shared", tone: "bg-[#fff1ec]" },
  { icon: "🪴", name: "New growth", detail: "Next family milestone", tone: "bg-[#f2edff]" },
];

export default function GardenPage() {
  const [showNote, setShowNote] = useState(false);
  return <>
    <PageHeading eyebrow="Together, we grow" title="The family garden" description="A shared little corner that grows with every helpful moment. Everyone’s effort adds to the same garden." action={<button onClick={() => setShowNote(!showNote)} className="rounded-control border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink-soft hover:bg-cream-100">This week⌄</button>} />
    <div className="grid gap-5 xl:grid-cols-[1.45fr_.85fr]">
      <Card className="relative min-h-[390px] overflow-hidden border-forest-100 bg-gradient-to-b from-[#f2faf0] via-[#f8faed] to-[#f6e7c8] p-0">
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-6 sm:p-8"><div><p className="text-xs font-extrabold uppercase tracking-[.14em] text-forest-700">Your garden is blooming</p><h2 className="mt-2 font-display text-2xl font-extrabold">Look what we grew 🌱</h2><p className="mt-1 text-sm text-ink-muted">A team effort, one small step at a time.</p></div><span className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-forest-800">Week 24</span></div>
        <div className="absolute inset-x-0 bottom-0 h-[44%] rounded-t-[50%] bg-[#b8cf8c]/75" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] rounded-t-[48%] bg-[#91b66e]/80" />
        <div className="absolute bottom-[14%] left-[9%] text-6xl sm:left-[14%] sm:text-7xl">🌳</div><div className="absolute bottom-[13%] left-[40%] text-5xl sm:text-6xl">🌷</div><div className="absolute bottom-[20%] left-[63%] text-6xl sm:text-7xl">🌻</div><div className="absolute bottom-[10%] right-[10%] text-5xl sm:text-6xl">🌼</div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/70 bg-white/85 p-4 backdrop-blur sm:bottom-6 sm:left-8 sm:right-8"><div><p className="text-sm font-extrabold">A little more room to bloom</p><p className="text-xs text-ink-muted">4 of 6 family milestones this week</p></div><div className="h-2 w-24 overflow-hidden rounded-full bg-cream-200 sm:w-40"><div className="h-full w-2/3 rounded-full bg-forest-700" /></div></div>
      </Card>
      <div className="flex flex-col gap-5">
        <Card className="bg-forest-900 text-white"><p className="text-xs font-bold uppercase tracking-[.14em] text-white/65">Our shared progress</p><p className="mt-3 font-display text-4xl font-extrabold">16 <span className="text-xl font-bold text-white/70">moments</span></p><p className="mt-1 text-sm text-white/75">Helpful things done together this week.</p><div className="mt-5 flex -space-x-2"><span className="grid size-9 place-items-center rounded-full border-2 border-forest-900 bg-[#fce0c5]">👩</span><span className="grid size-9 place-items-center rounded-full border-2 border-forest-900 bg-[#dcecf8]">🧒</span><span className="grid size-9 place-items-center rounded-full border-2 border-forest-900 bg-[#f8e4ee]">👧</span><span className="grid size-9 place-items-center rounded-full border-2 border-forest-900 bg-white text-xs font-extrabold text-forest-900">+1</span><span className="ml-4 self-center text-xs text-white/70">Every person helped</span></div></Card>
        <Card><div className="mb-4 flex items-center justify-between"><div><h2 className="font-display text-lg font-extrabold">Little milestones</h2><p className="mt-1 text-xs text-ink-muted">No rankings, just family progress.</p></div><span className="text-xl">✨</span></div><div className="space-y-3">{plants.slice(0, 3).map((plant) => <div key={plant.name} className="flex items-center gap-3"><span className={`grid size-11 place-items-center rounded-2xl text-xl ${plant.tone}`}>{plant.icon}</span><div className="min-w-0 flex-1"><p className="text-sm font-bold">{plant.name}</p><p className="text-xs text-ink-muted">{plant.detail}</p></div><span className="text-xs font-bold text-forest-700">Growing</span></div>)}</div></Card>
      </div>
    </div>
    <div className="mt-5 grid gap-5 md:grid-cols-3">{[{n:"2",t:"new sprouts",d:"A fresh week is a fresh start",i:"🌱"},{n:"1",t:"family celebration",d:"You reached a shared milestone",i:"🎉"},{n:"∞",t:"ways to help",d:"Every kind effort counts",i:"💛"}].map((x)=><Card key={x.t} className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-cream-100 text-2xl">{x.i}</span><div><p className="font-display text-2xl font-extrabold">{x.n} <span className="text-base">{x.t}</span></p><p className="mt-1 text-xs text-ink-muted">{x.d}</p></div></Card>)}</div>
    {showNote && <p className="mt-4 rounded-xl bg-white p-3 text-sm text-ink-muted">Weekly view preview · garden progress is shared by the whole family.</p>}
  </>;
}
