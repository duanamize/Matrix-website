import type { StageId, SystemId } from "@/content/schemas";
import "./cutaway.css";

export type DrawingLabels = Record<
  | "feederA"
  | "feederB"
  | "tx"
  | "dg"
  | "fuel"
  | "htlt"
  | "ups"
  | "mmr"
  | "bms"
  | "chillers"
  | "fireTank"
  | "fibre1"
  | "fibre2"
  | "borehole"
  | "boundary"
  | "ground",
  string
>;

type Props = {
  stage: StageId;
  focus: SystemId | null;
  title: string;
  description: string;
  labels: DrawingLabels;
  onPick?: (system: SystemId) => void;
};

// Geometry (viewBox units). Ground level, floor levels and the structural grid.
const GL = 420;
const FLOORS = [340, 260, 180]; // top of ground floor, level 1, level 2 (roof slab at 180)
const COLUMNS = [330, 440, 550, 660, 770];
const HALL_FLOORS = [340, 260]; // slab each data hall stands on
const LEFT_RACKS = Array.from({ length: 7 }, (_, i) => 372 + i * 22);
const RIGHT_RACKS = Array.from({ length: 6 }, (_, i) => 574 + i * 22);
const BOREHOLES = [390, 610, 720];
const STATUS_POINTS: [number, number][] = [
  [135, 388],
  [226, 388],
  [385, 356],
  [487, 356],
  [358, 148],
  [825, 380],
  [612, 356],
  [715, 356],
];

/**
 * Schematic section through a data center site. Each building system is one group tagged with
 * data-system, so stage and highlight states are pure CSS driven by attributes on the root.
 */
export function CutawayDrawing({ stage, focus, title, description, labels, onPick }: Props) {
  return (
    <svg
      className="cutaway"
      viewBox="0 84 960 446"
      role="img"
      aria-labelledby="cutaway-title cutaway-desc"
      data-stage={stage}
      data-focus={focus ?? undefined}
      onClick={(event) => {
        const group = (event.target as Element).closest("[data-system]");
        const system = group?.getAttribute("data-system");
        if (system) onPick?.(system as SystemId);
      }}
    >
      <title id="cutaway-title">{title}</title>
      <desc id="cutaway-desc">{description}</desc>
      <defs>
        <pattern
          id="soil"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="var(--line-inverse)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="0" y={GL} width="960" height="110" fill="url(#soil)" />

      {/* CIVIL AND STRUCTURE */}
      <g data-system="civil">
        <path className="heavy" d={`M0 ${GL}H960`} />
        <text x="8" y={GL - 6}>
          {labels.ground}
        </text>
        {/* Frame: slabs and columns */}
        <rect className="built slab" x="330" y="180" width="440" height="240" />
        {FLOORS.slice(0, 2).map((y) => (
          <path key={y} className="built" d={`M330 ${y}H770`} />
        ))}
        {COLUMNS.slice(1, 4).map((x) => (
          <path key={x} className="built thin" d={`M${x} 180V${GL}`} />
        ))}
        {/* Service riser shaft */}
        <path className="built thin" d="M535 180V420M565 180V420" />
        {/* Footings */}
        <g className="detail">
          {COLUMNS.map((x) => (
            <path
              key={x}
              className="solid"
              d={`M${x - 14} ${GL + 14}h28v8h-28zM${x - 5} ${GL}h10v14h-10z`}
            />
          ))}
        </g>
        {/* Access road for equipment delivery and fire tenders */}
        <path className="heavy" d="M786 424H952" />

        {/* Stage 1: survey and soil investigation */}
        <g className="s1">
          <path className="thin" strokeDasharray="12 4 2 4" d="M6 120V440M954 120V440" />
          <text x="14" y="130">
            {labels.boundary}
          </text>
          {BOREHOLES.map((x, i) => (
            <g key={x}>
              <path className="dash" d={`M${x} ${GL}V510`} />
              <circle cx={x} cy={GL} r="5" className="eq" />
              <path className="thin" d={`M${x - 5} ${GL}h10M${x} ${GL - 5}v10`} />
              <text x={x + 9} y="506">
                {labels.borehole}-{i + 1}
              </text>
            </g>
          ))}
        </g>

        {/* Stage 2: structural grid and levels */}
        <g className="s2 bubble">
          {COLUMNS.map((x, i) => (
            <g key={x}>
              <path className="thin dash" d={`M${x} 122V178`} />
              <circle cx={x} cy="110" r="11" className="eq" />
              <text x={x} y="114">
                {String.fromCharCode(65 + i)}
              </text>
            </g>
          ))}
          {FLOORS.map((y) => (
            <path key={y} className="thin" d={`M302 ${y}h20M306 ${y - 6}l6 6-6 6`} />
          ))}
        </g>

        {/* Stage 3: tower crane */}
        <g className="s3">
          <path
            className="thin"
            d="M792 420V100M800 420V100M792 400l8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16-8-16 8-16"
          />
          <path d="M700 104H856M796 92V104M796 92L712 104M796 92L852 104" />
          <path className="thin dash" d="M716 104V150" />
          <rect x="708" y="150" width="16" height="12" className="eq" />
        </g>
      </g>

      {/* POWER: two utility feeders, transformers, generators, A and B paths to the racks */}
      <g data-system="power">
        <path className="heavy" d="M0 330H135V388" />
        <path className="heavy dash" d="M0 470H173V420" />
        <text x="8" y="322">
          {labels.feederA}
        </text>
        <text x="8" y="488">
          {labels.feederB}
        </text>
        {/* Transformers */}
        <rect className="built eq" x="120" y="388" width="30" height="32" />
        <rect className="built eq" x="158" y="388" width="30" height="32" />
        <g className="detail thin">
          <circle cx="135" cy="399" r="6" />
          <circle cx="135" cy="409" r="6" />
          <circle cx="173" cy="399" r="6" />
          <circle cx="173" cy="409" r="6" />
        </g>
        <text x="122" y="380">
          {labels.tx}
        </text>
        {/* Diesel generators with exhaust stacks, and the underground fuel tank */}
        <rect className="built eq" x="206" y="388" width="40" height="32" />
        <rect className="built eq" x="254" y="388" width="40" height="32" />
        <path className="built thin" d="M238 388V356M286 388V356" />
        <text x="208" y="380">
          {labels.dg}
        </text>
        <rect className="built eq" x="212" y="446" width="76" height="22" rx="11" />
        <path className="detail thin" d="M226 446V420M274 446V420" />
        <text x="214" y="484">
          {labels.fuel}
        </text>
        {/* Yard to HT/LT room */}
        <path className="built" d="M150 404H158M188 400H206M294 400H346" />
        <path className="built dash" d="M188 412H206M294 412H346" />
        {/* HT/LT panels and UPS, A and B */}
        <g className="detail">
          <rect className="eq" x="346" y="370" width="34" height="42" />
          <rect className="eq" x="390" y="370" width="34" height="42" />
          <path d="M380 392H390M424 384H452" />
          <path className="dash" d="M424 400H452" />
          <rect className="eq" x="452" y="370" width="30" height="42" />
          <rect className="eq" x="490" y="370" width="30" height="42" />
          <path
            className="thin"
            d="M458 382h18M462 388h10M458 396h18M462 402h10M496 382h18M500 388h10M496 396h18M500 402h10"
          />
        </g>
        <text x="346" y="358">
          {labels.htlt}
        </text>
        <text x="452" y="358">
          {labels.ups}
        </text>
        {/* Riser: path A solid, path B dashed, then a busway over each row of racks */}
        <path className="built" d="M520 384H541V198" />
        <path className="built dash" d="M520 400H547V204" />
        {HALL_FLOORS.map((floor) => {
          const y = floor - 62;
          return (
            <g key={floor} className="detail">
              <path d={`M368 ${y}H541M547 ${y}H700`} />
              <path
                className="thin"
                d={[...LEFT_RACKS, ...RIGHT_RACKS].map((x) => `M${x + 7} ${y}v14`).join("")}
              />
            </g>
          );
        })}
      </g>

      {/* COOLING: roof chillers, chilled water supply and return, hall cooling units */}
      <g data-system="cooling">
        {[346, 408, 470].map((x) => (
          <g key={x}>
            <rect className="built eq" x={x} y="150" width="50" height="30" />
            <g className="detail thin">
              <circle cx={x + 14} cy="165" r="8" />
              <circle cx={x + 36} cy="165" r="8" />
            </g>
          </g>
        ))}
        <text x="346" y="142">
          {labels.chillers}
        </text>
        <path className="built" d="M520 172H553V388" />
        <path className="built dash" d="M520 162H559V388" />
        {/* Pumps at ground floor */}
        <g className="detail">
          <circle cx="553" cy="396" r="7" className="eq" />
          <circle cx="559" cy="410" r="7" className="eq" />
        </g>
        {HALL_FLOORS.map((floor) => {
          const y = floor - 71;
          return (
            <g key={floor} className="detail">
              <path d={`M349 ${y}H553M559 ${y}H722`} />
              <path d={`M349 ${y}V${floor - 54}M722 ${y}V${floor - 54}`} />
              <rect className="eq" x="338" y={floor - 54} width="22" height="50" />
              <rect className="eq" x="711" y={floor - 54} width="22" height="50" />
              <path
                className="thin"
                d={`M342 ${floor - 40}h14M342 ${floor - 30}h14M342 ${floor - 20}h14M715 ${floor - 40}h14M715 ${floor - 30}h14M715 ${floor - 20}h14`}
              />
            </g>
          );
        })}
      </g>

      {/* Racks: shown from detailed design onward, neutral so the services read against them */}
      <g data-system="civil" className="detail">
        {HALL_FLOORS.map((floor) => (
          <g key={floor}>
            {[...LEFT_RACKS, ...RIGHT_RACKS].map((x) => (
              <g key={x}>
                <rect className="thin eq" x={x} y={floor - 46} width="14" height="44" />
                <path
                  className="thin"
                  d={`M${x + 3} ${floor - 36}h8M${x + 3} ${floor - 26}h8M${x + 3} ${floor - 16}h8`}
                />
              </g>
            ))}
          </g>
        ))}
      </g>

      {/* FIRE: water tank and pump, riser, a main along each floor */}
      <g data-system="fire">
        <rect className="built eq" x="800" y="380" width="50" height="40" />
        <path className="detail thin" d="M800 392H850" />
        <text x="800" y="372">
          {labels.fireTank}
        </text>
        <circle className="built eq" cx="868" cy="410" r="8" />
        <path className="built" d="M850 410H860M868 418V436H762V208" />
        {/* Yard hydrant */}
        <path className="detail" d="M905 420V404M899 404H911M899 410H911" />
        {[364, 284, 208].map((y) => (
          <g key={y} className="detail">
            <path d={`M762 ${y}H${y === 364 ? 580 : 360}`} />
            <path
              className="thin"
              d={Array.from(
                { length: y === 364 ? 4 : 9 },
                (_, i) => `M${740 - i * 44} ${y}v5`,
              ).join("")}
            />
          </g>
        ))}
      </g>

      {/* ELV AND BMS: two diverse fibre entries, meet-me room, BMS and its sensor network */}
      <g data-system="elv">
        <path className="dash" d="M960 478H640V420" />
        <path className="dash" d="M0 504H590V420" />
        <rect className="built eq" x="866" y="471" width="14" height="14" />
        <rect className="built eq" x="60" y="497" width="14" height="14" />
        <text x="886" y="498">
          {labels.fibre1}
        </text>
        <text x="80" y="522">
          {labels.fibre2}
        </text>
        <g className="detail">
          <rect className="eq" x="578" y="376" width="72" height="36" />
          <path className="thin" d="M590 376V412M602 376V412M614 376V412M626 376V412M638 376V412" />
          <rect className="eq" x="676" y="376" width="56" height="30" />
          <path className="thin" d="M684 398l10-10 8 6 10-12 12 8M696 406v6h16v-6" />
          <path className="dot" d="M748 392V226M732 392H748M650 394H676" />
          {HALL_FLOORS.map((floor) => (
            <g key={floor}>
              <path className="dot" d={`M748 ${floor - 34}H380`} />
              {[380, 470, 600, 690].map((x) => (
                <circle key={x} className="solid" cx={x} cy={floor - 34} r="2.5" />
              ))}
            </g>
          ))}
          {/* Perimeter cameras */}
          <path d="M330 180l-14-8v10zM770 180l14-8v10z" />
        </g>
        <text x="578" y="358">
          {labels.mmr}
        </text>
        <text x="676" y="358">
          {labels.bms}
        </text>
      </g>

      {/* Stage 4: plant in service */}
      <g className="s4">
        {STATUS_POINTS.map(([x, y]) => (
          <circle key={`${x}-${y}`} className="status" cx={x} cy={y} r="5" />
        ))}
      </g>
    </svg>
  );
}
