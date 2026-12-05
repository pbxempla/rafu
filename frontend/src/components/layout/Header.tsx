import Image from "next/image";
import Link from "next/link";

const primaryNav = ["Women", "Men", "Gamcha wear", "Jamdani"];
const categoryNav = [
  { label: "Ready to ship", highlight: true },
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
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <div className="mx-auto grid h-20 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-6">
        <nav aria-label="Primary" className="flex items-center gap-7 text-sm uppercase tracking-wide">
          {primaryNav.map((l) => (
            <Link key={l} href={`/${l.toLowerCase().replace(/\s+/g, "-")}`} className="hover:opacity-60">
              {l}
            </Link>
          ))}
          <Link href="/stores" className="flex items-center gap-1.5 normal-case hover:opacity-60">
            <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-current fill-none stroke-[1.5]" aria-hidden>
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            Find store
          </Link>
        </nav>

        <Link href="/" aria-label="Rafu Calcutta — home" className="justify-self-center">
          <Image src="/logo.png" alt="Rafu Calcutta" width={166} height={84} priority className="h-14 w-auto" />
        </Link>

        <div className="flex items-center justify-end gap-5">
          <form role="search" action="/search" className="flex h-10 w-64 overflow-hidden">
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

      <nav aria-label="Categories" className="border-t border-neutral-100">
        <ul className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-3 text-sm uppercase tracking-wide">
          {categoryNav.map((c) => (
            <li key={c.label}>
              <Link
                href={`/collections/${c.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={
                  c.highlight
                    ? "bg-[#762826] px-2 py-1 text-white"
                    : "hover:opacity-60"
                }
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
