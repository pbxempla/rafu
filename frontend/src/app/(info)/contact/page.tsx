import type { Metadata } from "next";
import { PageHeader } from "@/components/info/Prose";
import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact us | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Contact us" intro="Questions about an order, a piece or a fitting? We are happy to help." />
      <dl className="mb-12 grid max-w-xl gap-6 text-sm sm:grid-cols-2">
        <div>
          <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-neutral-500">Call or WhatsApp</dt>
          <dd>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:underline">
              {site.phone}
            </a>
          </dd>
        </div>
        <div>
          <dt className="mb-1 text-xs uppercase tracking-[0.2em] text-neutral-500">Email</dt>
          <dd>
            <a href={`mailto:${site.email}`} className="break-all hover:underline">
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
      <ContactForm />
    </>
  );
}
