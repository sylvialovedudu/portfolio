/**
 * JS-side design tokens — for Motion animations and anything that can't read CSS vars.
 * Keep in sync with src/styles/tokens.css.
 */

export const ease = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
  standard: [0.25, 0.1, 0.25, 1],
} as const;

export const duration = {
  press: 0.16,
  fast: 0.2,
  base: 0.3,
  slow: 0.5,
} as const;

export const spring = {
  /** Crisp UI response — menus, toggles */
  snappy: { type: "spring", duration: 0.35, bounce: 0 },
  /** Playful elements — keycaps, stickers, fanned cards */
  playful: { type: "spring", duration: 0.5, bounce: 0.25 },
  /** Cursor-follow and decorative tracking */
  follow: { type: "spring", stiffness: 400, damping: 40, mass: 0.6 },
} as const;

/** Keycap accent colors, in keyboard order. */
export const accents = {
  coral: "#ff4b53",
  orange: "#ff8839",
  yellow: "#edc41a",
  blue: "#65b9ff",
  purple: "#a38bff",
  green: "#29cc6a",
} as const;

export type Accent = keyof typeof accents;
