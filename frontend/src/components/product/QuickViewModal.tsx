"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Product } from "@/lib/products";
import { ProductView } from "./ProductView";

export function QuickViewModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center md:items-center md:p-6" data-lenis-prevent>
      <div className="animate-[fade-in_300ms_ease-out] absolute inset-0 bg-black/55" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        className="animate-[modal-in_500ms_cubic-bezier(.22,1,.36,1)] rounded-t-md md:rounded-md relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain bg-white p-5 md:p-8"
      >
        <button ref={closeRef} type="button" aria-label="Close quick view" onClick={onClose} className="rounded absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center bg-white/90 hover:bg-neutral-100">
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[1.5]" aria-hidden>
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
        <ProductView product={product} variant="modal" onNavigate={onClose} />
      </div>
    </div>,
    document.body,
  );
}
