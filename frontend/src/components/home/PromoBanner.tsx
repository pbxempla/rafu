import Link from "next/link";
import { artStyle } from "@/components/product/ProductArt";
import { Reveal } from "@/components/Reveal";

/** Full-width campaign banner. `image` (a path in /public/banners) replaces the placeholder art. */
export function PromoBanner({
  title,
  subtitle,
  cta,
  href,
  art,
  hex,
}: {
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  art: "jamdani" | "gamcha";
  hex: string;
}) {
  return (
    <Reveal className="site-container py-8 md:py-12">
      <Link
        href={href}
        className="group relative block aspect-[4/3] overflow-hidden rounded-md sm:aspect-[16/7] md:aspect-[1354/380]"
        aria-label={`${title}: ${cta}`}
      >
        <div className="absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]" style={artStyle(art, hex, 2)} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/25" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <h2 className="font-serif text-2xl uppercase tracking-[0.06em] md:text-4xl">{title}</h2>
          <p className="mt-2 text-sm tracking-wide md:text-base">{subtitle}</p>
          <span className="mt-5 rounded bg-white px-8 py-3 text-sm uppercase tracking-wider text-black transition-colors group-hover:bg-black group-hover:text-white">{cta}</span>
        </div>
      </Link>
    </Reveal>
  );
}
