"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const INTERVAL = 5000;

const motif = (fg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none' stroke='${fg}' stroke-opacity='.55' stroke-width='1.2'><path d='M28 6 50 28 28 50 6 28Z'/><path d='M28 16 40 28 28 40 16 28Z'/><circle cx='28' cy='28' r='3' fill='${fg}' fill-opacity='.55'/></svg>`,
  )}")`;

type Slide = {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  /** Background photo (add files to /public/banners). Placeholder pattern is used until then. */
  image?: string;
  placeholder: CSSProperties;
};

const slides: Slide[] = [
  {
    title: "The Jamdani Edit",
    subtitle: "Handwoven in Calcutta",
    cta: "Shop now",
    href: "/collections/jamdani",
    placeholder: { backgroundColor: "#1d2444", backgroundImage: motif("#d6b36a"), backgroundSize: "56px 56px" },
  },
  {
    title: "Gamcha Wear",
    subtitle: "The everyday check, elevated",
    cta: "Shop now",
    href: "/collections/gamcha-wear",
    placeholder: {
      backgroundColor: "#5a1d1b",
      backgroundImage:
        "repeating-linear-gradient(90deg, rgba(246,234,215,.28) 0 5px, transparent 5px 44px), repeating-linear-gradient(0deg, rgba(246,234,215,.28) 0 5px, transparent 5px 44px)",
    },
  },
  {
    title: "Ready to Ship",
    subtitle: "Dispatched within 24 hours",
    cta: "Shop now",
    href: "/collections/ready-to-ship",
    placeholder: { backgroundColor: "#1f3a33", backgroundImage: motif("#e8d3a3"), backgroundSize: "56px 56px" },
  },
];

const rise = (on: boolean) =>
  `transition-all ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
    on ? "translate-y-0 opacity-100 duration-[1000ms]" : "translate-y-5 opacity-0 duration-300"
  }`;
const d = (ms: number): CSSProperties => ({ transitionDelay: `${ms}ms` });

export function BannerSlider() {
  const n = slides.length;
  // Track = slides + a clone of the first, so looping never rewinds across the whole strip.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const goTo = useCallback((i: number) => {
    setAnimate(true);
    setPos(i);
  }, []);
  const next = useCallback(() => goTo(Math.min(pos + 1, n)), [goTo, pos, n]);
  const prev = useCallback(() => {
    if (pos === 0) {
      setAnimate(false);
      setPos(n);
      requestAnimationFrame(() => requestAnimationFrame(() => goTo(n - 1)));
    } else goTo(pos - 1);
  }, [pos, n, goTo]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, INTERVAL);
    return () => clearTimeout(t);
  }, [paused, next]);

  const active = pos % n;
  const track = [...slides, slides[0]];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="site-container pt-4 md:pt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      <div className="relative overflow-hidden rounded-md">
        <div
          className="flex"
          style={{
            transform: `translateX(-${pos * 100}%)`,
            transition: animate ? "transform 700ms cubic-bezier(.65,0,.35,1)" : "none",
          }}
          onTransitionEnd={() => {
            if (pos === n) {
              setAnimate(false);
              setPos(0);
            }
          }}
        >
          {track.map((s, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="slide"
              aria-label={`${(i % n) + 1} of ${n}`}
              aria-hidden={i === n}
              className="relative aspect-[4/5] w-full shrink-0 sm:aspect-[16/10] md:aspect-[1440/560]"
              style={s.image ? undefined : s.placeholder}
            >
              {s.image && (
                <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-[12%] flex flex-col items-center px-6 text-center text-white">
                <h2 className={`${rise(i === active)} font-serif text-3xl uppercase tracking-[0.06em] md:text-5xl`} style={d(250)}>{s.title}</h2>
                <p className={`${rise(i === active)} mt-3 text-sm tracking-wide md:text-lg`} style={d(450)}>{s.subtitle}</p>
                <Link
                  href={s.href}
                  tabIndex={i === pos ? 0 : -1}
                  style={d(650)}
                  className={`${rise(i === active)} rounded mt-5 bg-white px-8 py-3 text-sm uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white md:px-10 md:py-3.5 md:text-base`}
                >
                  {s.cta}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {[
          { side: "left-0", label: "Previous slide", path: "M15 4 7 12l8 8", fn: prev },
          { side: "right-0", label: "Next slide", path: "m9 4 8 8-8 8", fn: next },
        ].map((b) => (
          <button
            key={b.label}
            type="button"
            aria-label={b.label}
            onClick={b.fn}
            className={`absolute top-1/2 ${b.side} z-10 flex h-11 w-9 -translate-y-1/2 items-center justify-center bg-white text-black md:h-[50px] md:w-[52px]`}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
              <path d={b.path} />
            </svg>
          </button>
        ))}

        <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2.5">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              onClick={() => goTo(i)}
              className={`h-2 w-2 rounded-full transition-colors ${i === active ? "bg-white" : "bg-white/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
