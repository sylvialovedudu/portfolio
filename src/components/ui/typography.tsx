import { createElement, type ComponentPropsWithoutRef, type ElementType } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = "display" | "h2" | "h3" | "h5" | "h6";

const headingTag: Record<HeadingLevel, ElementType> = {
  display: "h1",
  h2: "h2",
  h3: "h3",
  h5: "h5",
  h6: "h6",
};

type HeadingProps = ComponentPropsWithoutRef<"h2"> & {
  /** Visual style from the type scale. */
  level?: HeadingLevel;
  /** Override the rendered element (keep semantics right independent of looks). */
  as?: ElementType;
};

export function Heading({ level = "h2", as, className, ...props }: HeadingProps) {
  return createElement(as ?? headingTag[level], {
    className: cn(`type-${level}`, className),
    ...props,
  });
}

type TextProps = ComponentPropsWithoutRef<"p"> & {
  size?: "body" | "body-sm" | "caption";
  tone?: "body" | "heading" | "muted";
  as?: ElementType;
};

const toneClass = {
  body: "",
  heading: "text-heading",
  muted: "text-muted",
};

export function Text({ size = "body", tone = "body", as = "p", className, ...props }: TextProps) {
  return createElement(as, {
    className: cn(`type-${size}`, toneClass[tone], className),
    ...props,
  });
}

/** Small uppercase-free label above a heading, e.g. "Design process", "My Illustration". */
export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("type-body-sm text-muted", className)} {...props} />;
}
