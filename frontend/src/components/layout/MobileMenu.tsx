"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type MobileLink = { label: string; href: string };

/** Hamburger + slide-in drawer, shown below the md breakpoint. */
export function MobileMenu({ primary, secondary }: { primary: MobileLink[]; secondary: MobileLink[] }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // keep the drawer in the DOM after first open so it can animate out

  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => {
          setMounted(true);
          setOpen(true);
        }}
        className="-ml-2 flex h-11 w-11 items-center justify-center md:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      </button>

      {mounted &&
        createPortal(
          <div className={`fixed inset-0 z-[60] md:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
            <div
              data-lenis-prevent
              onClick={close}
              className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
            />
            <aside
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className={`absolute inset-y-0 left-0 flex w-[84%] max-w-sm flex-col overflow-y-auto overscroll-contain bg-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                open ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-5">
                <span className="text-xs uppercase tracking-[0.25em]">Menu</span>
                <button type="button" aria-label="Close menu" onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center">
                  <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>

              <nav aria-label="Primary" className="px-5 py-4">
                <ul className="divide-y divide-neutral-100">
                  {primary.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} onClick={close} className="flex items-center justify-between py-4 text-base uppercase tracking-wide">
                        {l.label}
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.5]" aria-hidden>
                          <path d="m9 5 7 7-7 7" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="More" className="mt-auto border-t border-neutral-200 bg-neutral-50 px-5 py-5">
                <ul className="space-y-3 text-sm">
                  {secondary.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} onClick={close}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          </div>,
          document.body,
        )}
    </>
  );
}
