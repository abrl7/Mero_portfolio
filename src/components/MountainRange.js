/** Original line drawing of the Annapurna range with Machhapuchhre's fishtail peak. */
export default function MountainRange({ className = "" }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true" className={`block w-full ${className}`}>
      <path
        d="M0 210 L90 170 L160 188 L250 120 L320 150 L400 96 L470 140 L540 110 L600 40 L622 70 L640 30 L700 120 L780 88 L860 140 L940 100 L1020 150 L1100 118 L1200 170 L1200 260 L0 260Z"
        fill="var(--surface)"
        stroke="var(--line)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 236 L120 200 L220 222 L330 184 L430 214 L560 178 L680 216 L800 190 L920 222 L1040 196 L1200 226 L1200 260 L0 260Z"
        fill="var(--bg)"
        stroke="var(--line)"
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
      <path
        className="draw"
        d="M585 62 L600 40 L622 70 L640 30 L660 64"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
