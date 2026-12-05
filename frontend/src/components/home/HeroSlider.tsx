"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const INTERVAL = 6500;

// Woven-motif SVG tiles (placeholder art until real photography is supplied).
const jamdani = (fg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none' stroke='${fg}' stroke-width='1.2'><path d='M28 6 50 28 28 50 6 28Z'/><path d='M28 16 40 28 28 40 16 28Z'/><circle cx='28' cy='28' r='3' fill='${fg}'/><path d='M0 0 6 6M56 0 50 6M0 56 6 50M56 56 50 50'/></svg>`,
  )}")`;

type Slide = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  cta: { label: string; href: string };
  bg: string;
  ink: string;
  gold: string;
  art: CSSProperties;
};

const slides: Slide[] = [
  {
    eyebrow: "The Jamdani Edit",
    title: "Woven by hand,",
    accent: "worn for a lifetime",
    text: "Fine muslin jamdani, loomed in Bengal with motifs drawn thread by thread.",
    cta: { label: "Shop Jamdani", href: "/jamdani" },
    bg: "#171c33",
    ink: "#f5efe3",
    gold: "#d6b36a",
    art: {
      backgroundColor: "#232b4d",
      backgroundImage: jamdani("#d6b36a"),
      backgroundSize: "56px 56px",
    },
  },
  {
    eyebrow: "Gamcha Wear",
    title: "The everyday check,",
    accent: "elevated",
    text: "Calcutta's humble gamcha, reimagined as dresses, co-ords and kurta sets.",
    cta: { label: "Shop Gamcha wear", href: "/gamcha-wear" },
    bg: "#f4ece0",
    ink: "#2a1715",
    gold: "#762826",
    art: {
      backgroundColor: "#f7f1e8",
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(118,40,38,.85) 0 6px, transparent 6px 40px), repeating-linear-gradient(0deg, rgba(118,40,38,.85) 0 6px, transparent 6px 40px), repeating-linear-gradient(90deg, rgba(118,40,38,.25) 0 18px, transparent 18px 40px)",
    },
  },
  {
    eyebrow: "Ready to ship",
    title: "Beautiful today,",
    accent: "shipped within a day",
    text: "A curated line of jamdani and gamcha pieces, ready when you are.",
    cta: { label: "Shop ready to ship", href: "/collections/ready-to-ship" },
    bg: "#e9dccb",
    ink: "#2b1b18",
    gold: "#762826",
    art: {
      backgroundColor: "#762826",
      backgroundImage: jamdani("#f1d9b5"),
      backgroundSize: "56px 56px",
    },
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts progress bar on manual change
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const startedAt = useRef(0);
  const remaining = useRef(INTERVAL);
  const touchX = useRef<number | null>(null);

  const go = useCallback((i: number) => {
    remaining.current = INTERVAL;
    setIndex((i + slides.length) % slides.length);
    setCycle((c) => c + 1);
  }, []);

  useEffect(() => {
    if (paused) return;
    startedAt.current = Date.now();
    timer.current = setTimeout(() => go(index + 1), remaining.current);
    return () => {
      clearTimeout(timer.current);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [index, cycle, paused, go]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative h-[calc(100svh-8.5rem)] min-h-[520px] max-h-[820px] w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      {slides.map((s, i) => {
        const active = i === index;
        const reveal = (delay: number) =>
          ({
            transitionDelay: active ? `${delay}ms` : "0ms",
          }) as CSSProperties;
        const rise = `transition-all ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
          active ? "translate-y-0 opacity-100 duration-[1100ms]" : "translate-y-4 opacity-0 duration-300"
        }`;
        return (
          <div
            key={s.eyebrow}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out motion-reduce:transition-none ${
              active ? "z-10 opacity-100" : "pointer-events-none opacity-0"
            }`}
            style={{ backgroundColor: s.bg, color: s.ink }}
          >
            <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 items-center gap-8 px-8 md:grid-cols-[1.05fr_1fr] md:px-16">
              {/* copy */}
              <div className="relative z-10 max-w-xl">
                <p
                  className={`mb-6 flex items-center gap-4 text-xs uppercase tracking-[0.35em] ${rise}`}
                  style={{ ...reveal(300), color: s.gold }}
                >
                  <span
                    className={`h-px bg-current transition-all duration-[1400ms] ease-out ${active ? "w-14" : "w-0"}`}
                    style={reveal(500)}
                  />
                  {s.eyebrow}
                </p>
                <h2 className="font-serif text-5xl leading-[1.05] md:text-7xl">
                  <span className={`block ${rise}`} style={reveal(450)}>
                    {s.title}
                  </span>
                  <span className={`block italic ${rise}`} style={{ ...reveal(650), color: s.gold }}>
                    {s.accent}
                  </span>
                </h2>
                <p className={`mt-6 max-w-md text-base leading-relaxed ${rise}`} style={reveal(850)}>
                  <span className="opacity-80">{s.text}</span>
                </p>
                <div className={rise} style={reveal(1050)}>
                  <Link
                    href={s.cta.href}
                    tabIndex={active ? 0 : -1}
                    className="group mt-9 inline-flex items-center gap-4 border px-8 py-4 text-xs uppercase tracking-[0.3em] transition-colors duration-500 hover:bg-[var(--gold)] hover:text-[var(--paper)]"
                    style={
                      {
                        borderColor: s.gold,
                        "--paper": s.bg,
                        "--gold": s.gold,
                      } as CSSProperties
                    }
                  >
                    <span className="relative">{s.cta.label}</span>
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* art: arched frame with slow Ken Burns zoom */}
              <div className="relative hidden h-[74%] -translate-y-3 justify-self-end md:block md:w-[78%]">
                <div
                  className={`absolute -inset-3 rounded-t-full border transition-all duration-[1600ms] ease-out ${
                    active ? "scale-100 opacity-60" : "scale-95 opacity-0"
                  }`}
                  style={{ borderColor: s.gold, transitionDelay: active ? "500ms" : "0ms" }}
                />
                <div
                  className={`relative h-full w-full overflow-hidden rounded-t-full transition-[clip-path] duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                    active ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]"
                  }`}
                  style={{ transitionDelay: active ? "250ms" : "0ms" }}
                >
                  <div
                    className="absolute inset-0 origin-center"
                    style={{
                      ...s.art,
                      transform: active ? "scale(1)" : "scale(1.18)",
                      transition: active
                        ? `transform ${INTERVAL + 2500}ms cubic-bezier(.2,.6,.3,1)`
                        : "transform 0ms 1400ms",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-[1440px] items-center justify-between px-8 pb-8 md:px-16">
        <ol className="flex items-center gap-5" aria-label="Choose slide">
          {slides.map((s, i) => (
            <li key={s.eyebrow}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}: ${s.eyebrow}`}
                aria-current={i === index}
                className="group flex items-center gap-3 py-2"
                style={{ color: slides[index].ink }}
              >
                <span className="font-serif text-sm tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative h-px w-12 overflow-hidden bg-current/25 md:w-20">
                  {i === index && (
                    <span
                      key={cycle}
                      className="absolute inset-y-0 left-0 w-full origin-left bg-current"
                      style={{
                        animation: `hero-progress ${INTERVAL}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                  {i < index && <span className="absolute inset-0 bg-current" />}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <div className="flex gap-3" style={{ color: slides[index].ink }}>
          {[
            { d: -1, label: "Previous slide", path: "M15 5 8 12l7 7" },
            { d: 1, label: "Next slide", path: "m9 5 7 7-7 7" },
          ].map((b) => (
            <button
              key={b.d}
              type="button"
              aria-label={b.label}
              onClick={() => go(index + b.d)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-current/30 transition-colors duration-300 hover:bg-current/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.5]" aria-hidden>
                <path d={b.path} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
