import type { Metadata } from "next";
import { PageHeader } from "@/components/info/Prose";

export const metadata: Metadata = { title: "FAQs | Rafu Calcutta" };

const faqs = [
  { q: "How long does delivery take?", a: "Ready-to-ship pieces are dispatched within 24 hours. Made-to-order pieces ship in 2–3 weeks. See Shipping & delivery for details." },
  { q: "Is shipping free?", a: "Orders of ₹5,000 and above ship free. Smaller orders have a flat fee, shown in your bag and at checkout." },
  { q: "Can I return something?", a: "Yes, within 7 days of delivery if it is unworn and unwashed with tags attached. Custom-fitted pieces cannot be returned." },
  { q: "Can you make something to my measurements?", a: "For most dresses, co-ords and kurta sets, yes. See Customisation." },
  { q: "Will the colour match what I see on screen?", a: "We photograph our pieces carefully, but screens differ and handloom colours vary slightly." },
  { q: "How do I look after my jamdani?", a: "Dry clean when you can, and dry flat or in the shade. Our Care instructions page has the full guide." },
  { q: "Can I see the pieces in person?", a: "Yes. See Find us for our store details, or book a video call with one of our team." },
];

export default function Page() {
  return (
    <>
      <PageHeader title="FAQs" intro="Quick answers to the questions we hear most." />
      <div className="max-w-2xl divide-y divide-neutral-200 border-y border-neutral-200">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base">
              {f.q}
              <span className="text-xl transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
