"use client";

import { useWishlist, wishlist } from "@/lib/wishlist";

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 stroke-current stroke-[1.5] ${filled ? "animate-[heart-pop_400ms_cubic-bezier(.22,1,.36,1)] fill-[#762826] text-[#762826]" : "fill-none"}`} aria-hidden>
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.600a4.3 4.3 0 0 1 7.5 2.700c0 5.6-7.5 10.2-7.5 10.200Z" />
    </svg>
  );
}

/** Round heart that sits on a product image. */
export function WishlistButton({ productId, name }: { productId: number; name: string }) {
  const { has } = useWishlist();
  const saved = has(productId);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onClick={() => wishlist.toggle(productId)}
      className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-black transition-colors hover:bg-white"
    >
      <Heart filled={saved} />
    </button>
  );
}

/** Text version used on the product page. */
export function WishlistTextButton({ productId, name }: { productId: number; name: string }) {
  const { has } = useWishlist();
  const saved = has(productId);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      onClick={() => wishlist.toggle(productId)}
      className="flex items-center gap-2 self-start text-sm underline-offset-4 hover:underline"
    >
      <Heart filled={saved} />
      {saved ? "Saved to wishlist" : "Add to wishlist"}
    </button>
  );
}
