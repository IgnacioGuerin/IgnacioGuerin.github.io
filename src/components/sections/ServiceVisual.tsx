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

const doc = (
  <g>
    <rect width="64" height="56" rx="8" fill="var(--bg-elevated)" stroke={INK} strokeWidth="2" />
    <rect x="10" y="12" width="36" height="6" rx="3" fill={INK} />
    <rect x="10" y="26" width="44" height="5" rx="2.5" fill="var(--fg-muted)" />
    <rect x="10" y="37" width="30" height="5" rx="2.5" fill="var(--fg-muted)" />
  </g>
);

const PIECES: Record<ServiceId, { pieces: Piece[]; orderExtra?: ReactNode; chaosExtra?: ReactNode }> = {
  // Tareas que pasan solas, una detrás de otra, hasta quedar hechas.
  automatizacion: {
    pieces: [
      { el: doc, c: [30, 100, -24], o: [16, 50] },
      { el: doc, c: [200, 110, 18], o: [100, 50] },
      { el: doc, c: [120, 10, -12], o: [184, 50] },
      {
        el: (
          <g>
            <circle cx="22" cy="22" r="22" fill={INK} />
            <path d="M12 22l7 7 13-14" fill="none" stroke="var(--bg)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ),
        c: [250, 126, 0, 0.7],
        o: [262, 56],
      },
      { el: box(120, 18, "var(--accent)", 9), c: [10, 14, 20], o: [100, 138] },
    ],
    orderExtra: <path d="M80 78h20M164 78h20M248 78h14" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />,
  },
  // Tu web, entendida por la IA: la respuesta te nombra primero (en acento).
  geo: {
    pieces: [
      { el: box(128, 112, "var(--bg-elevated)", 10, true), c: [40, 40, -10], o: [16, 34] },
      { el: box(112, 8, "var(--line-strong)", 4), c: [180, 146, 16], o: [24, 42] },
      { el: box(80, 10, INK, 5), c: [10, 10, -22], o: [28, 62] },
      { el: box(96, 6, "var(--fg-muted)", 3), c: [230, 20, 28], o: [28, 82] },
      { el: box(84, 6, "var(--fg-muted)", 3), c: [120, 160, -18], o: [28, 94] },
      { el: tag("{ }", 52, "var(--bg-subtle)"), c: [262, 120, -20], o: [28, 112] },
      { el: box(140, 118, "var(--bg-elevated)", 14, true), c: [150, 30, 12], o: [164, 30] },
      {
        el: (
          <g>
            <circle cx="14" cy="14" r="14" fill="var(--accent)" />
            <path d="M14 6.5l1.9 5.1 5.1 1.9-5.1 1.9L14 20.5l-1.9-5.1L7 13.5l5.1-1.9z" fill="var(--accent-fg)" />
          </g>
        ),
        c: [96, 120, 0, 0.8],
        o: [176, 40],
      },
      { el: box(104, 16, "var(--accent)", 8), c: [30, 146, -28], o: [178, 80] },
      { el: box(84, 10, "var(--fg-faint)", 5), c: [210, 0, 20], o: [178, 108] },
      { el: box(92, 10, "var(--fg-faint)", 5), c: [70, 90, 32], o: [178, 126] },
    ],
    orderExtra: <path d="M144 90h20" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 5" />,
  },
  medicion: {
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
  agentes: {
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
