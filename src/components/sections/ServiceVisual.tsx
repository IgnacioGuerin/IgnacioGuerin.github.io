import type { ReactNode } from "react";
import type { ServiceId } from "@/content/types";

// Cada pieza se dibuja en el origen y se ubica con un transform CSS:
// c = estado "caos", o = estado "orden". [x, y, rotación°, escala]
type T = [number, number, number?, number?];
interface Piece {
  el: ReactNode;
  c: T;
  o: T;
}

const INK = "var(--fg)";
const tf = ([x, y, r = 0, s = 1]: T) => `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`;
const box = (w: number, h: number, fill: string, rx = 6, stroke = false) => (
  <rect width={w} height={h} rx={rx} fill={fill} stroke={stroke ? INK : "none"} strokeWidth={stroke ? 2 : 0} />
);
const tag = (label: string, w = 70, fill = "var(--bg-elevated)") => (
  <g>
    <rect width={w} height={24} rx={12} fill={fill} stroke={INK} strokeWidth={2} />
    <text x={w / 2} y={16.5} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>
      {label}
    </text>
  </g>
);

const PIECES: Record<ServiceId, { pieces: Piece[]; orderExtra?: ReactNode; chaosExtra?: ReactNode }> = {
  web: {
    pieces: [
      { el: box(280, 160, "var(--bg-elevated)", 12, true), c: [44, 16, -7], o: [20, 10] },
      { el: box(264, 10, "var(--line-strong)", 5), c: [172, 142, 14], o: [28, 20] },
      { el: box(120, 80, "var(--bg-subtle)", 8), c: [6, 92, -18], o: [36, 42] },
      { el: box(100, 12, INK, 6), c: [196, 30, 22], o: [172, 46] },
      { el: box(84, 8, "var(--fg-muted)", 4), c: [64, 8, -25], o: [172, 68] },
      { el: box(70, 8, "var(--fg-muted)", 4), c: [232, 98, 35], o: [172, 82] },
      { el: box(62, 20, "var(--accent)", 10), c: [118, 150, -30], o: [172, 100] },
      { el: box(76, 26, "var(--line-strong)", 6), c: [246, 148, -12], o: [36, 134] },
      { el: box(76, 26, "var(--line-strong)", 6), c: [0, 34, 20], o: [122, 134] },
      { el: box(76, 26, "var(--line-strong)", 6), c: [150, 0, -15], o: [208, 134] },
    ],
  },
  martech: {
    pieces: [
      { el: box(240, 22, "var(--fg)", 11), c: [6, 118, -14, 0.6], o: [40, 16] },
      { el: box(180, 22, "var(--fg-secondary)", 11), c: [156, 8, 18, 0.7], o: [70, 46] },
      { el: box(120, 22, "var(--fg-faint)", 11), c: [214, 120, -24, 0.8], o: [100, 76] },
      { el: box(60, 22, "var(--accent)", 11), c: [40, 26, 30], o: [130, 106] },
      { el: tag("GA4"), c: [110, 70, -28], o: [40, 146] },
      { el: tag("GTM"), c: [236, 60, 22], o: [125, 146] },
      { el: tag("Pixel"), c: [20, 150, 12], o: [210, 146] },
    ],
  },
  datos: {
    pieces: [50, 80, 64, 108, 92, 128].map((h, i) => ({
      el: box(30, h, i === 5 ? "var(--accent)" : i % 2 ? "var(--fg)" : "var(--fg-faint)", 4),
      c: ([
        [20, 20, -32, 0.45],
        [240, 10, 24, 0.4],
        [120, 100, -12, 0.42],
        [10, 110, 40, 0.35],
        [200, 110, -40, 0.4],
        [130, 0, 16, 0.38],
      ] as T[])[i]!,
      o: [36 + i * 44, 162 - h] as T,
    })),
    orderExtra: (
      <g>
        <path d="M24 164h276" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M51 104 L95 78 L139 92 L183 50 L227 66 L271 28" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 6" />
      </g>
    ),
  },
  ia: {
    pieces: [
      {
        el: (
          <g>
            <path d="M0 8a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v22a8 8 0 0 1-8 8H18l-10 9v-9a8 8 0 0 1-8-8z" fill="var(--bg-elevated)" stroke={INK} strokeWidth="2" />
            <rect x="10" y="12" width="40" height="5" rx="2.5" fill={INK} />
            <rect x="10" y="22" width="28" height="5" rx="2.5" fill="var(--fg-muted)" />
          </g>
        ),
        c: [30, 14, -20],
        o: [12, 62],
      },
      {
        el: (
          <g>
            <circle cx="26" cy="26" r="26" fill="var(--accent)" />
            <path d="M26 12l3.5 9.5L39 25l-9.5 3.5L26 38l-3.5-9.5L13 25l9.5-3.5z" fill="var(--accent-fg)" />
          </g>
        ),
        c: [220, 104, 0, 0.8],
        o: [104, 58],
      },
      {
        el: (
          <g>
            <rect width="64" height="52" rx="8" fill={INK} />
            <text x="10" y="20" fontSize="11" fill="var(--bg)" className="mono">{"{ op:"}</text>
            <text x="10" y="36" fontSize="11" fill="var(--fg-faint)" className="mono">{'"ok" }'}</text>
          </g>
        ),
        c: [126, 4, 25],
        o: [178, 58],
      },
      {
        el: (
          <g>
            <circle cx="22" cy="22" r="22" fill={INK} />
            <path d="M12 22l7 7 13-14" fill="none" stroke="var(--bg)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ),
        c: [34, 120, -15],
        o: [262, 62],
      },
      { el: box(36, 36, "var(--bg-subtle)", 3, true), c: [150, 118, 18], o: [120, 140, 0, 0.5] },
      { el: box(36, 36, "var(--bg-subtle)", 3, true), c: [250, 20, -22], o: [150, 140, 0, 0.5] },
      { el: box(36, 36, "var(--bg-subtle)", 3, true), c: [90, 70, 34], o: [180, 140, 0, 0.5] },
    ],
    orderExtra: <path d="M78 84H104M156 84h22M242 84h20" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />,
  },
};

export function ServiceVisual({ id, ordered }: { id: ServiceId; ordered: boolean }) {
  const { pieces, orderExtra } = PIECES[id];
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full overflow-visible" aria-hidden>
      <g className="co-piece" style={{ opacity: ordered ? 1 : 0 }}>
        {orderExtra}
      </g>
      {pieces.map((p, i) => (
        <g key={i} className="co-piece" style={{ transform: tf(ordered ? p.o : p.c), transitionDelay: `${i * 35}ms` }}>
          {p.el}
        </g>
      ))}
      <g className="co-piece" style={{ opacity: ordered ? 0 : 1 }}>
        <circle cx="296" cy="18" r="14" fill="var(--danger)" />
        <text x="296" y="24" textAnchor="middle" fontSize="18" fontWeight="900" fill="var(--bg)">
          !
        </text>
      </g>
    </svg>
  );
}
