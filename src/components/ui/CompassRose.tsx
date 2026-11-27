type CompassRoseProps = {
  className?: string;
};

const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);
const LABELS = [
  { text: "N", angle: 0 },
  { text: "L", angle: 90 },
  { text: "S", angle: 180 },
  { text: "O", angle: 270 },
];

/** Rosa dos ventos em traço fino. Cores herdadas via currentColor / variáveis CSS. */
export function CompassRose({ className }: CompassRoseProps) {
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true" fill="none">
      {/* anéis */}
      <circle r="190" stroke="currentColor" strokeWidth="0.75" />
      <circle r="182" stroke="currentColor" strokeWidth="0.5" />
      <circle r="140" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1 5" />
      <circle r="60" stroke="currentColor" strokeWidth="0.5" />

      {/* marcações de grau */}
      {TICKS.map((deg) => (
        <line
          key={deg}
          x1="0"
          y1={-182}
          x2="0"
          y2={deg % 45 === 0 ? -166 : deg % 15 === 0 ? -172 : -177}
          stroke="currentColor"
          strokeWidth={deg % 45 === 0 ? 1 : 0.5}
          transform={`rotate(${deg})`}
        />
      ))}

      {/* pontas intercardeais */}
      {[45, 135, 225, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path d="M0 -110 L12 0 L0 0 Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="0.5" />
          <path d="M0 -110 L-12 0 L0 0 Z" stroke="currentColor" strokeWidth="0.5" />
        </g>
      ))}

      {/* pontas cardeais */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d="M0 -160 L18 0 L0 0 Z"
            fill={deg === 0 ? "var(--sunset, currentColor)" : "currentColor"}
            fillOpacity={deg === 0 ? 0.9 : 0.35}
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <path d="M0 -160 L-18 0 L0 0 Z" stroke="currentColor" strokeWidth="0.6" />
        </g>
      ))}

      <circle r="4" fill="currentColor" />

      {/* letras */}
      {LABELS.map(({ text, angle }) => {
        const rad = ((angle - 90) * Math.PI) / 180;
        return (
          <text
            key={text}
            x={Math.cos(rad) * 152}
            y={Math.sin(rad) * 152}
            textAnchor="middle"
            dominantBaseline="central"
            fill="currentColor"
            stroke="none"
            fontSize="14"
            letterSpacing="1"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            {text}
          </text>
        );
      })}
    </svg>
  );
}
