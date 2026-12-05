"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const field = "rounded w-full border border-neutral-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-black";

/** No backend yet: the form opens the visitor's email app with the message filled in. */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\nName: ${d.get("name")}\nOrder number: ${d.get("order") || "n/a"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={submit} className="max-w-xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-neutral-600">Your name</label>
          <input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="order" className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-neutral-600">Order number (optional)</label>
          <input id="order" name="order" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-neutral-600">Subject</label>
        <input id="subject" name="subject" required className={field} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-neutral-600">Message</label>
        <textarea id="message" name="message" required rows={6} className={field} />
      </div>
      <button type="submit" className="rounded bg-black px-10 py-4 text-sm uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#762826]">
        Send message
      </button>
      {sent && (
        <p role="status" className="text-sm text-neutral-600">
          Your email app should have opened with your message. If it did not, write to us at {site.email}.
        </p>
      )}
    </form>
  );
}
