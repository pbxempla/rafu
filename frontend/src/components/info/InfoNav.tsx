"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export const infoGroups: { title: string; links: [string, string][] }[] = [
  {
    title: "Customer care",
    links: [
      ["Shipping & delivery", "/shipping"],
      ["Returns & exchanges", "/returns"],
      ["Customisation", "/customisation"],
      ["Size guide", "/size-guide"],
      ["Care instructions", "/care"],
      ["FAQs", "/faq"],
      ["Contact us", "/contact"],
    ],
  },
  {
    title: "About Rafu",
    links: [
      ["Our story", "/about"],
      ["Our craft", "/craft"],
      ["Lookbook", "/lookbook"],
      ["Buying guide", "/buying-guide"],
      ["Careers", "/careers"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms of use", "/terms"],
      ["Privacy policy", "/privacy"],
    ],
  },
];

export function InfoNav() {
  const path = usePathname();
  const router = useRouter();
  return (
    <nav aria-label="Help and information" className="md:sticky md:top-28">
      {infoGroups.map((g) => (
        <div key={g.title} className="mb-8 max-md:hidden">
          <h2 className="mb-4 text-xs uppercase tracking-[0.2em] text-neutral-500">{g.title}</h2>
          <ul className="space-y-1">
            {g.links.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  className={`block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
                    path === href ? "border-[#762826] text-black" : "border-transparent text-neutral-600 hover:border-neutral-300 hover:text-black"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {/* Mobile: compact select */}
      <label className="block md:hidden">
        <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-neutral-500">More help</span>
        <select
          value={path}
          onChange={(e) => router.push(e.target.value)}
          className="rounded w-full border border-neutral-300 bg-white px-4 py-3 text-sm"
          aria-label="Choose a help page"
        >
          {infoGroups.flatMap((g) => g.links).map(([label, href]) => (
            <option key={href} value={href}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </nav>
  );
}
