import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { accents, type Accent } from "@/lib/tokens";

type KeycapProps = {
  children?: ReactNode;
  accent?: Accent | "none";
  size?: "sm" | "md" | "lg";
  /** Lets the cap physically press down on hover/press (footer, hero). */
  pressable?: boolean;
  className?: string;
};

const sizeClass = {
  sm: "size-9 text-sm rounded-[6px]",
  md: "size-12 text-base rounded-sm",
  lg: "size-10 text-sm md:size-14 md:text-lg lg:size-[68px] lg:text-xl rounded-sm",
};

/**
 * Signature element of the brand: a white keyboard key with a colored lip.
 * Lip = two stacked box-shadows (accent fill + dark outline), so press is a pure
 * transform + shadow change — no layout shift.
 */
export function Keycap({ children, accent = "none", size = "md", pressable = false, className }: KeycapProps) {
  const lip = accent === "none" ? "var(--color-keycap-edge)" : accents[accent];
  return (
    <span
      style={{ "--lip": lip } as CSSProperties}
      className={cn(
        "keycap inline-flex shrink-0 items-center justify-center border-[1.5px] border-keycap-edge bg-white font-sans font-medium text-ink-700",
        sizeClass[size],
        pressable && "keycap-pressable",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A word spelled in keycaps, one accent per letter. */
export function KeycapWord({
  word,
  colors,
  size = "lg",
  pressable = true,
  className,
}: {
  word: string;
  colors: Accent[];
  size?: KeycapProps["size"];
  pressable?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex gap-1.5 lg:gap-2", className)} aria-label={word} role="img">
      {[...word].map((ch, i) => (
        <Keycap key={i} accent={colors[i % colors.length]} size={size} pressable={pressable}>
          <span aria-hidden>{ch}</span>
        </Keycap>
      ))}
    </span>
  );
}
