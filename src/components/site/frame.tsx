"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const bogota = new Intl.DateTimeFormat("en-GB", { timeZone: "America/Bogota", timeStyle: "medium" });
const everySecond = (tick: () => void) => {
  const t = setInterval(tick, 1000);
  return () => clearInterval(t);
};

/** Local time in Barranquilla. Empty on the server, so the static page never shows a stale hour. */
function Clock() {
  const time = useSyncExternalStore(everySecond, () => bogota.format(new Date()), () => "");
  return <span className="hud-time">T: <time>{time || "--:--:--"}</time></span>;
}

/** The terminal frame: status bar, side rail and corner brackets around the whole page. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="hud">
      <header className="hud-bar">
        <span className="hud-sync"><i aria-hidden />SYNC</span>
        <span className="hud-protocol" aria-hidden>PROTOCOL: SEBDAVID3_OS</span>
        <nav aria-label="Sections">
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <span className="hud-loc" aria-hidden>LOC: 10.9833° N, 74.8019° W</span>
        <Clock />
      </header>
      <div className="hud-body">
        <aside className="hud-rail" aria-hidden>
          <span>EVA-2003</span>
          <div><i /><i /><i /></div>
        </aside>
        <div className="hud-main">{children}</div>
      </div>
    </div>
  );
}
