import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Reveal } from "@/components/Reveal";

const motif = (fg: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 56 56' fill='none' stroke='${fg}' stroke-opacity='.6' stroke-width='2'><path d='M28 6 50 28 28 50 6 28Z'/><circle cx='28' cy='28' r='4' fill='${fg}' fill-opacity='.6'/></svg>`,
  )}")`;
const check = (c: string): CSSProperties => ({
  backgroundColor: "#f7f1e8",
  backgroundImage: `repeating-linear-gradient(90deg, ${c} 0 4px, transparent 4px 26px), repeating-linear-gradient(0deg, ${c} 0 4px, transparent 4px 26px)`,
});

type Category = {
  label: string;
  slug: string;
  /** Real photo (put files in /public/categories). Placeholder art is used until then. */
  image?: string;
  placeholder: CSSProperties;
};

const categories: Category[] = [
  { label: "Jamdani Sarees", slug: "jamdani-sarees", placeholder: { backgroundColor: "#1d2444", backgroundImage: motif("#d6b36a") } },
  { label: "Gamcha Dresses", slug: "gamcha-dresses", placeholder: check("rgba(118,40,38,.8)") },
  { label: "Co-ord Sets", slug: "co-ord-sets", placeholder: { backgroundColor: "#C2080C", backgroundImage: motif("#f1d9b5") } },
  { label: "Kurta Sets", slug: "kurta-sets", placeholder: check("rgba(29,36,68,.75)") },
  { label: "Dupattas & Stoles", slug: "dupattas-stoles", placeholder: { backgroundColor: "#1f3a33", backgroundImage: motif("#e8d3a3") } },
  { label: "Bestsellers", slug: "bestsellers", placeholder: { backgroundColor: "#b88a44", backgroundImage: motif("#fff4d9") } },
];

export function BrowseCategories() {
  return (
    <section className="site-container py-12 md:py-16" aria-labelledby="browse-heading">
      <Reveal className="mb-10 text-center md:mb-14">
        <h2 id="browse-heading" className="font-serif text-2xl uppercase tracking-[0.06em] md:text-4xl">
          Browse our best designs
        </h2>
        <span className="mx-auto mt-4 block h-px w-16 bg-[#C2080C]" />
      </Reveal>

      <ul className="-mx-3 flex scroll-px-3 snap-x snap-mandatory gap-6 overflow-x-auto px-3 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-6 md:gap-8 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {categories.map((c, i) => (
          <Reveal as="li" key={c.slug} delay={i * 90} className="w-[132px] shrink-0 snap-start md:w-auto">
            <Link href={`/collections/${c.slug}`} className="group block text-center">
              <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border border-transparent ring-1 ring-black/10 ring-offset-4 ring-offset-white transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:ring-[#C2080C]">
                <div
                  className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                  style={c.image ? undefined : c.placeholder}
                >
                  {c.image && <Image src={c.image} alt="" fill sizes="(min-width:768px) 16vw, 132px" className="object-cover" />}
                </div>
              </div>
              <span className="mt-5 block text-xs uppercase tracking-[0.18em] md:text-sm">{c.label}</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
