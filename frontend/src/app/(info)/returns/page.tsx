import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Returns & exchanges | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Returns & exchanges" intro="You can return most pieces within 7 days of delivery." />
      <Prose>
        <h2>What you can return</h2>
        <p>Unworn, unwashed pieces with their tags attached and in their original packaging.</p>
        <h2>What we cannot take back</h2>
        <ul>
          <li>Custom-fitted and made-to-measure pieces</li>
          <li>Pieces that have been worn, washed or altered</li>
          <li>Pieces marked as final sale</li>
        </ul>
        <h2>How to return</h2>
        <ol>
          <li>
            <a href="/contact">Contact us</a> within 7 days of delivery with your order number.
          </li>
          <li>We will tell you how to send the piece back.</li>
          <li>Once we receive and check it, we refund you to your original payment method, or exchange it for another size or colour.</li>
        </ol>
        <h2>Handloom variations</h2>
        <p>Small differences in weave and colour are part of handloom cloth and are not a reason for return.</p>
      </Prose>
    </>
  );
}
