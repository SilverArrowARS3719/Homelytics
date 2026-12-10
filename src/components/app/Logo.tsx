import Image from "next/image";
import { cn } from "@/components/ui";

export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/homelytics-logo.webp"
      alt="Homelytics"
      width={1710}
      height={878}
      priority={priority}
      className={cn("h-auto w-36", className)}
    />
  );
}
