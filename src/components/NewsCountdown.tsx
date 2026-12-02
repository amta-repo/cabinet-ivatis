import { useEffect, useState } from "react";

export const DEADLINE = new Date("2026-12-30T23:59:59+01:00").getTime();

function diff() {
  const ms = Math.max(0, DEADLINE - Date.now());
  return {
    d: Math.floor(ms / 86400000),
    h: Math.floor((ms / 3600000) % 24),
    m: Math.floor((ms / 60000) % 60),
    s: Math.floor((ms / 1000) % 60),
  };
}

export function NewsCountdown({ size = "md" }: { size?: "sm" | "md" }) {
  const [t, setT] = useState(diff);
  useEffect(() => {
    const id = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(id);
  }, []);
  const units: [number, string][] = [[t.d, "Jours"], [t.h, "Heures"], [t.m, "Min"], [t.s, "Sec"]];
  const sm = size === "sm";
  return (
    <div className="flex items-center gap-1 sm:gap-1.5" aria-label="Compte à rebours pré-inscription">
      {units.map(([v, l], i) => (
        <div key={l} className="flex items-center gap-1 sm:gap-1.5">
          <div className={`flex flex-col items-center rounded-md border border-primary/40 bg-foreground shadow-[0_0_14px_hsl(var(--primary)/0.35)] ${sm ? "px-1.5 py-0.5" : "px-2 sm:px-3 py-1.5"}`}>
            <span className={`font-mono font-bold tabular-nums text-primary [text-shadow:0_0_8px_hsl(var(--primary)/0.8)] leading-none ${sm ? "text-sm" : "text-xl sm:text-3xl"}`}>
              {String(v).padStart(2, "0")}
            </span>
            {!sm && <span className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-widest text-background/60">{l}</span>}
          </div>
          {i < 3 && <span className={`font-mono font-bold text-primary animate-pulse ${sm ? "text-sm" : "text-xl sm:text-2xl"}`}>:</span>}
        </div>
      ))}
    </div>
  );
}
