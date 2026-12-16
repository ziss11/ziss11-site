// Radar chart of stack focus. Drawn and animated with SVG + CSS only.

const AXES = [
  { label: 'Mobile', value: 94 },
  { label: 'Web', value: 85 },
  { label: 'Backend', value: 80 },
  { label: 'Testing', value: 78 },
  { label: 'CI/CD', value: 75 },
  { label: 'Arch', value: 92 },
];

const CX = 150;
const CY = 132;
const R = 92;
const RINGS = [0.25, 0.5, 0.75, 1];

const angle = (i: number) => (-90 + (360 / AXES.length) * i) * (Math.PI / 180);

// rounded so server and client render identical attribute strings
const point = (i: number, radius: number): [number, number] => [
  Math.round((CX + radius * Math.cos(angle(i))) * 100) / 100,
  Math.round((CY + radius * Math.sin(angle(i))) * 100) / 100,
];

const polygon = (scale: (i: number) => number) =>
  AXES.map((_, i) => point(i, scale(i)).join(',')).join(' ');

export default function TechRadar() {
  const data = polygon((i) => (AXES[i].value / 100) * R);
  const [sweepX, sweepY] = point(1, R);

  return (
    <svg
      viewBox='0 0 300 264'
      role='img'
      aria-label={`Proficiency radar across ${AXES.map((a) => a.label).join(', ')}`}
    >
      {RINGS.map((ring) => (
        <polygon
          key={ring}
          points={polygon(() => ring * R)}
          fill='none'
          stroke='var(--line-2)'
          strokeDasharray={ring < 1 ? '3 4' : undefined}
        />
      ))}
      {AXES.map((ax, i) => {
        const [x, y] = point(i, R);
        return <line key={ax.label} x1={CX} y1={CY} x2={x} y2={y} stroke='var(--line)' />;
      })}

      <g className='radar-sweep'>
        <path
          d={`M ${CX} ${CY} L ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${sweepX} ${sweepY} Z`}
          fill='var(--accent)'
          opacity={0.1}
        />
        <line x1={CX} y1={CY} x2={CX} y2={CY - R} stroke='var(--accent)' opacity={0.7} />
      </g>

      <polygon className='radar-shape' points={data} fill='var(--accent)' fillOpacity={0.18} />
      <polygon
        className='radar-outline'
        pathLength={1}
        points={data}
        fill='none'
        stroke='var(--accent)'
        strokeWidth={2}
        strokeLinejoin='round'
      />

      {AXES.map((ax, i) => {
        const [x, y] = point(i, (ax.value / 100) * R);
        return (
          <circle
            key={ax.label}
            className='radar-dot'
            style={{ '--i': i } as React.CSSProperties}
            cx={x}
            cy={y}
            r={3.5}
            fill='var(--sheet)'
            stroke='var(--accent)'
            strokeWidth={2}
          />
        );
      })}

      {AXES.map((ax, i) => {
        const [x, y] = point(i, R + 16);
        const cos = Math.cos(angle(i));
        return (
          <text
            key={ax.label}
            x={x}
            y={y}
            textAnchor={Math.abs(cos) < 0.3 ? 'middle' : cos > 0 ? 'start' : 'end'}
            dominantBaseline='middle'
            fontFamily='var(--font-mono)'
            fontSize={11}
            fill='var(--soft)'
          >
            {ax.label}
          </text>
        );
      })}
    </svg>
  );
}
