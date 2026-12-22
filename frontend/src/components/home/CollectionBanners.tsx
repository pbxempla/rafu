import Link from "next/link";
import { artStyle } from "@/components/product/ProductArt";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "./SectionHeader";

const banners = [
  { title: "Jamdani sarees", href: "/collections/jamdani-sarees", art: "jamdani" as const, hex: "#232b4d" },
  { title: "Gamcha dresses", href: "/collections/gamcha-dresses", art: "gamcha" as const, hex: "#a3302b" },
  { title: "Winter wear", href: "/collections/winter-wear", art: "jamdani" as const, hex: "#1f3a33" },
  { title: "Co-ord sets", href: "/collections/co-ord-sets", art: "gamcha" as const, hex: "#c46a6a" },
];

export function CollectionBanners() {
  return (
    <section className="site-container py-8 md:py-12" aria-labelledby="collections-heading">
      <SectionHeader id="collections-heading" title="Shop the collections" href="/collections/all" linkLabel="Shop all" />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6">
        {banners.map((b, i) => (
          <Reveal as="li" key={b.title} delay={(i % 2) * 90}>
            <Link href={b.href} className="group relative block aspect-[16/8] overflow-hidden rounded-md">
              <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" style={artStyle(b.art, b.hex, i % 4)} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white md:p-7">
                <h3 className="font-serif text-2xl md:text-3xl">{b.title}</h3>
                <span className="text-sm underline underline-offset-4">Shop now</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
