import type { ReactNode } from "react";
import { AppFrame } from "@/components/app/AppFrame";

export default function RulesLayout({ children }: { children: ReactNode }) {
  return <AppFrame role="parent">{children}</AppFrame>;
}
