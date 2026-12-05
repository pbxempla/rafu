import type { ReactNode } from "react";

export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <header className="mb-10 border-b border-neutral-200 pb-8">
      <h1 className="font-serif text-3xl tracking-[0.04em] md:text-5xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">{intro}</p>}
    </header>
  );
}

/** Readable long-form styling for h2 / h3 / p / ul / ol / a inside info pages. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div
      className="max-w-2xl text-[15px] leading-[1.8] text-neutral-700 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-black [&_h2]:mb-3 [&_h2]:mt-12 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:leading-snug [&_h2]:text-black first:[&_h2]:mt-0 [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-sm [&_h3]:uppercase [&_h3]:tracking-[0.15em] [&_h3]:text-black [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p+p]:mt-4 [&_p]:mt-0 [&_strong]:font-medium [&_strong]:text-black [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul+p]:mt-4 [&_p+ul]:mt-4"
    >
      {children}
    </div>
  );
}
