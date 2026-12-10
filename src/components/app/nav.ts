import type { Role } from "@/lib/contracts/types";

export interface NavItem {
  href: string;
  label: string;
  /** Shorter label for the mobile bottom bar. */
  short?: string;
  icon: string;
  /** Show a pending-count badge from usePendingCounts(). */
  badge?: "review" | "rewards" | "requests";
  /**
   * Routes that arrived from the Codex workstream.
   * `enabled: false` hides the item so a button never points nowhere.
   */
  enabled?: boolean;
  owner?: "codex";
}

export const PARENT_NAV: NavItem[] = [
  { href: "/parent", label: "Home", icon: "🏡" },
  { href: "/parent/planner", label: "Planner", icon: "🗓️" },
  { href: "/parent/chores", label: "Chores", icon: "🧹" },
  { href: "/parent/review", label: "Review", icon: "✅", badge: "review" },
  { href: "/parent/rewards", label: "Rewards", icon: "🎁", badge: "rewards" },
  { href: "/parent/requests", label: "Extra chores", short: "Extra", icon: "🙋", badge: "requests" },
  { href: "/parent/points", label: "Points", icon: "⭐" },
  { href: "/parent/family", label: "Family", icon: "👨‍👩‍👧" },
  { href: "/garden", label: "Garden", icon: "🌱", owner: "codex", enabled: true },
  { href: "/challenges", label: "Challenges", icon: "🏆", owner: "codex", enabled: true },
  { href: "/timeline", label: "Timeline", icon: "🕒", owner: "codex", enabled: true },
  { href: "/parent/settings/rules", label: "Rules", icon: "📋", owner: "codex", enabled: true },
  { href: "/parent/settings", label: "Settings", icon: "⚙️" },
];

export const CHILD_NAV: NavItem[] = [
  { href: "/child", label: "My day", icon: "🏡" },
  { href: "/child/rewards", label: "Rewards", icon: "🎁" },
  { href: "/child/extra", label: "Extra chores", short: "Extra", icon: "🙋" },
  { href: "/child/points", label: "My points", short: "Points", icon: "⭐" },
  { href: "/garden", label: "Garden", icon: "🌱", owner: "codex", enabled: true },
  { href: "/companion", label: "Companion", icon: "🐾", owner: "codex", enabled: true },
  { href: "/challenges", label: "Challenges", icon: "🏆", owner: "codex", enabled: true },
  { href: "/timeline", label: "Timeline", icon: "🕒", owner: "codex", enabled: true },
  { href: "/child/profile", label: "Me", icon: "🙂" },
];

export function navFor(role: Role): NavItem[] {
  return (role === "parent" ? PARENT_NAV : CHILD_NAV).filter((i) => i.owner !== "codex" || i.enabled);
}

/** Which items sit in the mobile bottom bar (the rest open under "More"). */
export function mobilePrimary(role: Role): string[] {
  return role === "parent"
    ? ["/parent", "/parent/planner", "/parent/review", "/garden"]
    : ["/child", "/child/rewards", "/garden", "/companion"];
}
