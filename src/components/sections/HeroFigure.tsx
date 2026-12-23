import "./hero-figure.css";

/**
 * Hero drawing: one data center in plain terms (server halls, cooling, two power feeds)
 * above the four stages it passes through. Annotation text is passed in.
 */
export type HeroFigureLabels = {
  title: string;
  description: string;
  feedA: string;
  feedB: string;
  cooling: string;
  halls: string;
  stages: readonly string[];
};

const FLOORS = [146, 220];
const RACKS = [0, 1, 2, 3, 4, 5, 6].map((i) => 163 + i * 23);
const COOLERS = [162, 222, 282];
const STAGES = [60, 180, 300, 420];
const FEED_A = "M56 268V292H148V134H326M148 208H326";
const FEED_B = "M424 268V292H332V139H154M332 213H154";

function Tower({ x }: { x: number }) {
  return (
    <path
      className="hf-draw"
      pathLength={1}
      d={`M${x - 12} 268L${x} 196l12 72M${x - 14} 212h28M${x - 10} 226h20M${x - 7} 246h14`}
    />
  );
}

export function HeroFigure({ labels }: { labels: HeroFigureLabels }) {
  const last = STAGES.length - 1;
  return (
    <svg viewBox="24 62 432 332" role="img" aria-labelledby="hf-title hf-desc" className="hero-fig">
      <title id="hf-title">{labels.title}</title>
      <desc id="hf-desc">{labels.description}</desc>
      <defs>
        <pattern id="hf-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" className="hf-grid" />
        </pattern>
      </defs>
      <rect x="24" y="62" width="432" height="332" fill="url(#hf-grid)" stroke="none" />

      {/* Ground, utility towers and the building shell */}
      <path className="hf-draw" pathLength={1} d="M30 268H450" />
      <Tower x={56} />
      <Tower x={424} />
      <path className="hf-draw hf-shell" pathLength={1} d="M140 268V120H340V268M140 194H340" />

      {/* Server racks on two floors */}
      {FLOORS.map((y, floor) =>
        RACKS.map((x, i) => (
          <g
            key={`${y}-${x}`}
            className="hf-rack"
            style={{ animationDelay: `${500 + (floor * 7 + i) * 45}ms` }}
          >
            <rect x={x} y={y} width="16" height="44" />
            <path d={`M${x + 4} ${y + 18}h8M${x + 4} ${y + 26}h8M${x + 4} ${y + 34}h8`} />
            <circle
              className="hf-led"
              cx={x + 8}
              cy={y + 8}
              r="1.7"
              style={{ animationDelay: `${((floor * 7 + i) * 370) % 2600}ms` }}
            />
          </g>
        )),
      )}

      {/* Two independent power feeds: A solid, B dashed */}
      <g className="hf-power">
        <path className="hf-draw hf-feed" pathLength={1} d={FEED_A} />
        <path className="hf-draw hf-feed" pathLength={1} d={FEED_B} />
        <path className="hf-flow" d={FEED_A} />
        <path className="hf-flow" d={FEED_B} />
      </g>

      {/* Roof cooling units with rising air */}
      <g className="hf-cooling">
        {COOLERS.map((x, i) => (
          <g key={x}>
            <rect x={x} y="104" width="36" height="16" />
            <circle cx={x + 18} cy="112" r="4.5" />
            <path
              className="hf-air"
              style={{ animationDelay: `${i * 500}ms` }}
              d={`M${x + 10} 98v-7M${x + 18} 98v-10M${x + 26} 98v-7`}
            />
          </g>
        ))}
      </g>

      <g className="hf-labels">
        <text x="240" y="79" textAnchor="middle">
          {labels.cooling}
        </text>
        <path d="M340 160h16" />
        {labels.halls.split(" ").map((word, i) => (
          <text key={word} x="361" y={158 + i * 13}>
            {word}
          </text>
        ))}
        <text x="102" y="311" textAnchor="middle">
          {labels.feedA}
        </text>
        <text x="378" y="311" textAnchor="middle">
          {labels.feedB}
        </text>
      </g>

      {/* The four stages; the last is the sign-off gate */}
      <g className="hf-rail">
        <path className="hf-track" d="M60 350H420" />
        <path className="hf-draw hf-progress" pathLength={1} d="M60 350H420" />
        {STAGES.map((x, i) => (
          <g
            key={x}
            className={i === last ? "hf-node hf-gate" : "hf-node"}
            style={{ animationDelay: `${1400 + i * 800}ms` }}
          >
            <rect x={x - 11} y="339" width="22" height="22" />
            <text x={x} y="354" textAnchor="middle" className="hf-num">
              {i + 1}
            </text>
            <text x={x} y="383" textAnchor="middle">
              {labels.stages[i]}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
