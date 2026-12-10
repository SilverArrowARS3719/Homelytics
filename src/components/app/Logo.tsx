import Image from "next/image";
import { cn } from "@/components/ui";

export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/homelytics-logo-transparent.webp"
      alt="Homelytics"
      width={960}
      height={493}
      priority={priority}
      className={cn("h-auto w-36", className)}
    />
  );
}
