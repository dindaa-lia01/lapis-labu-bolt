interface RegressionChartProps {
  points: { label: string; price: number }[];
  className?: string;
}

function RegressionChart({ points, className = '' }: RegressionChartProps) {
  const W = 560;
  const H = 240;
  const pad = { l: 60, r: 16, t: 16, b: 30 };
  const prices = points.map((p) => p.price);
  const min = 26_000;
  const max = 34_000;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const x = (i: number) => pad.l + (i / (points.length - 1)) * iw;
  const y = (v: number) => pad.t + ih - ((v - min) / (max - min)) * ih;

  // linear regression
  const n = points.length;
  const sx = points.reduce((a, _, i) => a + i, 0);
  const sy = points.reduce((a, p) => a + p.price, 0);
  const sxy = points.reduce((a, p, i) => a + i * p.price, 0);
  const sxx = points.reduce((a, _, i) => a + i * i, 0);
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  const intercept = (sy - slope * sx) / n;
  const yAt = (i: number) => y(slope * i + intercept);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Regresi linier harga bahan baku">
      {[0, 0.5, 1].map((t) => {
        const yy = pad.t + ih - t * ih;
        const val = min + t * (max - min);
        return (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="currentColor" className="text-gray-200 dark:text-[#332E29]" strokeWidth="1" />
            <text x={pad.l - 8} y={yy + 4} textAnchor="end" fontSize="11" fill="currentColor" className="text-gray-400 dark:text-[#9CA3AF]">
              {Math.round(val / 1000)}rb
            </text>
          </g>
        );
      })}
      <line x1={x(0)} y1={yAt(0)} x2={x(n - 1)} y2={yAt(n - 1)} stroke="#DC2626" strokeWidth="2.5" strokeDasharray="6 4" strokeLinecap="round" />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.price)} r="5" fill="#F97316" />
          <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="currentColor" className="text-gray-500 dark:text-[#A8A29E]">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default RegressionChart;
