import Link from "next/link";
import { Reveal } from "@/components/Reveal";

/** Title on the left, "View all" on the right: the pattern every homepage section uses. */
export function SectionHeader({ id, title, href, linkLabel = "View all" }: { id: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <Reveal className="mb-6 flex items-end justify-between gap-6 border-b border-neutral-200 pb-4 md:mb-8">
      <h2 id={id} className="font-serif text-2xl tracking-[0.04em] md:text-3xl">
        {title}
      </h2>
      {href && (
        <Link href={href} className="shrink-0 text-sm underline underline-offset-4 transition-colors hover:text-[#C2080C]">
          {linkLabel}
        </Link>
      )}
    </Reveal>
  );
}
