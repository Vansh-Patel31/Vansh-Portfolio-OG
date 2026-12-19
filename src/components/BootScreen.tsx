"use client";

import { useEffect, useState } from "react";

export default function BootScreen() {
  const [progress, setProgress] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 900;

    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(() => setDismissed(true), 160);
      }
    }, 24);

    const handleSkip = () => setDismissed(true);
    window.addEventListener("keydown", handleSkip);
    window.addEventListener("pointerdown", handleSkip);

    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleSkip);
      window.removeEventListener("pointerdown", handleSkip);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6"
      style={{ backgroundColor: "var(--bg)" }}
      role="dialog"
      aria-label="Loading intro"
    >
      <div className="flex w-full max-w-xs flex-col items-center text-center">
        <div
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            boxShadow: "0 0 40px var(--glow-1)",
          }}
        >
          <span
            className="font-mono text-xl font-bold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            V<span style={{ color: "var(--accent)" }}>P</span>
          </span>
        </div>

        <p
          className="font-mono text-xs uppercase tracking-[0.28em]"
          style={{ color: "var(--text-muted)" }}
        >
          Vansh Patel
        </p>

        <div
          className="mt-5 h-[2px] w-full overflow-hidden rounded-full"
          style={{ backgroundColor: "var(--border)" }}
        >
          <div
            className="h-full transition-[width] duration-75 ease-out"
            style={{
              width: `${progress}%`,
              backgroundColor: "var(--accent)",
            }}
          />
        </div>

        <div
          className="mt-3 flex w-full items-center justify-between font-mono text-[11px]"
          style={{ color: "var(--text-faint)" }}
        >
          <span>initializing</span>
          <span style={{ color: "var(--accent)" }}>{progress}%</span>
        </div>
      </div>

      <span
        className="absolute bottom-8 font-mono text-[10px] uppercase tracking-[0.24em]"
        style={{ color: "var(--text-faint)" }}
      >
        tap or press any key to skip
      </span>
    </div>
  );
}
