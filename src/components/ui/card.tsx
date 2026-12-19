import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Warm surface card. Used for impact cards, work cards, experiment cards. */
export function Card({
  interactive = false,
  className,
  ...props
}: ComponentPropsWithoutRef<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-md bg-surface",
        interactive &&
          "transition-colors duration-(--duration-fast) ease-(--ease-standard) hover-fine:bg-surface-hover",
        className,
      )}
      {...props}
    />
  );
}
