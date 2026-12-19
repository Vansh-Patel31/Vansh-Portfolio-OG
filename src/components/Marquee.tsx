"use client";

const ROW_A = [
  "NEXT.JS",
  "TYPESCRIPT",
  "REACT",
  "ANDROID",
  "FULL-STACK",
  "DESKTOP POS",
  "NODE.JS",
  "TAILWIND CSS",
];

const ROW_B = [
  "FLICK-A-VERSE",
  "BLOODSYNC",
  "MOBILE UI",
  "REST APIS",
  "CLEAN CODE",
  "SYSTEM DESIGN",
  "UI / UX",
  "OPEN SOURCE",
];

function Track({
  items,
  reverse = false,
  outline = false,
}: {
  items: string[];
  reverse?: boolean;
  outline?: boolean;
}) {
  const repeated = [...items, ...items, ...items, ...items];
  return (
    <div className={reverse ? "marquee-track-right" : "marquee-track-left"}>
      {repeated.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-flex items-center gap-6 px-4 font-display text-2xl font-bold uppercase tracking-tight md:gap-10 md:px-6 md:text-4xl"
          style={
            outline
              ? {
                  color: "transparent",
                  WebkitTextStroke: "1.2px var(--border-strong)",
                }
              : { color: "var(--text)" }
          }
        >
          <span>{word}</span>
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee-container relative overflow-hidden border-y py-8 md:py-10"
      style={{
        borderColor: "var(--border-subtle)",
        backgroundColor: "var(--bg-elevated)",
      }}
    >
      {/* Left/Right fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 md:w-36"
        style={{
          background: "linear-gradient(to right, var(--bg-elevated), transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 md:w-36"
        style={{
          background: "linear-gradient(to left, var(--bg-elevated), transparent)",
        }}
      />

      <div className="space-y-4">
        <Track items={ROW_A} />
        <Track items={ROW_B} reverse outline />
      </div>
    </div>
  );
}
