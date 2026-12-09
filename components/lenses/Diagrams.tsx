/**
 * Lens cross-sections with their rays, drawn to scale-ish: a converging lens gathers parallel
 * light into a focus, a diverging one spreads it as if it came from a point in front of it.
 */

type Tone = "dark" | "light";

const PAL = {
  dark: { lens: "#c5a25b", fill: "rgba(197,162,91,0.12)", ray: "rgba(255,255,255,0.72)", ghost: "rgba(255,255,255,0.3)", focus: "#c5a25b", label: "rgba(255,255,255,0.55)" },
  light: { lens: "#0f3a2d", fill: "rgba(15,58,45,0.08)", ray: "rgba(14,29,23,0.7)", ghost: "rgba(14,29,23,0.28)", focus: "#0f3a2d", label: "rgba(14,29,23,0.5)" },
};

const ROWS = [-96, -48, 0, 48, 96];

export function Converging({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  const c = PAL[tone];
  const cx = 250;
  const cy = 150;
  const fx = 470;
  return (
    <svg viewBox="0 0 560 300" className={className} fill="none" aria-hidden="true">
      {ROWS.map((y) => (
        <g key={y} stroke={c.ray} strokeWidth="1.6" strokeLinecap="round">
          <path d={`M20 ${cy + y} L${cx} ${cy + y}`} />
          <path d={`M${cx} ${cy + y} L${fx} ${cy} L${fx + (fx - cx) * 0.3} ${cy - y * 0.3}`} />
        </g>
      ))}
      <path d={`M${cx} ${cy - 128} Q${cx + 44} ${cy} ${cx} ${cy + 128} Q${cx - 44} ${cy} ${cx} ${cy - 128}Z`} fill={c.fill} stroke={c.lens} strokeWidth="3" />
      <path d={`M20 ${cy} L540 ${cy}`} stroke={c.ghost} strokeWidth="1" strokeDasharray="3 6" />
      <circle cx={fx} cy={cy} r="6" fill={c.focus} />
      <text x={fx} y={cy + 30} textAnchor="middle" fontSize="15" fill={c.label} fontFamily="var(--font-sans-face), sans-serif">
        fókusz
      </text>
    </svg>
  );
}

export function Diverging({ tone = "light", className = "" }: { tone?: Tone; className?: string }) {
  const c = PAL[tone];
  const cx = 250;
  const cy = 150;
  const vx = 110; // the point the spread light seems to come from
  return (
    <svg viewBox="0 0 560 300" className={className} fill="none" aria-hidden="true">
      {ROWS.map((y) => {
        const k = (540 - cx) / (cx - vx);
        return (
          <g key={y} strokeLinecap="round">
            <path d={`M20 ${cy + y} L${cx} ${cy + y}`} stroke={c.ray} strokeWidth="1.6" />
            <path d={`M${cx} ${cy + y} L540 ${cy + y + y * k}`} stroke={c.ray} strokeWidth="1.6" />
            {y !== 0 && <path d={`M${vx} ${cy} L${cx} ${cy + y}`} stroke={c.ghost} strokeWidth="1" strokeDasharray="3 6" />}
          </g>
        );
      })}
      <path
        d={`M${cx - 26} ${cy - 128} L${cx + 26} ${cy - 128} Q${cx + 4} ${cy} ${cx + 26} ${cy + 128} L${cx - 26} ${cy + 128} Q${cx - 4} ${cy} ${cx - 26} ${cy - 128}Z`}
        fill={c.fill}
        stroke={c.lens}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d={`M20 ${cy} L540 ${cy}`} stroke={c.ghost} strokeWidth="1" strokeDasharray="3 6" />
      <circle cx={vx} cy={cy} r="6" fill={c.focus} />
    </svg>
  );
}
