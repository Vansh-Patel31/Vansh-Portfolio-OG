"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Enable only on fine-pointer desktop devices
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let hovering = false;
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
        if (glowRef.current) glowRef.current.style.opacity = "1";
      }

      const target = e.target as HTMLElement | null;
      hovering = !!target?.closest("a, button, [data-cursor='hover']");

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${hovering ? 0.5 : 1})`;
      }
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(520px circle at ${mouseX}px ${mouseY}px, var(--spotlight-color), transparent 65%)`;
      }
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
      if (glowRef.current) glowRef.current.style.opacity = "0";
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.55 : 1})`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle viewport-wide ambient spotlight following cursor */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed inset-0 z-10 opacity-0 transition-opacity duration-500"
      />
      {/* Crisp inner cursor dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[95] h-2 w-2 rounded-full opacity-0 transition-[opacity,transform] duration-150"
        style={{
          backgroundColor: "var(--accent)",
          boxShadow: "0 0 12px var(--accent)",
        }}
      />
      {/* Smooth spring-lagging outer ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[94] h-9 w-9 rounded-full border opacity-0 transition-opacity duration-300"
        style={{
          borderColor: "var(--accent-border)",
          willChange: "transform",
        }}
      />
    </>
  );
}
