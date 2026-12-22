import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "./SectionHeader";

// Add `src` (a file in /public/videos) and `poster` to a clip to make it playable.
const clips: { title: string; src?: string; tone: string }[] = [
  { title: "Styling a jamdani saree", tone: "#232b4d" },
  { title: "Gamcha, three ways", tone: "#5a1d1b" },
  { title: "From the loom", tone: "#1f3a33" },
  { title: "Winter layers", tone: "#3d3b3b" },
  { title: "Unboxing your order", tone: "#C2080C" },
];

function Play() {
  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 text-white">
      <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" aria-hidden>
        <path d="M8 5.5v13l11-6.500Z" />
      </svg>
    </span>
  );
}

export function VideoSection() {
  return (
    <section className="site-container py-8 md:py-12" aria-labelledby="video-heading">
      <SectionHeader id="video-heading" title="See it in motion" />
      <ul className="-mx-3 flex snap-x gap-4 overflow-x-auto overscroll-x-contain px-3 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        {clips.map((c, i) => (
          <Reveal as="li" key={c.title} delay={i * 80} className="w-[56%] shrink-0 snap-start sm:w-[34%] md:w-auto">
            <div className="relative flex aspect-[9/16] items-center justify-center overflow-hidden rounded-md" style={{ backgroundColor: c.tone }}>
              {c.src ? (
                <video src={c.src} className="absolute inset-0 h-full w-full object-cover" controls playsInline preload="none" aria-label={c.title} />
              ) : (
                <>
                  <Play />
                  <span className="absolute left-3 top-3 rounded-sm bg-white/90 px-2 py-0.5 text-[10px] uppercase tracking-wide text-black">Coming soon</span>
                </>
              )}
              <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-sm text-white">{c.title}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
