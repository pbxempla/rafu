import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Buying guide | Rafu Calcutta", description: "How to choose, order and receive your Rafu Calcutta piece." };

export default function Page() {
  return (
    <>
      <PageHeader title="Buying guide" intro="A quick guide to choosing the right piece and getting it when you need it." />
      <Prose>
        <h2>Ready to ship or made to order</h2>
        <p>
          Pieces marked <strong>Ready to ship</strong> are in stock and leave us within 24 hours. Other pieces are made to order and take 2–3 weeks. Switch on the <strong>Ready to ship</strong> toggle at the top of any page to see only what is in stock.
        </p>
        <h2>Choosing your size</h2>
        <p>
          Check the <a href="/size-guide">size guide</a> and measure yourself before you order. If you are between sizes, or want a closer fit, ask about <a href="/customisation">custom fitting</a>.
        </p>
        <h2>Choosing a colour</h2>
        <p>
          Each product shows its available colours as swatches. Tap one to see the piece in that colour.
        </p>
        <h2>Need help deciding?</h2>
        <p>
          <a href="/contact">Message us</a> and a member of our team will help you choose.
        </p>
      </Prose>
    </>
  );
}
