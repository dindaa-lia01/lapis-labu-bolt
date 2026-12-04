interface LineChartProps {
  points: { label: string; value: number }[];
  height?: number;
  color?: string;
  className?: string;
  showAxis?: boolean;
}

function LineChart({ points, height = 200, color = '#F97316', className = '', showAxis = true }: LineChartProps) {
  const W = 640;
  const H = height;
  const pad = { l: showAxis ? 56 : 8, r: 12, t: 12, b: showAxis ? 26 : 8 };
  const values = points.map((p) => p.value);
  const min = Math.min(...values) * 0.92;
  const max = Math.max(...values) * 1.05;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (i / Math.max(1, points.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min || 1)) * ih;
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${(pad.t + ih)} L${pad.l},${pad.t + ih} Z`;
  const gid = `grad-${color.replace('#', '')}-${height}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Garis tren">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showAxis &&
        [0, 0.5, 1].map((t) => {
          const yy = pad.t + ih - t * ih;
          const val = min + t * (max - min);
          return (
            <g key={t}>
              <line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="currentColor" className="text-gray-200 dark:text-[#332E29]" strokeWidth="1" />
              <text x={pad.l - 8} y={yy + 4} textAnchor="end" fontSize="11" fill="currentColor" className="text-gray-400 dark:text-[#9CA3AF]">
                {val >= 1_000_000 ? `${(val / 1_000_000).toFixed(1)}jt` : `${Math.round(val / 1000)}rb`}
              </text>
            </g>
          );
        })}
      <path d={area} fill={`url(#${gid})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r="3.5" fill="white" stroke={color} strokeWidth="2" className="[fill:#fff] dark:[fill:#1F1C18]" />
          {showAxis && (
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="currentColor" className="text-gray-500 dark:text-[#A8A29E]">
              {p.label}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}

export default LineChart;
