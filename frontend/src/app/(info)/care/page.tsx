import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Care instructions | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Care instructions" intro="Handloom cloth lasts for years when it is looked after." />
      <Prose>
        <h2>Jamdani</h2>
        <ul>
          <li>Dry clean for the first wash, and whenever you can after that.</li>
          <li>If you wash at home, use cold water and a gentle detergent, and wash separately.</li>
          <li>Do not wring or twist. Dry flat or hang in the shade.</li>
          <li>Iron on low heat on the reverse side.</li>
        </ul>
        <h2>Gamcha</h2>
        <ul>
          <li>Machine wash cold on a gentle cycle, with similar colours.</li>
          <li>The colours can bleed in the first few washes, so wash dark checks separately.</li>
          <li>Line dry in the shade.</li>
          <li>Iron while slightly damp for a crisp finish.</li>
        </ul>
        <h2>Storing</h2>
        <p>Fold your jamdani in a cotton or muslin cloth and refold it now and then so the creases do not set.</p>
      </Prose>
    </>
  );
}
