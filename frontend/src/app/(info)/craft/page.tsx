import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Our craft | Rafu Calcutta", description: "How jamdani and gamcha cloth is woven." };

export default function Page() {
  return (
    <>
      <PageHeader title="Our craft" intro="Everything we sell starts on a handloom." />
      <Prose>
        <h2>Jamdani</h2>
        <p>
          Jamdani is a supplementary-weft technique. The weaver adds each motif by hand into the cloth as it is woven, without printing or embroidery. A single saree can take a long time to finish, which is why no two are exactly alike.
        </p>
        <h2>Gamcha</h2>
        <p>
          Gamcha is a handloom cotton with a checked weave. It is soft, absorbent and strong, and it gets better with washing. We use it for dresses, shirts, co-ords and kurtas.
        </p>
        <h2>What that means for you</h2>
        <ul>
          <li>Small variations in the weave are part of handloom, not flaws.</li>
          <li>Colours can differ slightly from your screen.</li>
          <li>Made-to-order pieces take longer because they are woven for you.</li>
        </ul>
        <p>
          Learn how to look after your piece in our <a href="/care">care guide</a>.
        </p>
      </Prose>
    </>
  );
}
