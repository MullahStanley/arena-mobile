type House = { label: string; sharing: boolean; kw: string; solar: boolean };

const TOP: House[] = [
  { label: "A", sharing: true, kw: "+1.4 kW", solar: true },
  { label: "B", sharing: false, kw: "−0.8 kW", solar: false },
  { label: "C", sharing: true, kw: "+0.6 kW", solar: true },
  { label: "D", sharing: false, kw: "−1.2 kW", solar: false },
];
const BOTTOM: House[] = [
  { label: "E", sharing: false, kw: "−0.5 kW", solar: false },
  { label: "F", sharing: true, kw: "+0.9 kW", solar: true },
  { label: "G", sharing: false, kw: "−0.4 kW", solar: false },
  { label: "H", sharing: true, kw: "+1.1 kW", solar: false },
];
const COLS = [90, 270, 450, 630];

const ROAD_TOP = 240;
const ROAD_BOTTOM = 300;
const DC_TOP = 215;
const DC_BOTTOM = 325;

function Home({ x, roofBase, house }: { x: number; roofBase: number; house: House }) {
  const t = roofBase - 35;
  return (
    <g transform={`translate(${x},0)`}>
      <path d={`M0 ${roofBase} L45 ${t} L90 ${roofBase} Z`} className="fill-ink-foreground" opacity="0.92" />
      {house.solar && <polygon points={`50,${t + 5} 82,${roofBase - 4} 73,${roofBase + 3} 41,${t + 12}`} className="fill-accent" />}
      <rect x="8" y={roofBase} width="74" height="55" className="fill-ink-foreground" opacity="0.92" />
      <rect x="36" y={roofBase + 25} width="18" height="30" className="fill-ink" />
      <rect x="14" y={roofBase + 10} width="14" height="12" className="fill-ink" opacity="0.6" />
      <rect x="62" y={roofBase + 10} width="14" height="12" className="fill-ink" opacity="0.6" />
      <rect x="94" y={roofBase + 12} width="13" height="25" className="fill-primary" />
      <rect x="98" y={roofBase + 8} width="5" height="4" className="fill-primary" />
      <rect x="111" y={roofBase + 12} width="14" height="25" className="fill-ink-foreground" />
      <path d={`M113 ${roofBase + 24} Q116 ${roofBase + 18} 118 ${roofBase + 24} T123 ${roofBase + 24}`} className="fill-none stroke-ink" strokeWidth="1" />
    </g>
  );
}

function Router({ x, y, dcY, house }: { x: number; y: number; dcY: number; house: House }) {
  const cx = x + 45;
  const flowClass = house.sharing ? "stroke-primary animate-energy-flow" : "stroke-ink-muted animate-energy-flow";
  return (
    <g>
      <line
        x1={cx}
        y1={dcY > y ? y + 22 : y}
        x2={cx}
        y2={dcY}
        className={flowClass}
        strokeWidth="3"
        strokeDasharray="6 6"
        style={house.sharing ? undefined : { animationDirection: "reverse" }}
      />
      <rect x={cx - 17} y={y} width="34" height="22" className="fill-primary" />
      <rect x={cx - 11} y={y + 9} width="22" height="3" className="fill-ink animate-pulse-node" />
      <circle cx={cx} cy={dcY} r="6" className="fill-primary" />
      <text x={cx + 26} y={y + 10} className={house.sharing ? "fill-primary font-mono" : "fill-ink-muted font-mono"} fontSize="11">
        {house.kw}
      </text>
      <text x={cx + 26} y={y + 24} className="fill-ink-muted font-mono" fontSize="10">
        {house.sharing ? "Sharing" : "Receiving"}
      </text>
    </g>
  );
}

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="11" className="fill-accent" opacity="0.55" />
      <circle cx={x + 7} cy={y + 5} r="8" className="fill-accent" opacity="0.75" />
    </g>
  );
}

export function MeshDiagram() {
  return (
    <div className="border border-ink-border bg-ink-soft p-3 sm:p-6">
      <svg
        viewBox="0 0 800 560"
        className="h-auto w-full"
        role="img"
        aria-label="A gated community with two rows of four houses, A to D and E to H, on either side of a central estate road. Every participating home has a lithium battery, hybrid inverter and ARENA Energy Router. Only viable roofs and a solar carport host panels. An underground HVDC backup link coordinates sharing. Existing KPLC meters remain for heavy appliances and standby bypass, with zero back-feed."
      >
        {/* Perimeter wall */}
        <rect x="6" y="6" width="788" height="514" className="fill-none stroke-ink-border" strokeWidth="2" strokeDasharray="2 6" />

        {/* Top row */}
        {TOP.map((h, i) => (
          <g key={h.label}>
            <text x={(COLS[i] ?? 0) + 45} y="40" textAnchor="middle" className="fill-ink-foreground font-mono" fontSize="12" letterSpacing="1.5">
              HOUSE {h.label}
            </text>
            <Home x={(COLS[i] ?? 0)} roofBase={95} house={h} />
            <line x1={(COLS[i] ?? 0) + 45} y1="150" x2={(COLS[i] ?? 0) + 45} y2="170" className="stroke-ink-muted" strokeWidth="2" />
            <Router x={(COLS[i] ?? 0)} y={170} dcY={DC_TOP} house={h} />
          </g>
        ))}
        {[225, 405, 585].map((x) => <Tree key={`t${x}`} x={x} y={130} />)}

        {/* DC links along both sides of the road, joined at each end */}
        {[DC_TOP, DC_BOTTOM].map((y) => (
          <g key={y}>
            <line x1="50" y1={y} x2="750" y2={y} className="stroke-ink-border" strokeWidth="8" />
            <line x1="50" y1={y} x2="750" y2={y} className="stroke-primary animate-energy-flow" strokeWidth="3" strokeDasharray="12 8" />
          </g>
        ))}
        {[50, 750].map((x) => (
          <line key={`x${x}`} x1={x} y1={DC_TOP} x2={x} y2={DC_BOTTOM} className="stroke-primary animate-energy-flow" strokeWidth="3" strokeDasharray="12 8" />
        ))}

        {/* Estate road */}
        <rect x="0" y={ROAD_TOP} width="800" height={ROAD_BOTTOM - ROAD_TOP} className="fill-ink" />
        <line x1="70" y1={(ROAD_TOP + ROAD_BOTTOM) / 2} x2="790" y2={(ROAD_TOP + ROAD_BOTTOM) / 2} className="stroke-ink-muted" strokeWidth="2" strokeDasharray="16 12" />
        <text x="420" y={ROAD_TOP + 20} textAnchor="middle" className="fill-ink-muted font-mono" fontSize="10" letterSpacing="3">
          ESTATE ROAD
        </text>

        {/* Gate */}
        <rect x="0" y={ROAD_TOP - 14} width="14" height="14" className="fill-ink-foreground" opacity="0.8" />
        <rect x="0" y={ROAD_BOTTOM} width="14" height="14" className="fill-ink-foreground" opacity="0.8" />
        <line x1="7" y1={ROAD_TOP} x2="7" y2={ROAD_BOTTOM} className="stroke-brand-orange" strokeWidth="4" strokeDasharray="4 4" />
        <text x="22" y={ROAD_BOTTOM - 8} className="fill-ink-foreground font-mono" fontSize="10" letterSpacing="2">
          GATE
        </text>

        {/* Bottom row */}
        {BOTTOM.map((h, i) => (
          <g key={h.label}>
            <Router x={(COLS[i] ?? 0)} y={345} dcY={DC_BOTTOM} house={h} />
            <line x1={(COLS[i] ?? 0) + 45} y1="367" x2={(COLS[i] ?? 0) + 45} y2="385" className="stroke-ink-muted" strokeWidth="2" />
            <Home x={(COLS[i] ?? 0)} roofBase={420} house={h} />
            <text x={(COLS[i] ?? 0) + 45} y="500" textAnchor="middle" className="fill-ink-foreground font-mono" fontSize="12" letterSpacing="1.5">
              HOUSE {h.label}
            </text>
          </g>
        ))}
        {[225, 405, 585].map((x) => <Tree key={`b${x}`} x={x} y={450} />)}

        {/* Solar carport, on the shared estate link */}
        <line x1="755" y1="325" x2="772" y2="398" className="stroke-primary" strokeWidth="2" strokeDasharray="5 4" />
        <polygon points="744,400 785,400 791,413 738,413" className="fill-accent" />
        <line x1="744" y1="413" x2="744" y2="443" className="stroke-ink-foreground" strokeWidth="2" />
        <line x1="785" y1="413" x2="785" y2="443" className="stroke-ink-foreground" strokeWidth="2" />
        <text x="765" y="462" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="9">SOLAR</text>
        <text x="765" y="474" textAnchor="middle" className="fill-ink-muted font-mono" fontSize="9">CARPORT</text>

        {/* Legend */}
        <line x1="20" y1="543" x2="50" y2="543" className="stroke-primary" strokeWidth="3" strokeDasharray="8 5" />
        <text x="58" y="547" className="fill-ink-muted font-mono" fontSize="11" letterSpacing="1.5">UNDERGROUND HVDC</text>
        <rect x="200" y="535" width="20" height="14" className="fill-primary" />
        <text x="228" y="547" className="fill-ink-muted font-mono" fontSize="11" letterSpacing="1.5">ENERGY ROUTER</text>
        <polygon points="410,537 430,537 424,549 404,549" className="fill-accent" />
        <text x="438" y="547" className="fill-ink-muted font-mono" fontSize="11" letterSpacing="1.5">SELECTIVE SOLAR</text>
      </svg>
      <div className="mt-4 grid gap-4 border-t border-ink-border pt-4 text-xs leading-relaxed text-ink-muted sm:grid-cols-2">
        <p><span className="font-semibold text-ink-foreground">Every participating home:</span> lithium battery + hybrid inverter + Energy Router. Panels only on viable rooftops and carports.</p>
        <p><span className="font-semibold text-ink-foreground">Critical-load backup:</span> local battery / solar → shared HVDC → KPLC standby backup. Heavy appliances stay on KPLC; zero back-feed.</p>
      </div>
    </div>
  );
}
