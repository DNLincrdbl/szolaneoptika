"use client";

import { useSyncExternalStore } from "react";

const MONTHS = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];

/** Second Saturday of a month (0-based month). */
function secondSaturday(year: number, month: number) {
  const first = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sunday
  return 1 + ((6 - first + 7) % 7) + 7;
}

/** The next surgery day as "december 13.", counting today until the surgery ends at noon. */
function nextDate(): string {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Budapest" }));
  let y = now.getFullYear();
  let m = now.getMonth();
  const day = secondSaturday(y, m);
  const past = now.getDate() > day || (now.getDate() === day && now.getHours() >= 12);
  if (past) {
    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
  }
  const d = secondSaturday(y, m);
  const thisYear = y === now.getFullYear();
  return `${thisYear ? "" : `${y}. `}${MONTHS[m]} ${d}.`;
}

const noop = () => () => {};

/** Next surgery date, filled in once the page runs (the server doesn't know today's date). */
export default function NextSurgery() {
  const date = useSyncExternalStore(noop, nextDate, () => null);
  return <span className={date ? "" : "opacity-0"}>{date ?? "–"}</span>;
}
