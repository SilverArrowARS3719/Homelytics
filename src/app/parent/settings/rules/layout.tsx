import type { ReactNode } from "react";
import { CodexShell } from "@/app/(codex)/_components/shell";

export default function RulesLayout({ children }: { children: ReactNode }) {
  return <CodexShell>{children}</CodexShell>;
}
