import type { Dict } from "@/content/types";

// Ruta esquemática Los Ángeles → Las Vegas (no es un mapa a escala).
const ROUTE = "M18 122 C 52 118, 66 98, 96 92 S 140 80, 160 70 S 206 52, 226 42 S 262 26, 284 22";

/**
 * The Speed Project: la ruta completa (550 km en equipo) y los tramos propios resaltados (83 km).
 * pathLength=550 permite expresar los tramos directamente en kilómetros.
 * TODO(nacho): los tramos exactos que corriste; hoy se reparten de forma esquemática en 4 postas.
 */
export function TspMap({ d }: { d: Dict["story"]["tsp"] }) {
  return (
    <figure className="tl-ill mt-5 max-w-md rounded-2xl border border-cream/15 bg-navy-deep/70 p-4">
      <svg viewBox="0 0 300 140" className="w-full" role="img" aria-label={d.aria}>
        <path d="M0 132 H300" stroke="rgba(246,242,233,0.12)" strokeDasharray="2 6" />
        <path d={ROUTE} pathLength={550} fill="none" stroke="rgba(246,242,233,0.18)" strokeWidth="8" strokeLinecap="round" />
        <path d={ROUTE} pathLength={550} fill="none" stroke="#f6f2e9" strokeWidth="3" strokeLinecap="round" className="tsp-route" />
        <path d={ROUTE} pathLength={550} fill="none" stroke="#ff4300" strokeWidth="8" strokeLinecap="butt" strokeDasharray="20.75 113.25" strokeDashoffset="-30" className="tsp-mine" />
        <circle cx="18" cy="122" r="6" fill="#86b6ff" stroke="#0a285a" strokeWidth="2" />
        <circle cx="284" cy="22" r="6" fill="#ffd166" stroke="#0a285a" strokeWidth="2" />
        <text x="18" y="106" fontSize="11" fontWeight="700" fill="#f6f2e9" fontFamily="system-ui, sans-serif">
          {d.from}
        </text>
        <text x="284" y="44" textAnchor="end" fontSize="11" fontWeight="700" fill="#f6f2e9" fontFamily="system-ui, sans-serif">
          {d.to}
        </text>
      </svg>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-cream/85">
        <span className="flex items-center gap-2">
          <span className="h-1 w-5 rounded-full bg-cream" aria-hidden />
          {d.team}
        </span>
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-5 rounded-full bg-orange" aria-hidden />
          {d.mine}
        </span>
      </figcaption>
    </figure>
  );
}

// Perfil esquemático del Volcán Lanín: la cumbre es a 3.776 m.
const PROFILE = "M0 104 L30 100 L58 96 L86 90 L110 84 L132 74 L150 62 L168 46 L184 30 L198 18 L206 12 L214 18 L230 34 L250 52 L272 66 L300 74";

export function Elevation({ aria }: { aria: string }) {
  return (
    <figure className="tl-ill mt-5 max-w-md rounded-2xl border border-dashed border-cream/25 bg-navy-deep/70 p-4">
      <svg viewBox="0 0 300 116" className="w-full" role="img" aria-label={aria}>
        <defs>
          <linearGradient id="elev-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#ff4300" stopOpacity="0.45" />
            <stop offset="1" stopColor="#ff4300" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${PROFILE} L300 116 L0 116 Z`} fill="url(#elev-fill)" className="elev-area" />
        <path d={PROFILE} pathLength={1} fill="none" stroke="#f6f2e9" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" className="elev-line" />
        <path d="M206 12 L206 2" stroke="#ffd166" strokeWidth="2" />
        <path d="M206 2 L222 6 L206 10 Z" fill="#ffd166" />
        <text x="196" y="9" textAnchor="end" fontSize="12" fontWeight="800" fill="#f6f2e9" fontFamily="system-ui, sans-serif">
          3.776 m
        </text>
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full border border-cream/25 px-2.5 py-1 text-cream/90">Lanín · 3.776 m</span>
        <span className="rounded-full border border-cream/25 px-2.5 py-1 text-cream/90">Ironman · 3,8 + 180 + 42,2 km</span>
      </figcaption>
    </figure>
  );
}
