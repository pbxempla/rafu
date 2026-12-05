import type { ReactNode } from "react";
import { InfoNav } from "@/components/info/InfoNav";

export default function InfoLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-container grid gap-10 py-10 md:grid-cols-[220px_1fr] md:gap-16 md:py-16">
      <InfoNav />
      <main>{children}</main>
    </div>
  );
}
