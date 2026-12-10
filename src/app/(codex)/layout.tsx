import type { ReactNode } from "react";
import { AppFrame } from "@/components/app/AppFrame";

export default function CodexLayout({ children }: { children: ReactNode }) {
  return <AppFrame>{children}</AppFrame>;
}
