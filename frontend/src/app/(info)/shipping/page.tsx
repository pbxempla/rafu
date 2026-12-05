import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";
import { formatINR } from "@/lib/format";
import { shipping } from "@/lib/site";

export const metadata: Metadata = { title: "Shipping & delivery | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Shipping & delivery" intro="What it costs and how long it takes." />
      <Prose>
        <h2>Shipping cost</h2>
        <ul>
          <li>
            Orders of {formatINR(shipping.freeAbove)} and above ship <strong>free</strong>.
          </li>
          <li>Orders below {formatINR(shipping.freeAbove)} have a flat shipping fee of {formatINR(shipping.flatFee)}.</li>
        </ul>
        <p>You will see the exact amount in your bag and at checkout before you pay.</p>
        <h2>When it ships</h2>
        <ul>
          <li>
            <strong>Ready to ship</strong> pieces are dispatched within 24 hours.
          </li>
          <li>
            <strong>Made-to-order</strong> pieces ship in 2–3 weeks.
          </li>
        </ul>
        <p>If your bag has both, we ship everything together once the made-to-order piece is ready.</p>
        <h2>Tracking</h2>
        <p>We email you a tracking link when your order leaves us.</p>
        <h2>Questions?</h2>
        <p>
          <a href="/contact">Contact us</a> and we will check on your order.
        </p>
      </Prose>
    </>
  );
}
