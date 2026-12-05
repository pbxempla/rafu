import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Shop",
    links: [
      ["Women", "/collections/women"],
      ["Men", "/collections/men"],
      ["Jamdani", "/collections/jamdani"],
      ["Gamcha wear", "/collections/gamcha-wear"],
      ["Ready to ship", "/collections/ready-to-ship"],
      ["Bestsellers", "/collections/bestsellers"],
      ["Sale", "/collections/sale"],
    ],
  },
  {
    title: "About Rafu",
    links: [
      ["Our story", "/about"],
      ["Our craft", "/craft"],
      ["Lookbook", "/lookbook"],
      ["Find us", "/find-us"],
      ["Buying guide", "/buying-guide"],
      ["Careers", "/careers"],
    ],
  },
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
];

const linkRows: { title: string; links: [string, string][] }[] = [
  {
    title: "Latest collection",
    links: [
      ["The Jamdani Edit", "/collections/jamdani"],
      ["Gamcha Reimagined", "/collections/gamcha-wear"],
      ["Gifting", "/collections/gifting"],
    ],
  },
  {
    title: "New arrivals",
    links: [
      ["Latest sarees", "/collections/jamdani-sarees"],
      ["Latest dresses", "/collections/gamcha-dresses"],
      ["New arrivals", "/collections/new"],
    ],
  },
  {
    title: "Best sellers",
    links: [
      ["Best selling jamdani", "/collections/jamdani"],
      ["Best selling gamcha wear", "/collections/gamcha-wear"],
    ],
  },
  {
    title: "Quick links",
    links: [
      ["Sarees", "/collections/jamdani-sarees"],
      ["Dupattas & stoles", "/collections/dupattas-stoles"],
      ["Co-ord sets", "/collections/co-ord-sets"],
      ["Gifting", "/collections/gifting"],
      ["Sale", "/collections/sale"],
    ],
  },
];

const ic = "h-5 w-5 fill-none stroke-current stroke-[1.5]";
const social: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: site.social.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className={ic} aria-hidden>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: site.social.facebook,
    icon: (
      <svg viewBox="0 0 24 24" className={ic} aria-hidden>
        <path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5H14V9.2c0-.5.3-.7 0-.7Z" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: site.social.pinterest,
    icon: (
      <svg viewBox="0 0 24 24" className={ic} aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M11 16.5 12.5 9.5M9.5 12.3c-.3-2.4 1.2-3.8 3-3.8 1.7 0 2.7 1.2 2.5 2.8-.2 1.6-1.1 2.7-2.3 2.7-.8 0-1.3-.5-1.3-1.2" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: site.social.youtube,
    icon: (
      <svg viewBox="0 0 24 24" className={ic} aria-hidden>
        <rect x="3" y="6" width="18" height="12" rx="3.5" />
        <path d="m10.5 9.5 4 2.5-4 2.500Z" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: site.social.whatsapp,
    icon: (
      <svg viewBox="0 0 24 24" className={ic} aria-hidden>
        <path d="M4 20l1.2-4A8 8 0 1 1 8 18.800L4 20Z" />
        <path d="M9.5 8.500c0 3 2 5 5 5l.800-1.3-1.8-1-.8.7a3 3 0 0 1-1.3-1.300l.7-.8-1-1.8-1.6.5Z" />
      </svg>
    ),
  },
];

const features: { label: string; icon: ReactNode }[] = [
  {
    label: "24x7 customer support",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-[1.5]" aria-hidden>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19c0 1.5-1.5 2-4 2" />
      </svg>
    ),
  },
  {
    label: "Free shipping*",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-[1.5]" aria-hidden>
        <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
        <circle cx="7" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    ),
  },
  {
    label: "Easy returns*",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-[1.5]" aria-hidden>
        <path d="M5 8h10a5 5 0 0 1 0 10H8" />
        <path d="M8 4 4 8l4 4" />
      </svg>
    ),
  },
  {
    label: "Custom fitting",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current stroke-[1.5]" aria-hidden>
        <path d="M3 16 16 3l5 5L8 21l-5 0Z" />
        <path d="m7 12 2 2M10 9l2 2M13 6l2 2" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="mt-20 bg-neutral-100 text-neutral-700">
      <div className="site-container py-14">
        <Reveal className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_1fr_1fr_1.2fr] md:gap-x-10">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-black">{col.title}</h3>
              <ul className="space-y-3 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href} className="transition-colors hover:text-black">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-5 text-xs uppercase tracking-[0.2em] text-black">Follow us</h3>
            <ul className="flex gap-3">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-black transition-colors hover:border-black hover:bg-black hover:text-white"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-black">Chat with us</h3>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-black">
                  {site.phone}
                </a>
              </div>
              <div className="border-l border-neutral-300 pl-6">
                <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-black">Email us on</h3>
                <a href={`mailto:${site.email}`} className="break-all hover:text-black">
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-12 space-y-5 border-t border-neutral-300 pt-8">
          {linkRows.map((row) => (
            <div key={row.title}>
              <h3 className="mb-2 text-xs uppercase tracking-[0.15em] text-black">{row.title}</h3>
              <ul className="flex flex-wrap text-[13px]">
                {row.links.map(([label, href]) => (
                  <li key={label} className="border-l border-neutral-300 px-3 first:border-l-0 first:pl-0">
                    <Link href={href} className="transition-colors hover:text-black">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <Reveal className="mt-12 grid grid-cols-2 gap-8 border-t border-neutral-300 pt-10 md:grid-cols-4">
          {features.map((f) => (
            <div key={f.label} className="flex items-center gap-4 text-black">
              {f.icon}
              <span className="text-base leading-snug">{f.label}</span>
            </div>
          ))}
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500 max-md:flex-col">
          <ul className="flex gap-6">
            <li><Link href="/terms" className="hover:text-black">Terms of use</Link></li>
            <li><Link href="/privacy" className="hover:text-black">Privacy policy</Link></li>
          </ul>
          <p>
            © {site.year} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
