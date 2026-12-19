import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "link";
type Size = "sm" | "md";

const base =
  "inline-flex items-center justify-center gap-2 font-sans font-medium whitespace-nowrap select-none " +
  "transition-[transform,background-color,color,border-color] duration-(--duration-press) ease-(--ease-out) " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "rounded-pill bg-ink-800 text-white hover-fine:bg-ink-700",
  secondary:
    "rounded-pill border border-border-strong bg-surface-raised text-heading hover-fine:border-ink-400",
  link: "type-body-sm text-body underline-offset-4 hover-fine:text-muted hover-fine:underline active:scale-100",
};

const sizes: Record<Size, string> = {
  sm: "type-tag h-8 px-3.5",
  md: "type-body-sm h-11 px-5",
};

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
};

type AsButton = Common & Omit<ComponentPropsWithoutRef<"button">, keyof Common> & { href?: undefined };
type AsLink = Common & Omit<ComponentPropsWithoutRef<"a">, keyof Common> & { href: string };

export function Button(props: AsButton | AsLink) {
  const { variant = "primary", size = "md", className, children, icon, ...rest } = props;
  const classes = cn(base, variants[variant], variant !== "link" && sizes[size], className);
  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchor } = rest as AsLink;
    const external = /^(https?:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...anchor}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchor}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as AsButton)}>
      {content}
    </button>
  );
}
