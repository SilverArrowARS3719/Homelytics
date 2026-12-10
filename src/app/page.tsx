import Image from "next/image";

/** Placeholder until the profile picker lands on work/claude. */
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-6 text-center">
      <Image src="/brand/homelytics-logo.webp" alt="Homelytics" width={320} height={160} priority />
      <p className="text-ink-soft">Fair effort. Clear expectations. Encouragement for everyone.</p>
    </main>
  );
}
