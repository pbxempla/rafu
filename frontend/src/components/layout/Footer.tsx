"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

const shopLinks: [string, string][] = [
  ["New Arrivals", "/collections/new"],
  ["Bestsellers", "/collections/bestsellers"],
  ["Jamdani", "/collections/jamdani"],
  ["Gamcha Wear", "/collections/gamcha-wear"],
  ["Ready to Ship", "/collections/ready-to-ship"],
  ["Sale", "/collections/sale"],
];

const supportLinks: [string, string][] = [
  ["FAQs", "/faq"],
  ["Shipping & Delivery", "/shipping"],
  ["Returns & Exchanges", "/returns"],
  ["Size Guide", "/size-guide"],
  ["Contact Us", "/contact"],
];

const social: { label: string; href: string; iconSrc: string }[] = [
  { label: "Facebook", href: site.social.facebook, iconSrc: "/social/facebook.svg" },
  { label: "Instagram", href: site.social.instagram, iconSrc: "/social/instagram.svg" },
  { label: "Pinterest", href: site.social.pinterest, iconSrc: "/social/pinterest.svg" },
  { label: "YouTube", href: site.social.youtube, iconSrc: "/social/youtube.svg" },
  { label: "WhatsApp", href: site.social.whatsapp, iconSrc: "/social/whatsapp.svg" },
];

const features: { title: string; subtitle: string; icon: ReactNode }[] = [
  {
    title: "Fast & Secure Delivery",
    subtitle: "Free shipping on eligible orders.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.6]" aria-hidden>
        <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
        <circle cx="7" cy="17.5" r="1.8" />
        <circle cx="17" cy="17.5" r="1.8" />
      </svg>
    ),
  },
  {
    title: "Custom Fitting",
    subtitle: "Tailored to your measurements.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.6]" aria-hidden>
        <path d="M3 16 16 3l5 5L8 21l-5 0Z" />
        <path d="m7 12 2 2M10 9l2 2M13 6l2 2" />
      </svg>
    ),
  },
  {
    title: "Easy Return Policy",
    subtitle: "Hassle-free returns & exchanges.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.6]" aria-hidden>
        <path d="M5 8h10a5 5 0 0 1 0 10H8" />
        <path d="M8 4 4 8l4 4" />
      </svg>
    ),
  },
  {
    title: "Pro Quality Support",
    subtitle: "24/7 dedicated customer support.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-[1.6]" aria-hidden>
        <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19c0 1.5-1.5 2-4 2" />
      </svg>
    ),
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="mt-20 border-t border-neutral-200 bg-white text-neutral-600">
      {/* Top Feature Bar */}
      <div className="border-b border-neutral-200">
        <div className="site-container py-10">
          <Reveal className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title} className="group flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-colors group-hover:bg-[#C2080C] group-hover:text-white">
                  {f.icon}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-neutral-900">{f.title}</h3>
                  <p className="mt-0.5 text-xs text-neutral-500">{f.subtitle}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="site-container py-14">
        <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr]">
          {/* Brand & Social */}
          <div>
            <Link href="/" aria-label={`${site.name} — home`} className="inline-block">
              <Image
                src="/logo.png"
                alt={site.name}
                width={166}
                height={84}
                className="h-16 w-auto md:h-20"
              />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
              Handcrafted Jamdani &amp; Gamcha wear, woven with heritage in Calcutta.
            </p>
            <div className="mt-6">
              <p className="mb-3 text-xs font-medium text-neutral-500">Follow us on</p>
              <ul className="flex items-center gap-2.5">
                {social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={s.label}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 transition-colors hover:bg-[#C2080C]"
                    >
                      <Image
                        src={s.iconSrc}
                        alt=""
                        width={16}
                        height={16}
                        className="h-4 w-4 transition-all group-hover:brightness-0 group-hover:invert"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Shop Column */}
          <nav aria-label="Shop">
            <h3 className="mb-4 text-sm font-semibold text-neutral-900">Shop</h3>
            <ul className="space-y-3 text-sm">
              {shopLinks.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-neutral-900">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Support Column */}
          <nav aria-label="Support">
            <h3 className="mb-4 text-sm font-semibold text-neutral-900">Support</h3>
            <ul className="space-y-3 text-sm">
              {supportLinks.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="transition-colors hover:text-neutral-900">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-base font-semibold text-neutral-900">Subscribe to our Newsletter</h3>
            <p className="mt-1.5 text-sm text-neutral-500">
              Sign up for latest news, collections, and updates from {site.name}.
            </p>
            <form onSubmit={handleSubscribe} className="mt-5 space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-900 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#C2080C]"
              >
                {subscribed ? "Subscribed!" : "Subscribe"}
              </button>
            </form>
          </div>
        </Reveal>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-200">
        <div className="site-container flex flex-col items-center justify-between gap-4 py-6 text-xs text-neutral-500 sm:flex-row">
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/terms" className="transition-colors hover:text-neutral-900">
                Terms of use
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition-colors hover:text-neutral-900">
                Privacy policy
              </Link>
            </li>
          </ul>

          <p>
            &copy; Copyright {site.year} - {site.name}.
          </p>

          <div className="flex items-center gap-5" aria-label="Accepted payment methods">
            <Image src="/payments/mastercard.svg" alt="Mastercard" width={44} height={28} className="h-7 w-auto" />
            <Image src="/payments/visa.svg" alt="Visa" width={56} height={28} className="h-7 w-auto" />
            <Image src="/payments/upi.svg" alt="UPI" width={60} height={28} className="h-6 w-auto" />
            <Image src="/payments/amex.svg" alt="American Express" width={44} height={28} className="h-7 w-auto" />
            <Image src="/payments/razorpay.svg" alt="Razorpay" width={96} height={28} className="h-7 w-auto" />
          </div>
        </div>
      </div>
    </footer>
  );
}
