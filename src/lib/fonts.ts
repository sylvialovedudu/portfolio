import localFont from "next/font/local";

export const caslon = localFont({
  variable: "--font-caslon",
  display: "swap",
  src: [
    { path: "../fonts/libre-caslon-text-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/libre-caslon-text-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/libre-caslon-text-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  fallback: ["Georgia", "serif"],
});

export const publicSans = localFont({
  variable: "--font-public-sans",
  display: "swap",
  src: [
    { path: "../fonts/public-sans-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/public-sans-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
