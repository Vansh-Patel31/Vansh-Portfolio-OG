"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Match simple numeric prefixes like "6+", "3", "100%"
    const match = value.match(/^(\d+)(.*)$/);
    if (!match || value.includes("/")) return;

    const target = parseInt(match[1], 10);
    const suffix = match[2] || "";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const duration = 1100;
            const startTime = performance.now();

            const tick = (now: number) => {
              const t = Math.min(1, (now - startTime) / duration);
              // Cubic ease-out
              const eased = 1 - Math.pow(1 - t, 3);
              const current = Math.round(eased * target);
              setDisplay(`${current}${suffix}`);
              if (t < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{display}</span>;
}
