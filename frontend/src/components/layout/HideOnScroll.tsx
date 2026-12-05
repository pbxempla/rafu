"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Sticky header that slides away when scrolling down and returns on scroll up. */
export function HideOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - last.current;
      if (Math.abs(dy) > 6) {
        setHidden(dy > 0 && y > 240);
        last.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${className} transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {children}
    </header>
  );
}
