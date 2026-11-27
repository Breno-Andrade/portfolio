/** Curvas batimétricas decorativas (fundo do topo da página). */
export function Contours({ className }: { className?: string }) {
  const paths = Array.from({ length: 9 }, (_, i) => {
    const o = i * 34;
    return `M ${-50 + o * 0.3} ${120 + o} C ${200 + o * 0.5} ${40 + o}, ${380 - o * 0.2} ${260 + o * 0.8}, ${620 + o * 0.1} ${150 + o * 0.6} S ${980 - o * 0.3} ${80 + o * 1.1}, 1150 ${200 + o * 0.7}`;
  });

  return (
    <svg viewBox="0 0 1100 700" className={className} aria-hidden="true" fill="none">
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeWidth={i % 3 === 0 ? 1.2 : 0.6} />
      ))}
    </svg>
  );
}
