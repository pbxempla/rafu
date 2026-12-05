"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ProductArt } from "@/components/product/ProductArt";
import { Reveal } from "@/components/Reveal";
import { getProduct } from "@/lib/products";
import { testimonials } from "@/lib/testimonials";

export function Testimonials() {
  const scroller = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const el = scroller.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 24), behavior: "smooth" });
  };

  return (
    <section className="site-container pb-16 md:pb-24" aria-labelledby="trusted-heading">
      <Reveal className="mb-10 text-center md:mb-14">
        <h2 id="trusted-heading" className="font-serif text-2xl uppercase tracking-[0.06em] md:text-4xl">
          Trusted by our customers
        </h2>
        <span className="mx-auto mt-4 block h-px w-16 bg-[#762826]" />
      </Reveal>

      <Reveal className="relative">
        <ul
          ref={scroller}
          onScroll={update}
          tabIndex={0}
          aria-label="Customer reviews"
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => {
            const product = getProduct(t.productSlug);
            return (
              <li key={t.id} className="rounded-md w-[88%] shrink-0 snap-start border border-neutral-200 md:w-[calc(50%-12px)]">
                <figure className="grid h-full grid-cols-[104px_1fr] items-center gap-5 p-5 sm:grid-cols-[150px_1fr] sm:gap-8 sm:p-8">
                  {product && (
                    <div>
                      <ProductArt product={product} hex={product.colours[0].hex} className="aspect-[3/4]" />
                      <Link href={`/product/${product.slug}`} className="mt-3 block text-center text-[11px] uppercase tracking-[0.15em] text-[#762826] underline-offset-4 hover:underline">
                        View product
                      </Link>
                    </div>
                  )}
                  <div className="text-center">
                    <blockquote className="font-serif text-base italic leading-relaxed text-neutral-700 md:text-lg">“{t.quote}”</blockquote>
                    <figcaption className="mt-5">
                      <p className="text-sm text-black">{t.name}</p>
                      <p className="mt-0.5 text-xs text-neutral-500">{t.location}</p>
                    </figcaption>
                  </div>
                </figure>
              </li>
            );
          })}
        </ul>

        {[
          { dir: -1 as const, label: "Previous reviews", path: "M15 4 7 12l8 8", side: "left-0 -translate-x-1/2", disabled: edge.start },
          { dir: 1 as const, label: "Next reviews", path: "m9 4 8 8-8 8", side: "right-0 translate-x-1/2", disabled: edge.end },
        ].map((b) => (
          <button
            key={b.label}
            type="button"
            aria-label={b.label}
            disabled={b.disabled}
            onClick={() => move(b.dir)}
            className={`absolute top-1/2 ${b.side} z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded border border-neutral-300 bg-white transition-opacity hover:border-black disabled:opacity-0 md:flex`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.5]" aria-hidden>
              <path d={b.path} />
            </svg>
          </button>
        ))}
      </Reveal>
    </section>
  );
}
