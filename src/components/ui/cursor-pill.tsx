import { cn } from "@/lib/cn";

/** The "View Project" pill that follows the cursor over work cards (static visual). */
export function CursorPill({ label = "View Project", className }: { label?: string; className?: string }) {
  return (
    <span className={cn("pointer-events-none inline-flex items-start gap-0.5", className)}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden className="-mt-1 text-ink-600">
        <path d="M2 1.5 16 7.2l-6.1 1.7L7.8 15 2 1.5Z" fill="currentColor" />
      </svg>
      <span className="type-tag mt-3 rounded-pill border border-border-strong bg-white px-3 py-1.5 text-ink-700 shadow-pill">
        {label}
      </span>
    </span>
  );
}
