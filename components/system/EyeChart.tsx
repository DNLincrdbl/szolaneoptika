/**
 * The house moment: an eye chart. Each row is smaller than the one above, with its
 * decimal acuity on the right, the way the chart hangs in the exam room. The rows start
 * out of focus, the lower ones more, and sharpen as the chart scrolls into view.
 */
const SCALE = [1, 0.74, 0.56, 0.44, 0.35, 0.28, 0.22, 0.18];
const ACUITY = ["0,1", "0,2", "0,3", "0,4", "0,5", "0,7", "0,8", "1,0"];

export default function EyeChart({ rows, tone = "dark", className = "" }: { rows: string[]; tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "text-paper" : "text-emerald-deep";
  const quiet = tone === "dark" ? "text-paper/35" : "text-ink/35";
  return (
    <div className={`text-[clamp(3.5rem,9vw,8.5rem)] ${className}`} role="img" aria-label={rows.join(" ")}>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[1fr_auto_1fr] items-center gap-4" aria-hidden="true">
          <span />
          <span
            className={`chart-line block text-center leading-[1.25] font-bold whitespace-nowrap ${ink}`}
            style={{ fontSize: `${SCALE[i] ?? 0.16}em`, letterSpacing: "0.16em", paddingLeft: "0.16em", ["--b" as string]: `${Math.min(i * 1.4, 7)}px` }}
          >
            {r}
          </span>
          <span className={`justify-self-end font-mono text-[11px] tabular-nums sm:text-[12px] ${quiet}`}>{ACUITY[i] ?? ""}</span>
        </div>
      ))}
    </div>
  );
}
