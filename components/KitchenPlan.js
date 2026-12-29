// A plan at 1 unit = 1 mm. All plans share one scale: the svg's width is a share of the widest room.
const WALL = 110;
const WIDEST = 4200 + WALL * 2;

export default function KitchenPlan({ name, room: [w, h], counters, sink, hob, fridge }) {
  const [sx, sy, sr] = sink;
  const [hx, hy, hr] = hob;
  const [fx, fy, fw, fh] = fridge;
  return (
    <svg
      viewBox={`${-WALL} ${-WALL} ${w + WALL * 2} ${h + WALL + 330}`}
      style={{ width: `${((w + WALL * 2) / WIDEST) * 100}%` }}
      role="img"
      aria-label={`Plan of a ${name === "Island" ? "kitchen with an island" : `${name.toLowerCase()} kitchen`}, ${w} by ${h} millimetres`}
      className="h-auto [&_*]:[vector-effect:non-scaling-stroke]"
    >
      {/* Walls: three sides, open towards the room in front */}
      <path d={`M${-WALL} ${h}V${-WALL}H${w + WALL}V${h}H${w}V0H0V${h}z`} className="fill-walnut" />
      <g className="fill-plaster stroke-walnut" strokeWidth="1">
        {counters.map(([x, y, cw, ch]) => <rect key={`${x}-${y}`} x={x} y={y} width={cw} height={ch} />)}
      </g>
      <g className="fill-cream stroke-walnut" strokeWidth="1">
        <rect x={fx} y={fy} width={fw} height={fh} />
        <path d={`M${fx} ${fy}l${fw} ${fh}M${fx + fw} ${fy}l${-fw} ${fh}`} />
        <g transform={`translate(${sx} ${sy}) rotate(${sr})`}>
          <rect x="-380" y="-210" width="760" height="420" rx="40" />
          <rect x="-330" y="-160" width="400" height="320" rx="50" />
          <circle cx="-130" cy="0" r="28" />
        </g>
      </g>
      <g className="fill-oxblood stroke-oxblood" transform={`translate(${hx} ${hy}) rotate(${hr})`}>
        <rect x="-370" y="-230" width="740" height="460" rx="20" />
        <g className="fill-none stroke-cream" strokeWidth="1.25">
          <circle cx="-190" cy="-90" r="85" /><circle cx="-190" cy="115" r="60" />
          <circle cx="170" cy="-105" r="60" /><circle cx="170" cy="85" r="105" />
        </g>
      </g>
      <g className="fill-none stroke-gold" strokeWidth="1.25">
        <path d={`M0 ${h + 190}H${w}M0 ${h + 110}v160M${w} ${h + 110}v160`} />
      </g>
    </svg>
  );
}
