import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Pill label used on work cards: "Saas platform", "AI product"… */
export function Tag({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "type-tag inline-flex items-center rounded-pill border border-border-strong px-3 py-1.5 text-ink-500",
        className,
      )}
      {...props}
    />
  );
}

export function TagList({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {tags.map((t) => (
        <li key={t}>
          <Tag>{t}</Tag>
        </li>
      ))}
    </ul>
  );
}
