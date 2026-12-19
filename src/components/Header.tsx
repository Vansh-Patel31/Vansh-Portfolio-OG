"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { profile } from "@/data/portfolio";
import Magnetic from "./Magnetic";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "experience", label: "experience", href: "#experience" },
  { id: "products", label: "projects", href: "#products" },
  { id: "freelance", label: "collaborations", href: "#freelance" },
  { id: "stats", label: "snapshot", href: "#stats" },
  { id: "recents", label: "notes", href: "#recents" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [indicator, setIndicator] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  const navGroupRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine active section based on viewport anchor line (35% down screen)
      const anchor = window.innerHeight * 0.35;
      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchor && rect.bottom > anchor) {
          current = item.id;
          break;
        }
      }
      // If near the very bottom of the page, highlight the last section
      if (
        !current &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80
      ) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const container = navGroupRef.current;
      const activeEl = activeId ? linkRefs.current[activeId] : null;
      if (!container || !activeEl) {
        setIndicator((prev) =>
          prev.visible ? { ...prev, visible: false } : prev
        );
        return;
      }
      const cRect = container.getBoundingClientRect();
      const lRect = activeEl.getBoundingClientRect();
      setIndicator({
        left: lRect.left - cRect.left,
        width: lRect.width,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeId]);

  return (
    <header
      className="topbar-shell fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={
        scrolled
          ? {
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              background:
                "linear-gradient(to bottom, var(--nav-glass-scrolled), transparent)",
            }
          : undefined
      }
    >
      <div className="shell">
        <nav className="flex h-16 items-center justify-between gap-4">
          {/* Left name — with slash hover animation */}
          <a
            href="#"
            className="nav-link font-display text-sm font-bold tracking-tight"
            style={{ color: "var(--text)" }}
          >
            <span className="nav-slash font-mono">/</span>
            <span>vansh patel</span>
          </a>

          {/* Center desktop links with sliding active section indicator */}
          <div
            ref={navGroupRef}
            className="relative hidden items-center gap-6 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  className="nav-link font-mono text-xs font-medium"
                  style={isActive ? { color: "var(--text)" } : undefined}
                >
                  <span
                    className="nav-slash"
                    style={isActive ? { color: "var(--accent)" } : undefined}
                  >
                    /
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}

            {/* Sliding glowing cyan active underline */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-0.5 h-[2px] rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                left: `${indicator.left}px`,
                width: `${indicator.width}px`,
                opacity: indicator.visible ? 1 : 0,
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 10px var(--accent)",
              }}
            />
          </div>

          {/* Right controls: Theme Toggle + GitHub + mobile menu */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />

            <Magnetic strength={0.22}>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-[11px] font-medium transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  borderColor: "var(--accent-border)",
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <span>/github</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors md:hidden"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--surface)",
                color: "var(--text-secondary)",
              }}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        {open && (
          <div
            className="mt-1 rounded-2xl border p-2 shadow-2xl backdrop-blur-xl md:hidden"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--nav-glass-scrolled)",
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-sm transition-all hover:pl-6"
                  style={{
                    color: isActive ? "var(--text)" : "var(--text-secondary)",
                    backgroundColor: isActive ? "var(--accent-soft)" : undefined,
                  }}
                >
                  <span>
                    <span style={{ color: "var(--accent)" }}>/</span>
                    {item.label}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: "var(--accent)" }}
                  />
                </a>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}
