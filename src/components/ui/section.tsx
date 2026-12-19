import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Heading, Text } from "./typography";

/** Centered section title + subtitle, e.g. "My Impact & Outcomes". */
export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <header
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start",
        className,
      )}
    >
      <Heading level="h2">{title}</Heading>
      {subtitle && <Text className="max-w-[48rem]">{subtitle}</Text>}
    </header>
  );
}

/** Page section with consistent vertical rhythm. */
export function Section({
  id,
  width = "content",
  className,
  children,
}: {
  id?: string;
  width?: "content" | "wide" | "bleed";
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "section-gap",
        width === "content" && "container-content",
        width === "wide" && "container-wide",
        width === "bleed" && "mx-auto w-full max-w-bleed",
        className,
      )}
    >
      {children}
    </section>
  );
}
