/** Accent line icons used on impact cards (colored per the keycap palette). */
const common = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const TimerIcon = () => (
  <svg {...common} stroke="var(--color-purple)">
    <circle cx="12" cy="13.5" r="7.5" />
    <path d="M10 2.5h4M12 2.5V6M12 13.5l3-3" />
  </svg>
);

export const DevicesIcon = () => (
  <svg {...common} stroke="var(--color-orange)">
    <rect x="2.5" y="5" width="13" height="10" rx="1" />
    <path d="M6 19h6M9 15v4" />
    <rect x="17" y="4" width="4.5" height="15" rx="1" />
    <path d="M19.2 16.5v.01" />
  </svg>
);

export const PeopleIcon = () => (
  <svg {...common} stroke="var(--color-blue)">
    <circle cx="12" cy="10" r="2.8" />
    <path d="M7 19c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
    <circle cx="5.5" cy="7.5" r="2" />
    <circle cx="18.5" cy="7.5" r="2" />
    <path d="M2.5 14c.4-1.6 1.5-2.6 3-2.6M21.5 14c-.4-1.6-1.5-2.6-3-2.6" />
  </svg>
);
