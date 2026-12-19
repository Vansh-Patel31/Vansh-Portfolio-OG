import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Play,
  Twitter,
  Youtube,
} from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import BootScreen from "@/components/BootScreen";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import Magnetic from "@/components/Magnetic";
import Marquee from "@/components/Marquee";
import ProjectsSection from "@/components/ProjectsSection";
import ScrambleText from "@/components/ScrambleText";
import ScrollProgress from "@/components/ScrollProgress";
import ScrollReveal from "@/components/ScrollReveal";
import SmoothScroll from "@/components/SmoothScroll";
import SpotlightCard from "@/components/SpotlightCard";
import {
  experience,
  freelance,
  profile,
  recents,
  stats,
} from "@/data/portfolio";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "GitHub":
      return <Github className="h-4 w-4" />;
    case "LinkedIn":
      return <Linkedin className="h-4 w-4" />;
    case "X":
      return <Twitter className="h-4 w-4" />;
    case "YouTube":
      return <Youtube className="h-4 w-4" />;
    case "Instagram":
      return <Instagram className="h-4 w-4" />;
    default:
      return <Mail className="h-4 w-4" />;
  }
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: { label: string; href: string };
}) {
  return (
    <ScrollReveal>
      <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
        <div>
          <p className="mb-3">
            <ScrambleText
              text={eyebrow}
              className="font-mono text-xs tracking-[0.2em]"
              style={{ color: "var(--accent)" }}
            />
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight md:text-5xl"
            style={{ color: "var(--text)" }}
          >
            {title}
          </h2>
          <p
            className="mt-3 max-w-xl text-sm md:text-base"
            style={{ color: "var(--text-muted)" }}
          >
            {subtitle}
          </p>
        </div>
        {action && (
          <Magnetic strength={0.2}>
            <a
              href={action.href}
              target={action.href.startsWith("http") ? "_blank" : undefined}
              rel={action.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex w-fit items-center gap-1.5 font-mono text-xs transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              {action.label}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
        )}
      </div>
    </ScrollReveal>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="film-grain" aria-hidden="true" />
      <SmoothScroll />
      <ScrollProgress />
      <BootScreen />
      <Header />

      <main className="relative z-20">
        {/* HERO — Minimal Centered Name + Photo with Parallax & Light Sweep */}
        <HeroSection />

        {/* INTRO — Reveals smoothly below the photo as you scroll */}
        <section
          id="about"
          className="border-t py-20 md:py-28"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="shell">
            <ScrollReveal>
              <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <h2
                  className="font-display text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl"
                  style={{ color: "var(--text)" }}
                >
                  {profile.role}
                </h2>

                <p
                  className="mt-4 max-w-xl text-sm leading-relaxed md:text-base"
                  style={{ color: "var(--text-muted)" }}
                >
                  Crafting sharp, responsive interfaces and reliable software across web, mobile, and desktop — built cleanly from idea to deployment.
                </p>

                {/* Magnetic CTA buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <Magnetic strength={0.22}>
                    <a
                      href="#products"
                      className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold uppercase tracking-wider transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                    >
                      Explore Projects
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.22}>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-opacity hover:opacity-85"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--surface)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Github className="h-4 w-4" />
                      @{profile.githubUsername}
                    </a>
                  </Magnetic>
                </div>

                {/* Magnetic social icons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
                  {profile.socials.map((s) => (
                    <Magnetic key={s.name} strength={0.3}>
                      <a
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                        aria-label={s.name}
                        title={s.name}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border transition-opacity hover:opacity-80"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--surface)",
                          color: "var(--text-muted)",
                        }}
                      >
                        <SocialIcon name={s.name} />
                      </a>
                    </Magnetic>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* DUAL-ROW KINETIC MARQUEE */}
        <Marquee />

        {/* EXPERIENCE — 3D Tilt Spotlight Cards */}
        <section
          id="experience"
          className="py-24"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="shell">
            <SectionHeader
              eyebrow="01 / EXPERIENCE"
              title="Where I've Built"
              subtitle="Roles, internships, and independent product work."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {experience.map((item, idx) => (
                <ScrollReveal key={item.hash} delay={idx * 120}>
                  <SpotlightCard
                    className="h-full rounded-2xl border p-7 md:p-8"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <span
                        className="font-mono text-2xl font-bold"
                        style={{ color: "var(--accent)" }}
                      >
                        0{idx + 1}
                      </span>
                      {item.period && (
                        <span
                          className="rounded-full border px-3 py-1 font-mono text-[11px]"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--chip-bg)",
                            color: "var(--text-muted)",
                          }}
                        >
                          {item.period}
                        </span>
                      )}
                    </div>
                    <h3
                      className="font-display text-xl font-bold md:text-2xl"
                      style={{ color: "var(--text)" }}
                    >
                      {item.role}
                    </h3>
                    <p
                      className="mt-1 font-mono text-xs"
                      style={{ color: "var(--accent)" }}
                    >
                      {item.company}
                    </p>
                    <p
                      className="mt-4 text-sm leading-relaxed"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {item.summary}
                    </p>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS — Sticky Stacking Card Deck + Active Index + Filter Tabs */}
        <ProjectsSection />

        {/* COLLABORATIONS / FREELANCE — 3D Tilt Spotlight Cards */}
        <section
          id="freelance"
          className="border-t py-24"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="shell">
            <SectionHeader
              eyebrow="03 / COLLABORATIONS"
              title="Featured Work"
              subtitle="Delivered projects and mobile companion builds."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {freelance.map((item, idx) => (
                <ScrollReveal key={item.title} delay={idx * 120}>
                  <SpotlightCard
                    className="flex h-full flex-col justify-between rounded-2xl border p-7 md:p-8"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-[11px] uppercase tracking-wider"
                            style={{ color: "var(--accent)" }}
                          >
                            {item.category}
                          </span>
                          <a
                            href={item.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs transition-opacity hover:opacity-75"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            View
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <h3
                          className="font-display mt-3 text-xl font-bold"
                          style={{ color: "var(--text)" }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="mt-2 text-sm leading-relaxed"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {item.description}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border px-2 py-0.5 font-mono text-[11px]"
                              style={{
                                borderColor: "var(--border)",
                                backgroundColor: "var(--chip-bg)",
                                color: "var(--text-muted)",
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <blockquote
                        className="mt-6 border-t pt-5"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <p
                          className="text-sm italic"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          &ldquo;{item.quote}&rdquo;
                        </p>
                        <footer
                          className="mt-2 font-mono text-xs"
                          style={{ color: "var(--text-faint)" }}
                        >
                          — {item.author}, {item.role}
                        </footer>
                      </blockquote>
                    </div>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* SNAPSHOT / STATS — Animated Counting Numbers + 3D Tilt */}
        <section
          id="stats"
          className="border-t py-24"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="shell">
            <SectionHeader
              eyebrow="04 / SNAPSHOT"
              title="By the Numbers"
              subtitle="Highlights from my code, platforms, and workflow."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, idx) => (
                <ScrollReveal key={stat.label} delay={idx * 80}>
                  <SpotlightCard
                    className="h-full rounded-2xl border p-6"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    <a
                      href={stat.href}
                      target={stat.href.startsWith("http") ? "_blank" : undefined}
                      rel={stat.href.startsWith("http") ? "noreferrer" : undefined}
                      className="group block h-full"
                    >
                      <p
                        className="font-display text-4xl font-bold tracking-tight md:text-5xl"
                        style={{ color: "var(--text)" }}
                      >
                        <AnimatedCounter value={stat.value} />
                      </p>
                      <p
                        className="mt-3 text-sm font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {stat.label}
                      </p>
                      <p
                        className="mt-1 flex items-center gap-1 font-mono text-xs"
                        style={{ color: "var(--accent)" }}
                      >
                        {stat.sub}
                        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </p>
                    </a>
                  </SpotlightCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* NOTES & DEMOS */}
        <section
          id="recents"
          className="border-t py-24"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          <div className="shell">
            <SectionHeader
              eyebrow="05 / NOTES & DEMOS"
              title="Writing & Walkthroughs"
              subtitle="Technical notes, demos, and dev logs coming soon."
            />

            <div className="grid gap-8 md:grid-cols-2">
              <ScrollReveal delay={0}>
                <div>
                  <h3
                    className="mb-4 font-mono text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-faint)" }}
                  >
                    Notes
                  </h3>
                  <div
                    className="divide-y overflow-hidden rounded-2xl border"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    {recents.blog.map((post) => (
                      <a
                        key={post.title}
                        href={post.href}
                        className="group flex items-center justify-between gap-4 p-5 transition-all hover:pl-7"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span
                          className="text-sm font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {post.title}
                        </span>
                        <span
                          className="shrink-0 font-mono text-xs"
                          style={{ color: "var(--text-faint)" }}
                        >
                          {post.date}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div>
                  <h3
                    className="mb-4 font-mono text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-faint)" }}
                  >
                    Demos
                  </h3>
                  <div
                    className="divide-y overflow-hidden rounded-2xl border"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    {recents.videos.map((video) => (
                      <a
                        key={video.title}
                        href={video.href}
                        className="group flex items-center justify-between gap-4 p-5 transition-all hover:pl-7"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <span
                          className="inline-flex items-center gap-3 text-sm font-medium"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <Play
                            className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:scale-125"
                            style={{ color: "var(--accent)" }}
                          />
                          {video.title}
                        </span>
                        <span
                          className="shrink-0 font-mono text-xs"
                          style={{ color: "var(--text-faint)" }}
                        >
                          {video.meta}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      <footer
        className="relative z-20 border-t py-10"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="shell flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p
            className="font-mono text-xs"
            style={{ color: "var(--text-faint)" }}
          >
            © 2026 {profile.fullName} · Built with Next.js & Tailwind
          </p>
          <div className="flex items-center gap-3">
            {profile.socials.map((s) => (
              <Magnetic key={s.name} strength={0.28}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={s.name}
                  className="inline-flex p-1 transition-opacity hover:opacity-75"
                  style={{ color: "var(--text-faint)" }}
                >
                  <SocialIcon name={s.name} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
