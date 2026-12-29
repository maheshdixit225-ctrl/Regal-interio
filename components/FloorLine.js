// The gold line at the angle of the light in the logo. At most twice on a page; the hero's light edge counts as one.
export default function FloorLine({ from = "bg-plaster", to = "bg-oxblood" }) {
  return (
    <div aria-hidden="true" className={`relative -mb-px h-[9vw] ${from}`}>
      <div className={`absolute inset-0 ${to} [clip-path:polygon(0_100%,100%_0,100%_100%)]`} />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <line x1="0" y1="100" x2="100" y2="0" vectorEffect="non-scaling-stroke" className="stroke-gold" strokeWidth="2" />
      </svg>
    </div>
  );
}
