"use client";

import { useEffect, useState } from "react";
import { Card, PageHeading } from "../_components/shell";
import { useMe } from "@/lib/session/session";
import { useQuery } from "@/lib/data/hooks";

const companions = [
  { name: "Fern", kind: "Fox", emoji: "🦊", palette: "bg-[#f8e2c8]", hello: "Curious, clever, and always ready to explore.", voice: { pitch: 1.25, rate: 1.05, text: "Hi there! I'm Fern, your curious fox friend. Let's explore one little helpful thing together!" } },
  { name: "Clover", kind: "Bear", emoji: "🐻", palette: "bg-[#ead9c8]", hello: "A cozy friend who loves helping at home.", voice: { pitch: 0.78, rate: 0.82, text: "Hello, friend. I'm Clover. We can take things one cozy step at a time." } },
  { name: "Pip", kind: "Penguin", emoji: "🐧", palette: "bg-[#dcecf8]", hello: "Cool-headed encouragement for any day.", voice: { pitch: 1.65, rate: 1.18, text: "Pip here! Ready for a tiny mission? You can do it at your own pace!" } },
  { name: "Sunny", kind: "Cat", emoji: "🐱", palette: "bg-[#fff0cf]", hello: "Brings a little sunshine to small steps.", voice: { pitch: 1.38, rate: 1.12, text: "Hey sunshine! I'm Sunny. Every little bit of help brightens the day." } },
  { name: "Moss", kind: "Turtle", emoji: "🐢", palette: "bg-[#dcebd7]", hello: "A gentle reminder that your own pace is great.", voice: { pitch: 0.92, rate: 0.68, text: "No rush, little leaf. I'm Moss. Your own pace is a lovely pace." } },
  { name: "Skye", kind: "Unicorn", emoji: "🦄", palette: "bg-[#eee4fa]", hello: "Makes room for imagination and kindness.", voice: { pitch: 1.82, rate: 0.96, text: "Greetings, stargazer! I'm Skye. Let's add a little sparkle to today." } },
  { name: "Peaches", kind: "Bunny", emoji: "🐰", palette: "bg-[#f8e0e9]", hello: "A soft-hearted pal who cheers every try.", voice: { pitch: 1.52, rate: 0.88, text: "Hi, sweet friend. I'm Peaches. Trying is something to be proud of." } },
  { name: "Sprout", kind: "Frog", emoji: "🐸", palette: "bg-[#dff0ce]", hello: "Hops into the day with fresh-start energy.", voice: { pitch: 1.08, rate: 1.28, text: "Ribbit! Sprout here. Fresh start, fresh hop. What feels doable today?" } },
  { name: "Bubbles", kind: "Axolotl", emoji: "🦎", palette: "bg-[#f8dfe3]", hello: "A one-of-a-kind buddy who celebrates you.", voice: { pitch: 1.94, rate: 0.76, text: "Bloop bloop! I'm Bubbles. Just being you is pretty wonderful." } },
  { name: "Maple", kind: "Owl", emoji: "🦉", palette: "bg-[#f5e5cc]", hello: "Thoughtful, warm, and happy to listen.", voice: { pitch: 0.7, rate: 0.92, text: "Good day, thoughtful one. Maple here. I'm always ready to listen." } },
];
const cheer = ["You showed up and gave it a go. That matters!", "One small step can make a big difference at home.", "Your effort is something to feel proud of.", "Taking a break is okay. You can start again whenever you’re ready."];

export default function CompanionPage() {
  const me = useMe();
  const assignments = useQuery((r) => r.listAssignments({ memberId: me.id }));
  const balance = useQuery((r) => r.getBalance(me.id));
  const [selectedPet, setSelectedPet] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [mood, setMood] = useState("😊");
  const [speaking, setSpeaking] = useState(false);
  const storageKey = `homelytics.companion.${me.id}`;
  const [loadedPet, setLoadedPet] = useState(false);
  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (stored) {
      const index = companions.findIndex((item) => item.name === stored);
      if (index >= 0) setSelectedPet(index);
    }
    setLoadedPet(true);
  }, [storageKey]);
  const selected = selectedPet;
  const pet = companions[selected];
  const child = me;
  const done = assignments.status === "ready" ? assignments.data.filter((a) => a.status === "awarded").length : 0;
  function chooseCompanion(index: number) { setSelectedPet(index); window.localStorage.setItem(storageKey, companions[index].name); }
  function speak() {
    if (!("speechSynthesis" in window)) { setSpeaking(false); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(pet.voice.text);
    utterance.pitch = pet.voice.pitch; utterance.rate = pet.voice.rate;
    utterance.onstart = () => setSpeaking(true); utterance.onend = () => setSpeaking(false); utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }
  return <>
    <PageHeading eyebrow="A little encouragement" title="Pick your companion" description="Choose a friendly sidekick that feels like you. Each child gets their own companion." />
    <div className="grid gap-5 xl:grid-cols-[.85fr_1.15fr]">
      <Card className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f3f9ec] to-[#fff5dc] text-center"><span className="absolute left-[12%] top-[15%] text-2xl text-sun-500">✦</span><span className="absolute right-[15%] top-[25%] text-lg text-forest-500">✿</span><span className="absolute bottom-[20%] left-[19%] text-xl text-sun-600">✧</span><button onClick={()=>setMood(mood==="😊"?"🥰":mood==="🥰"?"😴":"😊")} aria-label="Tap your companion to change its mood" className={`relative grid size-48 place-items-center rounded-[42%] ${pet.palette} text-8xl shadow-[inset_0_-10px_20px_rgba(31,61,34,.06)] transition duration-300 hover:scale-105 active:scale-95`}><span>{pet.emoji}</span><span className="absolute -right-2 top-7 grid size-10 place-items-center rounded-full bg-white text-xl shadow-card">{mood}</span></button><h2 className="mt-5 font-display text-2xl font-extrabold">{pet.name} the {pet.kind}</h2><p className="mt-1 max-w-sm text-sm leading-6 text-ink-muted">{pet.hello}</p><div className="mt-4 flex items-center gap-2"><button onClick={speak} className="rounded-full bg-forest-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-forest-800">{speaking ? "Speaking…" : `Hear ${pet.name}’s voice`}</button><button onClick={()=>window.speechSynthesis.cancel()} className="rounded-full border border-line bg-white px-4 py-2.5 text-sm font-bold text-ink-soft">Stop</button></div><p aria-live="polite" className="mt-3 min-h-5 text-sm font-semibold text-forest-800">{pet.voice.text}</p><button onClick={()=>setMessageIndex((messageIndex+1)%cheer.length)} className="mt-2 text-xs font-bold text-forest-700">Another kind note: {cheer[messageIndex]}</button></Card>
      <div><div className="mb-3 flex items-end justify-between"><div><h2 className="font-display text-xl font-extrabold">The companion collection</h2><p className="mt-1 text-sm text-ink-muted">10 friends, each with their own personality and voice.</p></div><span className="rounded-full bg-forest-100 px-3 py-1.5 text-xs font-extrabold text-forest-800">{companions.length} available</span></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{companions.map((companion,index)=><button key={companion.name} onClick={()=>chooseCompanion(index)} aria-pressed={selected===index} className={`rounded-card border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card ${selected===index?"border-forest-500 bg-forest-50 ring-2 ring-forest-100":"border-line bg-white"}`}><span className={`mb-3 grid size-14 place-items-center rounded-2xl ${companion.palette} text-3xl`}>{companion.emoji}</span><span className="block font-display text-sm font-extrabold">{companion.name}</span><span className="text-xs text-ink-muted">{companion.kind}</span><span className="mt-2 block text-[10px] font-extrabold uppercase tracking-wide text-forest-700">{selected===index?"Selected ✓":"Tap to choose"}</span></button>)}</div><Card className="mt-4 flex items-center gap-4 bg-[#fffaf0]"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun-100 text-2xl">✨</span><div><p className="font-display text-lg font-extrabold">{child.name}’s week</p><p className="mt-1 text-sm text-ink-muted">{done} helpful moments · {balance.status === "ready" ? balance.data : "—"} points earned</p><p className="mt-2 text-xs text-ink-muted">{loadedPet ? "Your companion choice is saved on this device." : "Loading your companion…"} Companions are for encouragement—no streaks or penalties.</p></div></Card></div>
    </div>
  </>;
}
