"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const INTERVAL = 5000;

const motif = (fg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56' fill='none' stroke='${fg}' stroke-width='1.2'><path d='M28 6 50 28 28 50 6 28Z'/><path d='M28 16 40 28 28 40 16 28Z'/><circle cx='28' cy='28' r='3' fill='${fg}'/></svg>`,
  )}")`;

type Slide = {
  alt: string;
  href: string;
  /** Real banner artwork (put files in /public/banners). Falls back to a placeholder when omitted. */
  image?: string;
  placeholder: { title: string; sub: string; bg: string; ink: string; art: CSSProperties };
};

const slides: Slide[] = [
  {
    alt: "The Jamdani Edit",
    href: "/jamdani",
    placeholder: {
      title: "The Jamdani Edit",
      sub: "Handwoven in Calcutta",
      bg: "#171c33",
      ink: "#f5efe3",
      art: { backgroundColor: "#232b4d", backgroundImage: motif("#d6b36a"), backgroundSize: "56px 56px" },
    },
  },
  {
    alt: "Gamcha Wear",
    href: "/gamcha-wear",
    placeholder: {
      title: "Gamcha Wear",
      sub: "The everyday check, elevated",
      bg: "#f4ece0",
      ink: "#2a1715",
      art: {
        backgroundColor: "#f7f1e8",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(118,40,38,.85) 0 6px, transparent 6px 40px), repeating-linear-gradient(0deg, rgba(118,40,38,.85) 0 6px, transparent 6px 40px)",
      },
    },
  },
  {
    alt: "Ready to ship",
    href: "/collections/ready-to-ship",
    placeholder: {
      title: "Ready to Ship",
      sub: "Dispatched within 24 hours",
      bg: "#762826",
      ink: "#f6ead7",
      art: { backgroundColor: "#8a3532", backgroundImage: motif("#f1d9b5"), backgroundSize: "56px 56px" },
    },
  },
];

function SlideArt({ slide, priority }: { slide: Slide; priority: boolean }) {
  if (slide.image) {
    return <Image src={slide.image} alt={slide.alt} fill priority={priority} sizes="100vw" className="object-cover" />;
  }
  const p = slide.placeholder;
  return (
    <div className="flex h-full w-full" style={{ backgroundColor: p.bg, color: p.ink }} role="img" aria-label={slide.alt}>
      <div className="flex flex-1 flex-col justify-center px-10 md:px-24">
        <p className="font-serif text-3xl leading-tight md:text-6xl">{p.title}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] opacity-80 md:text-sm">{p.sub}</p>
      </div>
      <div className="w-[38%] md:w-[34%]" style={p.art} />
    </div>
  );
}

export function BannerSlider() {
  const n = slides.length;
  // Track = slides + a clone of the first, so the loop never rewinds across the whole strip.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const next = useCallback(() => {
    setAnimate(true);
    setPos((p) => Math.min(p + 1, n));
  }, [n]);
  const prev = useCallback(() => {
    if (pos === 0) {
      setAnimate(false);
      setPos(n);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimate(true);
          setPos(n - 1);
        }),
      );
    } else {
      setAnimate(true);
      setPos(pos - 1);
    }
  }, [pos, n]);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(next, INTERVAL);
    return () => clearTimeout(t);
  }, [pos, paused, next]);

  const track = [...slides, slides[0]];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="group relative w-full overflow-hidden"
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
          <Link
            key={i}
            href={s.href}
            aria-hidden={i === n}
            tabIndex={i === pos % n ? 0 : -1}
            className="relative block aspect-[16/9] w-full shrink-0 md:aspect-[1440/560]"
          >
            <SlideArt slide={s} priority={i === 0} />
          </Link>
        ))}
      </div>

      {[
        { side: "left-3 md:left-6", label: "Previous slide", path: "M15 4 7 12l8 8", fn: prev },
        { side: "right-3 md:right-6", label: "Next slide", path: "m9 4 8 8-8 8", fn: next },
      ].map((b) => (
        <button
          key={b.label}
          type="button"
          aria-label={b.label}
          onClick={b.fn}
          className={`absolute top-1/2 ${b.side} z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-black shadow transition hover:bg-white md:opacity-0 md:group-hover:opacity-100`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.5]" aria-hidden>
            <path d={b.path} />
          </svg>
        </button>
      ))}
    </section>
  );
}
