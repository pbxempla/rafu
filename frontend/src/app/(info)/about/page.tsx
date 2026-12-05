import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Our story | Rafu Calcutta", description: "Handwoven jamdani and gamcha wear from Calcutta." };

export default function Page() {
  return (
    <>
      <PageHeader title="Our story" intro="Rafu Calcutta makes clothes from two cloths Bengal knows well: the fine, hand-loomed jamdani and the everyday gamcha." />
      <Prose>
        <h2>Cloth with a place</h2>
        <p>
          Jamdani is woven one motif at a time, with the pattern added thread by thread as the cloth grows on the loom. The gamcha is the checked cotton towel found in almost every Bengali home. We think both deserve a place in your wardrobe.
        </p>
        <h2>Made to be worn, not kept</h2>
        <p>
          Our sarees, dresses, co-ord sets and kurta sets are cut for real life. They are light, breathable and made from handloom cloth that gets softer the longer you wear it.
        </p>
        <h2>Why Calcutta</h2>
        <p>
          The city is where the name, the cloth and the colours come from. Every piece carries a little of it.
        </p>
        <p>
          Want to see the work in person? <a href="/find-us">Find us</a> or <a href="/contact">get in touch</a>.
        </p>
      </Prose>
    </>
  );
}
