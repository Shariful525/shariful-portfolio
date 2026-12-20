"use client";

import { useEffect, useRef } from "react";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live Dhaka time. Writes to the DOM directly; no React re-renders per tick. */
export function LocalClock() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tick = () => {
      el.textContent = formatter.format(new Date()).replace(/:/g, " : ");
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span ref={ref} className="tabular-nums" suppressHydrationWarning>
      -- : -- : --
    </span>
  );
}
