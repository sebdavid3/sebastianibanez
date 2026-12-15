"use client";

import { useEffect, useState } from "react";

const LOGS = [
  "INITIALIZING_MAGI_PROTOCOL...",
  "LOAD_KERNEL_V2.0.26...",
  "SYNCING_EVA_UNIT_01...",
  "ACCESSING_CENTRAL_DOGMA...",
  "ESTABLISHING_NEURAL_LINK...",
  "CONNECTION_STABLE.",
];
const KEY = "booted";

/**
 * The boot log, laid over a page that is already there. It plays once per
 * session for about a second, a click or key skips it, and reduced motion or
 * disabled JavaScript never sees it.
 */
export function Boot() {
  const [line, setLine] = useState(-1);

  useEffect(() => {
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem(KEY, "1");
    let n = 0;
    const stop = () => {
      clearInterval(timer);
      removeEventListener("pointerdown", stop);
      removeEventListener("keydown", stop);
      setLine(-1);
    };
    const timer = setInterval(() => (n > LOGS.length + 1 ? stop() : setLine(n++)), 140);
    addEventListener("pointerdown", stop);
    addEventListener("keydown", stop);
    return stop;
  }, []);

  if (line < 0) return null;
  return (
    <div className="boot" aria-hidden>
      <div className="boot-box">
        <p>System_Boot_Sequence</p>
        {LOGS.slice(0, line + 1).map((l, i) => (
          <div key={l} data-last={i === Math.min(line, LOGS.length - 1) || undefined}>
            <span>[{String(i).padStart(2, "0")}]</span> {l}
          </div>
        ))}
      </div>
    </div>
  );
}
