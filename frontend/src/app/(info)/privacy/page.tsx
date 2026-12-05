import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Privacy policy | Rafu Calcutta" };

export default function Page() {
  return (
    <>
      <PageHeader title="Privacy policy" intro="What we collect, why, and the choices you have." />
      <Prose>
        <h2>What we collect</h2>
        <p>The details you give us when you order or contact us: your name, email, phone number and delivery address.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To process and deliver your order</li>
          <li>To answer your questions</li>
          <li>To email you about new collections, only if you have asked us to</li>
        </ul>
        <h2>Your bag</h2>
        <p>Your bag is saved in your own browser so it is still there when you come back. It is not sent to us until you check out.</p>
        <h2>Your choices</h2>
        <p>
          You can ask us to see, correct or delete your details at any time. <a href="/contact">Contact us</a> and we will help.
        </p>
      </Prose>
    </>
  );
}
