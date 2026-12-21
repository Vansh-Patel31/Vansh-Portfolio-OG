"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Code2, Github, Globe } from "lucide-react";
import { products, profile } from "@/data/portfolio";
import Magnetic from "./Magnetic";
import ScrambleText from "./ScrambleText";
import ScrollReveal from "./ScrollReveal";

const CATEGORIES = ["All", "Web", "Mobile", "Desktop"] as const;
type Category = (typeof CATEGORIES)[number];

function matchesCategory(stack: string[], category: Category) {
  if (category === "All") return true;
  const joined = stack.join(" ").toLowerCase();
  if (category === "Web") {
    return (
      joined.includes("react") ||
      joined.includes("next") ||
      joined.includes("tailwind") ||
      joined.includes("web")
    );
  }
  if (category === "Mobile") {
    return (
      joined.includes("mobile") ||
      joined.includes("android") ||
      joined.includes("kotlin")
    );
  }
  if (category === "Desktop") {
    return (
      joined.includes("desktop") ||
      joined.includes("billing") ||
      joined.includes("inventory")
    );
  }
  return true;
}

export default function ProjectsSection() {
  const [active, setActive] = useState<Category>("All");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const filtered = products.filter((p) => matchesCategory(p.stack, active));

  useEffect(() => {
    setCurrentIdx(0);
  }, [active]);

  useEffect(() => {
    let rafId = 0;

    const updateCards = () => {
      const container = listRef.current;
      const mobile = window.innerWidth < 768;
      setIsMobile((prev) => (prev === mobile ? prev : mobile));

      if (!container || filtered.length <= 1) {
        cardRefs.current.forEach((el) => {
          if (el) {
            el.style.transform = "none";
            el.style.filter = "brightness(1)";
          }
        });
        return;
      }

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = filtered.length;
      const scrollable = Math.max(1, container.offsetHeight - vh);
      const scrollProgress = Math.min(
        total - 1,
        Math.max(0, (-rect.top / scrollable) * (total - 1))
      );

      const nearest = Math.round(scrollProgress);
      setCurrentIdx((prev) => (prev === nearest ? prev : nearest));

      const scaleStep = mobile ? 0.04 : 0.05;
      const brightnessStep = mobile ? 0.18 : 0.22;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const cardsAbove = Math.max(0, scrollProgress - i);
        const scale = Math.max(0.84, 1 - cardsAbove * scaleStep);
        const brightness = Math.max(0.45, 1 - cardsAbove * brightnessStep);

        el.style.transform =
          cardsAbove > 0.001 ? `scale(${scale.toFixed(4)})` : "none";
        el.style.filter =
          cardsAbove > 0.001
            ? `brightness(${brightness.toFixed(4)})`
            : "brightness(1)";
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateCards);
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [filtered.length, active]);

  return (
    <section
      id="products"
      className="scroll-mt-20 border-t py-24 md:py-32"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="shell">
        <ScrollReveal>
          <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <ScrambleText
                  text="02 / PROJECTS"
                  className="font-mono text-xs tracking-[0.2em]"
                  style={{ color: "var(--accent)" }}
                />
                <span
                  className="rounded-full border px-2 py-0.5 font-mono text-[10px]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--chip-bg)",
                    color: "var(--text-faint)",
                  }}
                >
                  0{Math.min(currentIdx + 1, filtered.length)} / 0{filtered.length}
                </span>
              </div>
              <h2
                className="font-display text-3xl font-bold tracking-tight md:text-5xl"
                style={{ color: "var(--text)" }}
              >
                Selected Builds
              </h2>
              <p
                className="mt-3 max-w-xl text-sm md:text-base"
                style={{ color: "var(--text-muted)" }}
              >
                Real repositories from my GitHub ({profile.githubUsername}) across web, mobile, and desktop.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = active === cat;
                return (
                  <Magnetic key={cat} strength={0.18}>
                    <button
                      type="button"
                      onClick={() => setActive(cat)}
                      className="rounded-full border px-4 py-1.5 font-mono text-xs transition-all"
                      style={
                        isActive
                          ? {
                              backgroundColor: "var(--accent)",
                              borderColor: "var(--accent)",
                              color: "var(--accent-fg)",
                              fontWeight: 600,
                            }
                          : {
                              backgroundColor: "var(--surface)",
                              borderColor: "var(--border)",
                              color: "var(--text-muted)",
                            }
                      }
                    >
                      {cat}
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Sticky stacking deck container — enabled on BOTH mobile & desktop */}
        <div ref={listRef} className="flex flex-col">
          {filtered.map((product, idx) => (
            <div
              key={product.name}
              className="sticky top-0 flex h-svh items-center"
            >
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="relative w-full origin-top will-change-transform"
                style={{
                  top: `${idx * (isMobile ? 0.85 : 1.25)}rem`,
                }}
              >
                <article
                  data-cursor="hover"
                  className="group grid overflow-hidden rounded-2xl border shadow-2xl transition-colors duration-300 md:h-[min(34rem,78svh)] md:grid-cols-2"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  {/* Visual preview panel */}
                  <div
                    className="relative flex min-h-[160px] flex-col justify-between overflow-hidden border-b p-6 sm:min-h-[190px] md:min-h-0 md:border-b-0 md:border-r md:p-10"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface-alt)",
                    }}
                  >
                    {/* Subtle hover glow corner */}
                    <div
                      className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                      style={{ backgroundColor: "var(--glow-1)" }}
                    />

                    <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest">
                      <span
                        className="rounded px-2.5 py-1"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                        }}
                      >
                        {product.tag}
                      </span>
                      <span style={{ color: "var(--text-faint)" }}>
                        {product.accent}
                      </span>
                    </div>

                    <div className="relative z-10 my-5 md:my-8">
                      {"image" in product && product.image ? (
                        <div
                          className="overflow-hidden rounded-xl border shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor:
                              "imageFit" in product && product.imageFit === "contain"
                                ? "#111111"
                                : undefined,
                          }}
                        >
                          <img
                            src={product.image as string}
                            alt={`${product.name} preview`}
                            className={`aspect-[16/10] w-full ${
                              "imageFit" in product && product.imageFit === "contain"
                                ? "object-contain p-4"
                                : "object-cover object-top"
                            }`}
                          />
                        </div>
                      ) : (
                        <>
                          <p
                            className="font-mono text-xs"
                            style={{ color: "var(--text-faint)" }}
                          >
                            github.com/{profile.githubUsername}/
                          </p>
                          <p
                            className="font-display mt-1 text-2xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl md:text-5xl"
                            style={{ color: "var(--text)" }}
                          >
                            {product.name}
                          </p>
                        </>
                      )}
                    </div>

                    <div
                      className="relative z-10 flex items-center gap-2 font-mono text-[11px]"
                      style={{ color: "var(--text-faint)" }}
                    >
                      <Code2
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--accent)" }}
                      />
                      <span>Active Repository</span>
                    </div>
                  </div>

                  {/* Details panel */}
                  <div className="flex flex-col justify-between p-6 md:p-10">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3
                            className="font-display text-xl font-bold tracking-tight sm:text-2xl md:text-3xl"
                            style={{ color: "var(--text)" }}
                          >
                            {product.name}
                          </h3>
                          <p
                            className="mt-1 font-mono text-xs md:mt-1.5"
                            style={{ color: "var(--accent)" }}
                          >
                            {product.subtitle}
                          </p>
                        </div>
                        <a
                          href={product.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${product.name} on GitHub`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:rotate-12"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--chip-bg)",
                            color: "var(--text-muted)",
                          }}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>

                      <p
                        className="mt-3.5 text-sm leading-relaxed md:mt-5 md:text-base"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {product.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 md:mt-6 md:gap-2">
                        {product.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border px-2 py-0.5 font-mono text-[10px] md:px-2.5 md:py-1 md:text-[11px]"
                            style={{
                              borderColor: "var(--border)",
                              backgroundColor: "var(--chip-bg)",
                              color: "var(--text-secondary)",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 md:mt-8 md:gap-3">
                      <Magnetic strength={0.2}>
                        <a
                          href={product.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 md:py-2.5"
                          style={{
                            backgroundColor: "var(--accent)",
                            color: "var(--accent-fg)",
                          }}
                        >
                          <Globe className="h-3.5 w-3.5" />
                          Explore
                        </a>
                      </Magnetic>
                      <Magnetic strength={0.2}>
                        <a
                          href={product.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-medium transition-opacity hover:opacity-85 md:py-2.5"
                          style={{
                            borderColor: "var(--border-strong)",
                            backgroundColor: "var(--chip-bg)",
                            color: "var(--text-secondary)",
                          }}
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source
                        </a>
                      </Magnetic>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
