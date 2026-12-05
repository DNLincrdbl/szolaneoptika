"use client";

import { useEffect, useState } from "react";
import { HOURS, fmtTime } from "@/lib/site";

/** Budapest wall-clock time as [weekday Monday=0, minutes from midnight]. */
export function budapestNow(): [number, number] {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Budapest", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const get = (t: string) => parts.find((x) => x.type === t)?.value ?? "";
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  return [day, Number(get("hour")) * 60 + Number(get("minute"))];
}

export function statusText(): { open: boolean; text: string } {
  const [day, now] = budapestNow();
  const today = HOURS[day].open;
  if (today && now >= today[0] && now < today[1]) return { open: true, text: `Most nyitva, ${fmtTime(today[1])}-ig` };
  for (let i = 0; i < 8; i++) {
    const d = (day + i) % 7;
    const h = HOURS[d].open;
    if (!h) continue;
    if (i === 0 && now >= h[0]) continue;
    const when = i === 0 ? "ma" : i === 1 ? "holnap" : HOURS[d].day.toLowerCase();
    return { open: false, text: `Zárva · nyitunk ${when} ${fmtTime(h[0])}-kor` };
  }
  return { open: false, text: "Zárva" };
}

/** "Open now" pill. Rendered after mount so the server and the visitor's clock never disagree. */
export default function OpenNow({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(statusText());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const base = tone === "dark" ? "border-paper/20 text-paper/85" : "border-line text-ink/75";
  return (
    <span className={`inline-flex min-h-11 items-center gap-2.5 rounded-full border px-4 text-sm ${base} ${s ? "opacity-100" : "opacity-0"} transition-opacity duration-500`}>
      <span className={`h-2 w-2 rounded-full ${s?.open ? "bg-[#6fcf97]" : "bg-gold"}`} />
      {s?.text ?? "Nyitvatartás"}
    </span>
  );
}
