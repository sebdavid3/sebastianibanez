"use client";

import { useSyncExternalStore } from "react";
import { SevenSegChar } from "@/components/evangelion/seven-seg";

const noop = () => () => {};

/** Whole months from `start` (YYYY-MM-DD) to today, as years and months. */
function elapsed(start: string, now: Date) {
  const [y, m] = start.split("-").map(Number);
  const months = Math.max(0, (now.getFullYear() - y) * 12 + now.getMonth() + 1 - m);
  return { years: Math.floor(months / 12), months: months % 12 };
}

/** Years and months in a role on a seven-segment readout. Filled in on the client: the page is static. */
export function TimeInRole({ start }: { start: string }) {
  const key = useSyncExternalStore(
    noop,
    () => { const t = elapsed(start, new Date()); return `${t.years}:${t.months}`; },
    () => "",
  );
  const [years, months] = key ? key.split(":") : ["", ""];
  const readouts = [
    { unit: years === "1" ? "Year" : "Years", digits: years || " " },
    { unit: months === "1" ? "Month" : "Months", digits: months || " " },
  ];
  return (
    <div className="site-time" role="img" aria-label={key ? `${years} years and ${months} months in this role` : "Time in this role"}>
      {readouts.map(({ unit, digits }, i) => (
        <div key={i} className="site-time-unit" aria-hidden>
          <svg viewBox={`0 0 ${4 + digits.length * 64} 104`} height="72">
            <g transform="translate(8, 2) skewX(-5)">
              {[...digits].map((ch, d) => <SevenSegChar key={d} ch={ch} x={4 + d * 64} />)}
            </g>
          </svg>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
