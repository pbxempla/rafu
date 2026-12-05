import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Careers | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Careers" intro="We are a small team that works closely with weavers and makers." />
      <Prose>
        <h2>Open roles</h2>
        <p>There are no open roles right now.</p>
        <p>
          If you would like to work with us anyway, email <a href={`mailto:${site.email}`}>{site.email}</a> with a short note about yourself and what you would like to do.
        </p>
      </Prose>
    </>
  );
}
