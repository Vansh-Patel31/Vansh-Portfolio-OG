"use client";

import { useEffect, useRef } from "react";
import { ArrowDownRight } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let rafId = 0;

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY;
        const clamped = Math.min(y, 900);

        if (photoRef.current) {
          const scale = 1 + clamped * 0.00012;
          photoRef.current.style.transform = `translate3d(0, ${(clamped * -0.07).toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        }
        if (titleRef.current) {
          titleRef.current.style.transform = `translate3d(0, ${(clamped * -0.22).toFixed(1)}px, 0)`;
          titleRef.current.style.opacity = `${Math.max(0, 1 - clamped / 540).toFixed(3)}`;
        }
        if (bgWordRef.current) {
          bgWordRef.current.style.transform = `translate3d(${(clamped * -0.18).toFixed(1)}px, -50%, 0)`;
        }
        if (cueRef.current) {
          cueRef.current.style.opacity = `${Math.max(0, 1 - clamped / 200).toFixed(3)}`;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="dot-grid relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pt-20 pb-8">
      {/* Drifting ambient cyan glow behind portrait */}
      <div
        className="orb-drift pointer-events-none absolute top-[18%] left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ backgroundColor: "var(--glow-1)" }}
      />

      {/* Giant cinematic parallax watermark behind portrait */}
      <div
        ref={bgWordRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-[46%] left-0 right-0 z-0 -translate-y-1/2 select-none overflow-hidden whitespace-nowrap text-center will-change-transform"
      >
        <span
          className="hero-watermark font-display text-[22vw] font-bold uppercase leading-none tracking-[-0.04em] md:text-[18vw]"
          style={{
            color: "transparent",
            WebkitTextStroke: "1.5px var(--text)",
          }}
        >
          DEVELOPER &nbsp;•&nbsp; BUILDER &nbsp;•&nbsp; CREATOR
        </span>
      </div>

      {/* Subtle left & right editorial edge labels (desktop only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-1/2 z-20 hidden -translate-y-1/2 -rotate-90 font-mono text-[10px] uppercase tracking-[0.34em] lg:block"
        style={{ color: "var(--text-faint)" }}
      >
        WEB · MOBILE · DESKTOP
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] uppercase tracking-[0.34em] lg:block"
        style={{ color: "var(--text-faint)" }}
      >
        PORTFOLIO · 2026
      </div>

      <div className="shell relative z-10 flex flex-col items-center">
        {/* Dark mode: seamless radial blend | Light mode: crisp rounded gallery card */}
        <div
          ref={photoRef}
          className="hero-enter-photo relative w-full max-w-[330px] will-change-transform sm:max-w-[340px] md:max-w-[360px]"
        >
          <div className="hero-portrait-frame relative aspect-[4/5] w-full">
            <img
              src="/Vansh-Portfolio-OG/portrait.jpg"
              alt={`Portrait of ${profile.fullName}`}
              className="hero-portrait-img h-full w-full object-cover object-top grayscale contrast-115"
            />
          </div>
        </div>

        {/* Bold editorial display name */}
        <h1
          ref={titleRef}
          className="hero-enter-title hero-title font-display relative z-20 mt-6 select-none text-center text-[11vw] font-bold uppercase leading-[0.95] tracking-[-0.04em] will-change-transform sm:mt-5 sm:text-[9.5vw] md:text-[5.8rem] lg:text-[6.8rem] md:whitespace-nowrap"
        >
          <span className="mr-[0.18em]" style={{ color: "var(--text)" }}>
            {profile.firstName}
          </span>
          <span className="name-accent">{profile.lastName}</span>
        </h1>

        {/* Minimal scroll cue */}
        <a
          ref={cueRef}
          href="#about"
          aria-label="Scroll to introduction"
          className="hero-enter-cue scroll-cue mt-6 inline-flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.28em]"
          style={{ color: "var(--text-faint)" }}
        >
          <span>Scroll</span>
          <ArrowDownRight
            className="h-3.5 w-3.5 rotate-45"
            style={{ color: "var(--accent)" }}
          />
        </a>
      </div>
    </section>
  );
}
