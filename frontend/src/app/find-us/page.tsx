import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";
import { stores } from "@/lib/stores";

export const metadata: Metadata = {
  title: "Find us | Rafu Calcutta",
  description: "Visit Rafu Calcutta in person, or book a video call appointment.",
};

export default function FindUsPage() {
  return (
    <main className="site-container pb-6">
      <header className="py-10 text-center md:py-14">
        <h1 className="font-serif text-3xl uppercase tracking-[0.06em] md:text-5xl">Find us</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 md:text-base">
          Come and feel the fabric in person, or talk to us from wherever you are.
        </p>
        <span className="mx-auto mt-6 block h-px w-16 bg-[#762826]" />
      </header>

      <ul className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        {stores.map((s) => (
          <Reveal as="li" key={s.id} className="contents">
            <article className="rounded-md border border-neutral-200 p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">{s.city}</p>
              <h2 className="mt-2 font-serif text-2xl">{s.name}</h2>
              <address className="mt-6 space-y-1 text-sm not-italic leading-relaxed text-neutral-700">
                {s.address.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </address>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-neutral-500">Hours</dt>
                  <dd className="mt-1">{s.hours}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.2em] text-neutral-500">Phone</dt>
                  <dd className="mt-1">
                    <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="hover:underline">
                      {s.phone}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapsQuery)}`}
                target="_blank"
                rel="noreferrer"
                className="rounded mt-8 inline-block bg-black px-8 py-4 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#762826]"
              >
                Get directions
              </a>
            </article>
            <div
              role="img"
              aria-label="Map placeholder"
              className="rounded-md flex min-h-72 items-center justify-center border border-neutral-200 bg-neutral-100 text-xs uppercase tracking-[0.25em] text-neutral-400"
            >
              Map
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className="rounded-md overflow-hidden mt-14 grid gap-px bg-neutral-200 md:grid-cols-3">
        {[
          { t: "Video call appointment", d: "Browse the collection live with one of our stylists.", href: `https://wa.me/`, cta: "Book on WhatsApp" },
          { t: "Custom fitting", d: "Have a piece made to your measurements.", href: "/customisation", cta: "Learn more" },
          { t: "Talk to us", d: `Call ${site.phone} or email ${site.email}.`, href: `mailto:${site.email}`, cta: "Email us" },
        ].map((c) => (
          <div key={c.t} className="bg-white p-8">
            <h3 className="text-xs uppercase tracking-[0.2em]">{c.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">{c.d}</p>
            {c.href.startsWith("/") ? (
              <Link href={c.href} className="mt-5 inline-block text-sm underline underline-offset-4">
                {c.cta}
              </Link>
            ) : (
              <a href={c.href} className="mt-5 inline-block text-sm underline underline-offset-4">
                {c.cta}
              </a>
            )}
          </div>
        ))}
      </Reveal>
    </main>
  );
}
