import Image from "next/image";
import Link from "next/link";
import { HideOnScroll } from "./HideOnScroll";
import { MobileMenu } from "./MobileMenu";
import { ReadyToShipToggle } from "./ReadyToShipToggle";

const primaryNav = ["Women", "Men", "Gamcha wear", "Jamdani"];
const categoryNav = [
  { label: "Jamdani sarees" },
  { label: "Gamcha dresses" },
  { label: "Co-ord sets" },
  { label: "Kurta sets" },
  { label: "Dupattas & stoles" },
  { label: "Bestsellers" },
  { label: "New" },
  { label: "Sale" },
];

const icon = "h-6 w-6 stroke-current fill-none stroke-[1.5]";

export function Header() {
  return (
    <HideOnScroll className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="site-container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
        <MobileMenu
          primary={[
            ...primaryNav.map((l) => ({ label: l, href: `/${l.toLowerCase().replace(/\s+/g, "-")}` })),
            ...categoryNav.map((c) => ({ label: c.label, href: `/collections/${c.label.toLowerCase().replace(/\s+/g, "-")}` })),
          ]}
          secondary={[
            { label: "Find us", href: "/find-us" },
            { label: "Account", href: "/account" },
          ]}
        />
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm uppercase tracking-wide md:flex">
          {primaryNav.map((l) => (
            <Link key={l} href={`/${l.toLowerCase().replace(/\s+/g, "-")}`} className="hover:opacity-60">
              {l}
            </Link>
          ))}
          <Link href="/find-us" className="flex items-center gap-1.5 normal-case hover:opacity-60">
            <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none stroke-[1.5]" aria-hidden>
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Find us
          </Link>
        </nav>

        <Link href="/" aria-label="Rafu Calcutta — home" className="justify-self-center">
          <Image src="/logo.png" alt="Rafu Calcutta" width={166} height={84} priority className="h-10 w-auto md:h-14" />
        </Link>

        <div className="flex items-center justify-end gap-4 md:gap-5">
          <form role="search" action="/search" className="hidden h-10 w-64 overflow-hidden md:flex">
            <input
              name="q"
              placeholder="Search for products"
              aria-label="Search"
              className="min-w-0 flex-1 bg-neutral-100 px-3 text-sm outline-none"
            />
            <button className="flex w-10 items-center justify-center bg-black text-white" aria-label="Search">
              <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none stroke-[1.5]" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
            </button>
          </form>
          <Link href="/account" aria-label="Account">
            <svg viewBox="0 0 24 24" className={icon} aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="10" r="3" />
              <path d="M6.5 18.5c1.5-2.5 3.2-3.5 5.5-3.5s4 1 5.5 3.5" />
            </svg>
          </Link>
          <Link href="/cart" aria-label="Cart">
            <svg viewBox="0 0 24 24" className={icon} aria-hidden>
              <path d="M5 8h14l-1 12H6L5 8Z" />
              <path d="M9 8a3 3 0 0 1 6 0" />
            </svg>
          </Link>
        </div>
      </div>

      <form role="search" action="/search" className="site-container flex h-10 overflow-hidden pb-0 md:hidden">
        <input
          name="q"
          placeholder="Search for products"
          aria-label="Search"
          className="min-w-0 flex-1 bg-neutral-100 px-3 text-sm outline-none"
        />
        <button className="flex w-10 items-center justify-center bg-black text-white" aria-label="Search">
          <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none stroke-[1.5]" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </button>
      </form>

      <nav aria-label="Categories" className="border-t border-neutral-100">
        <ul className="site-container flex items-center gap-6 overflow-x-auto whitespace-nowrap py-3 text-xs uppercase tracking-wide [scrollbar-width:none] md:justify-between md:gap-0 md:overflow-visible md:text-sm [&::-webkit-scrollbar]:hidden">
          <li>
            <ReadyToShipToggle />
          </li>
          {categoryNav.map((c) => (
            <li key={c.label}>
              <Link
                href={`/collections/${c.label.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:opacity-60"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </HideOnScroll>
  );
}
