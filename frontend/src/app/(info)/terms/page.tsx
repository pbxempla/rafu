import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Terms of use | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Terms of use" intro="The basics of buying from Rafu Calcutta." />
      <Prose>
        <h2>Orders</h2>
        <p>When you place an order you are making an offer to buy. We confirm it by email. We can decline or cancel an order, for example if an item is unavailable, and we will refund anything you have paid.</p>
        <h2>Prices</h2>
        <p>Prices are in Indian rupees and include taxes. Shipping, where it applies, is shown before you pay.</p>
        <h2>Shipping and returns</h2>
        <p>
          Delivery times are on our <a href="/shipping">shipping page</a>, and our returns terms are on our <a href="/returns">returns page</a>.
        </p>
        <h2>Handloom products</h2>
        <p>Small variations in weave and colour are natural in handloom cloth and are not defects.</p>
        <h2>Questions</h2>
        <p>
          <a href="/contact">Contact us</a> if anything is unclear.
        </p>
      </Prose>
    </>
  );
}
