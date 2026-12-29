// Front view of a kitchen wall at 1 unit = 1 mm. The floor is y = 2700 and the ceiling y = 0.
const DIMS = [[0, 520], [520, 1240], [1240, 1840], [1840, 2700]];

export default function KitchenHeights() {
  return (
    <svg viewBox="-20 -20 3900 2900" role="img" className="h-auto w-full [&_*]:[vector-effect:non-scaling-stroke]"
      aria-label="Front view of a kitchen wall with heights marked: loft 520, wall units 720, clear space 600 and counter 860 millimetres">
      <g className="fill-cream stroke-walnut" strokeWidth="1.25">
        <path d="M0 0H3000V520H0zM750 0V520M1500 0V520M2250 0V520" />
        <path d="M0 520H1050V1240H0zM525 520V1240M1950 520H3000V1240H1950zM2475 520V1240" />
        <path d="M1380 520H1620V960L1950 1140V1210H1050V1140L1380 960z" />
      </g>
      {/* Light under the wall units */}
      <path d="M30 1252H1020M1980 1252H2970" className="stroke-gold" strokeWidth="3" />
      <rect x="0" y="1840" width="3000" height="50" className="fill-walnut" />
      <g className="fill-oxblood stroke-cream" strokeWidth="1.25">
        <path d="M0 1890H3000V2600H0z" />
        <path d="M600 1890V2600M1050 1890V2600M1950 1890V2600M2475 1890V2600M1050 2060H1950M1050 2300H1950M600 2040H1050M600 2180H1050M600 2390H1050" />
      </g>
      <path d="M1380 1975H1620M1380 2130H1620M1380 2370H1620M750 1965H900M750 2110H900M750 2250H900M750 2460H900M530 2150V2330M2410 2150V2330M2540 2150V2330" className="stroke-gold" strokeWidth="3" />
      <rect x="60" y="2600" width="2880" height="100" className="fill-walnut" />
      {/* Hob with a kadhai, and a tap */}
      <g className="fill-none stroke-walnut" strokeWidth="2">
        <path d="M1120 1826H1880M1230 1700H1610M1260 1700C1280 1800 1560 1800 1580 1700M2620 1840V1560C2620 1480 2780 1480 2780 1570" />
      </g>
      <path d="M-20 2700H3860" className="stroke-walnut" strokeWidth="2" />
      <g className="fill-none stroke-oxblood" strokeWidth="1.25">
        {DIMS.map(([a, b]) => <path key={a} d={`M3160 ${a}V${b}M3110 ${a}H3210M3110 ${b}H3210`} />)}
      </g>
      <g className="fill-walnut text-[180px] lg:text-[125px]">
        {DIMS.map(([a, b]) => <text key={a} x="3250" y={(a + b) / 2 + 50}>{b - a}</text>)}
        <text x="3250" y="2860" className="text-[150px] lg:text-[105px]">mm</text>
      </g>
    </svg>
  );
}
