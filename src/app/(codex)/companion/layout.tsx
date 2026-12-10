import type { ReactNode } from "react";
import { AppFrame } from "@/components/app/AppFrame";

export default function CompanionLayout({ children }: { children: ReactNode }) {
  return <AppFrame role="child">{children}</AppFrame>;
}
