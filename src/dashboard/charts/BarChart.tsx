interface BarChartProps {
  bars: { label: string; value: number; highlight?: boolean; secondary?: number }[];
  height?: number;
  className?: string;
  dark?: boolean;
}

function BarChart({ bars, height = 200, className = '', dark = false }: BarChartProps) {
  const W = 640;
  const H = height;
  const pad = { l: 56, r: 12, t: 14, b: 26 };
  const values = bars.map((b) => Math.max(b.value, b.secondary ?? 0));
  const max = Math.max(...values) * 1.08;
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const slot = iw / bars.length;
  const bw = slot * 0.5;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Diagram batang">
      {[0, 0.5, 1].map((t) => {
        const yy = pad.t + ih - t * ih;
        const val = t * max;
        return (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="currentColor" className="text-gray-200 dark:text-[#332E29]" strokeWidth="1" />
            <text x={pad.l - 8} y={yy + 4} textAnchor="end" fontSize="11" fill="currentColor" className="text-gray-400 dark:text-[#9CA3AF]">
              {val >= 1_000_000 ? `${(val / 1_000_000).toFixed(1)}jt` : `${Math.round(val / 1000)}rb`}
            </text>
          </g>
        );
      })}
      {bars.map((b, i) => {
        const bh = (b.value / max) * ih;
        const bx = pad.l + i * slot + (slot - bw) / 2;
        const by = pad.t + ih - bh;
        const color = b.highlight ? (dark ? '#3F6212' : '#4D7C0F') : '#F97316';
        const sec = b.secondary;
        const secH = sec ? (sec / max) * ih : 0;
        return (
          <g key={b.label}>
            <rect x={bx} y={by} width={bw} height={bh} rx="6" fill={color} opacity={0.95} />
            {sec !== undefined && (
              <rect x={bx} y={pad.t + ih - secH} width={bw} height={Math.max(2, secH)} rx="6" fill={color} opacity={0.3} />
            )}
            <text x={bx + bw / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="currentColor" className="text-gray-500 dark:text-[#A8A29E]">
              {b.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default BarChart;
