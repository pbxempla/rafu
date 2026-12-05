import { formatINR } from "@/lib/format";
import { totals } from "@/lib/totals";

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const { toFree, progress } = totals(subtotal);
  return (
    <div>
      <p className="text-sm">
        {toFree === 0 ? "You've unlocked free shipping." : <>Add <strong className="font-medium">{formatINR(toFree)}</strong> more for free shipping.</>}
      </p>
      <div className="rounded-full mt-2 h-1 overflow-hidden bg-neutral-200" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} aria-label="Progress to free shipping">
        <div className="h-full origin-left bg-[#762826] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
}
