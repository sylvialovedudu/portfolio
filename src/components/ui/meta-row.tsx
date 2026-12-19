import { cn } from "@/lib/cn";

export type MetaItem = { label: string; value: string; href?: string };

/** Metadata row at the top of every case study. */
export function MetaRow({ items, className }: { items: MetaItem[]; className?: string }) {
  return (
    <dl className={cn("grid gap-6 md:grid-cols-3 md:gap-10", className)}>
      {items.map(({ label, value, href }) => (
        <div key={label} className="flex flex-col gap-2">
          <dt className="type-body-sm text-muted">{label}</dt>
          <dd className="type-body text-heading">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 underline decoration-border-strong underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-out) hover:decoration-heading"
              >
                <span>{value}</span>
                <span
                  aria-hidden
                  className="inline-block transition-transform duration-(--duration-fast) ease-(--ease-out) group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
