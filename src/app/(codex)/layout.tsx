import type { ReactNode } from "react";
import { CodexShell } from "./_components/shell";

export default function CodexLayout({ children }: { children: ReactNode }) {
  return <CodexShell>{children}</CodexShell>;
}
