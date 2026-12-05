"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { budapestNow } from "./OpenNow";

const noop = () => () => {};

/** One line of the hours table; the current day is marked once the page knows the date. */
export default function TodayRow({ index, children }: { index: number; children: ReactNode }) {
  // the server does not know the visitor's day, so nothing is marked until the page runs
  const today = useSyncExternalStore(noop, () => budapestNow()[0] === index, () => false);
  return (
    <div className={`flex justify-between py-2.5 text-[15px] transition-colors ${today ? "font-medium text-emerald" : "text-ink/75"}`}>
      {children}
    </div>
  );
}
