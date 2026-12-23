/**
 * Hero drawing: a concept single line diagram with two concurrently maintainable power paths.
 * Annotation text is passed in so the component carries no copy of its own.
 */
export type SldLabels = {
  title: string;
  description: string;
  utilityA: string;
  utilityB: string;
  ht: string;
  tx: string;
  dg: string;
  lt: string;
  ups: string;
  pdu: string;
  rack: string;
  pathA: string;
  pathB: string;
  tie: string;
};

const stroke = { fill: "none", strokeWidth: 1.5, vectorEffect: "non-scaling-stroke" as const };

function Path({ x, side, labels }: { x: number; side: "A" | "B"; labels: SldLabels }) {
  const dash = side === "B" ? "7 4" : undefined;
  const text = side === "A" ? x - 16 : x + 16;
  const anchor = side === "A" ? "end" : "start";
  const dg = side === "A" ? x - 62 : x + 62;
  return (
    <g strokeDasharray={dash}>
      {/* Utility incomer */}
      <path d={`M${x} 38V78`} />
      <path d={`M${x - 7} 30l7 8 7-8`} strokeDasharray="none" />
      {/* HT breaker */}
      <rect
        x={x - 7}
        y="78"
        width="14"
        height="14"
        strokeDasharray="none"
        className="fill-surface-raised"
      />
      <path d={`M${x} 92V118`} />
      {/* Transformer: two interlocked windings */}
      <g strokeDasharray="none">
        <circle cx={x} cy="128" r="10" />
        <circle cx={x} cy="142" r="10" />
      </g>
      <path d={`M${x} 152V184`} />
      {/* Generator feeding the LT bus */}
      <g strokeDasharray="none">
        <circle cx={dg} cy="140" r="13" className="fill-surface-raised" />
        <path d={`M${dg - 6} 140q3-7 6 0t6 0`} />
      </g>
      <path d={`M${dg} 153V184`} />
      {/* LT bus */}
      <path
        d={`M${Math.min(x, dg) - 18} 184H${Math.max(x, dg) + 18}`}
        strokeWidth="4"
        strokeDasharray="none"
      />
      <path d={`M${x} 184V214`} />
      {/* UPS with battery */}
      <g strokeDasharray="none">
        <rect x={x - 22} y="214" width="44" height="30" className="fill-surface-raised" />
        <path d={`M${x - 22} 244l44-30`} />
        <path d={`M${x + (side === "A" ? -22 : 22)} 229h${side === "A" ? -18 : 18}`} />
        <path
          d={`M${x + (side === "A" ? -40 : 40)} 221v16M${x + (side === "A" ? -46 : 46)} 225v8`}
        />
      </g>
      <path d={`M${x} 244V278`} />
      {/* PDU */}
      <rect
        x={x - 16}
        y="278"
        width="32"
        height="20"
        strokeDasharray="none"
        className="fill-surface-raised"
      />
      <path d={`M${x} 298V322H${side === "A" ? 182 : 218}V340`} />
      <g className="label fill-ink-muted stroke-none" textAnchor={anchor} strokeDasharray="none">
        <text x={text} y="24" className="fill-ink">
          {side === "A" ? labels.utilityA : labels.utilityB}
        </text>
        <text x={text} y="89">
          {labels.ht}
        </text>
        <text
          x={side === "A" ? x + 16 : x - 16}
          y="139"
          textAnchor={side === "A" ? "start" : "end"}
        >
          {labels.tx}
        </text>
        <text x={dg} y="118" textAnchor="middle">
          {labels.dg}
        </text>
        <text x={side === "A" ? dg - 20 : dg + 20} y="188">
          {labels.lt}
        </text>
        <text
          x={side === "A" ? x + 28 : x - 28}
          y="262"
          textAnchor={side === "A" ? "start" : "end"}
        >
          {labels.ups}
        </text>
        <text x={text - (side === "A" ? 6 : -6)} y="292">
          {labels.pdu}
        </text>
      </g>
    </g>
  );
}

export function SingleLineDiagram({ labels }: { labels: SldLabels }) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-labelledby="sld-title sld-desc"
      className="stroke-ink h-auto w-full"
      {...stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title id="sld-title">{labels.title}</title>
      <desc id="sld-desc">{labels.description}</desc>
      <Path x={110} side="A" labels={labels} />
      <Path x={290} side="B" labels={labels} />
      {/* Bus tie between the A and B LT boards, normally open */}
      <path d="M128 184H180M220 184H272" className="stroke-link" />
      <path d="M180 184l34-12" className="stroke-link" />
      <text x="200" y="204" textAnchor="middle" className="label fill-link stroke-none">
        {labels.tie}
      </text>
      {/* Dual-corded rack */}
      <rect
        x="170"
        y="340"
        width="60"
        height="48"
        className="fill-surface-raised"
        strokeWidth="2"
      />
      <path d="M178 352h44M178 362h44M178 372h44" strokeWidth="1" />
      <text x="200" y="398" textAnchor="middle" className="label fill-ink stroke-none">
        {labels.rack}
      </text>
      {/* Path legend, in the accent used for key highlights */}
      <g className="label stroke-none">
        <rect x="150" y="48" width="100" height="44" className="fill-accent" />
        <text x="200" y="66" textAnchor="middle" className="fill-on-accent">
          {labels.pathA}
        </text>
        <text x="200" y="82" textAnchor="middle" className="fill-on-accent">
          {labels.pathB}
        </text>
      </g>
    </svg>
  );
}
