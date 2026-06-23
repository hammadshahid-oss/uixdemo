// Inline SVG icon set — Lucide-style, single consistent stroke (1.75), currentColor.
// No emoji anywhere in the product (ui-ux-pro-max rule: no-emoji-icons / vector-only).
const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const Logo = (p) => (
  <svg {...base} {...p}>
    <path d="M3 5.5C3 4 4 3 5.5 3h13C20 3 21 4 21 5.5v13c0 1.5-1 2.5-2.5 2.5h-13C4 21 3 20 3 18.5z" />
    <path d="M8 8v8" />
    <path d="M8 16h6" />
    <path d="M16 8.5l-2.5 4 2.5 0" />
  </svg>
);

export const Sparkles = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3l1.8 4.7L18.5 9l-4.7 1.3L12 15l-1.8-4.7L5.5 9l4.7-1.3z" />
    <path d="M19 14l.7 1.8L21.5 16l-1.8.6L19 18l-.6-1.4L16.5 16l1.9-.2z" />
  </svg>
);

export const Receipt = (p) => (
  <svg {...base} {...p}>
    <path d="M5 3.5h14v17l-2.3-1.4-2.3 1.4-2.4-1.4-2.3 1.4-2.4-1.4L5 20.5z" />
    <path d="M9 8h6" />
    <path d="M9 12h6" />
  </svg>
);

export const Shield = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3l7 2.5v5.5c0 4.6-3 8-7 10-4-2-7-5.4-7-10V5.5z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const Chart = (p) => (
  <svg {...base} {...p}>
    <path d="M4 4v16h16" />
    <path d="M8 15l3-3 2.5 2.5L20 8" />
  </svg>
);

export const Sync = (p) => (
  <svg {...base} {...p}>
    <path d="M20 11a8 8 0 0 0-14.3-4.6M4 5v4h4" />
    <path d="M4 13a8 8 0 0 0 14.3 4.6M20 19v-4h-4" />
  </svg>
);

export const Users = (p) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
    <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6" />
    <path d="M17.5 14.4A5.5 5.5 0 0 1 20.5 20" />
  </svg>
);

export const Bolt = (p) => (
  <svg {...base} {...p}>
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
  </svg>
);

export const Check = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = (p) => (
  <svg {...base} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const Sun = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19" />
  </svg>
);

export const Moon = (p) => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" />
  </svg>
);

export const Menu = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Star = (p) => (
  <svg {...base} fill="currentColor" stroke="none" {...p}>
    <path d="M12 3l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.9 6.7 19.3l1.1-5.9L3.4 9.3l6-.8z" />
  </svg>
);

export const Quote = (p) => (
  <svg {...base} {...p}>
    <path d="M9 7c-2.2 0-4 1.8-4 4v6h6v-6H7c0-1.1.9-2 2-2zM19 7c-2.2 0-4 1.8-4 4v6h6v-6h-4c0-1.1.9-2 2-2z" />
  </svg>
);
