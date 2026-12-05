import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Customisation | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Customisation" intro="Have a piece made to your measurements." />
      <Prose>
        <h2>Custom fitting</h2>
        <p>
          Most dresses, co-ord sets and kurta sets can be made to your own measurements. Tell us which piece you want and send us your measurements, and we will confirm the details and the price before we begin.
        </p>
        <h2>How it works</h2>
        <ol>
          <li>
            Pick a piece and <a href="/contact">message us</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </li>
          <li>
            Send your measurements. Our <a href="/size-guide">size guide</a> shows how to take them.
          </li>
          <li>We confirm the price, timeline and any changes with you.</li>
          <li>We make the piece and ship it to you.</li>
        </ol>
        <h2>Good to know</h2>
        <ul>
          <li>Custom pieces take longer than made-to-order pieces.</li>
          <li>Custom-fitted pieces cannot be returned.</li>
        </ul>
      </Prose>
    </>
  );
}
