import { shipping } from "./site";

export function totals(subtotal: number) {
  const fee = subtotal === 0 || subtotal >= shipping.freeAbove ? 0 : shipping.flatFee;
  const toFree = Math.max(0, shipping.freeAbove - subtotal);
  return { fee, total: subtotal + fee, toFree, progress: Math.min(1, subtotal / shipping.freeAbove) };
}
