import type { CSSProperties } from "react";
import type { Product } from "@/lib/products";

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

const motif = (stroke: string, size: number) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 56 56' fill='none' stroke='${stroke}' stroke-opacity='.7' stroke-width='1.4'><path d='M28 6 50 28 28 50 6 28Z'/><path d='M28 16 40 28 28 40 16 28Z'/><circle cx='28' cy='28' r='3' fill='${stroke}' fill-opacity='.7'/></svg>`,
  )}")`;

/** Placeholder product imagery: the fabric pattern in the chosen colour. `view` fakes different shots. */
export function artStyle(art: Product["art"], hex: string, view = 0): CSSProperties {
  const light = lum(hex) > 0.6;
  const ink = light ? "#5b4a2f" : "#f1d9b5";
  const scale = [1, 2.2, 0.7, 1.4][view % 4];
  if (art === "jamdani") {
    return { backgroundColor: hex, backgroundImage: motif(ink, Math.round(56 * scale)), backgroundSize: `${Math.round(56 * scale)}px` };
  }
  const line = light ? "rgba(60,40,30,.55)" : "rgba(246,234,215,.5)";
  const gap = Math.round(46 * scale);
  return {
    backgroundColor: hex,
    backgroundImage: `repeating-linear-gradient(90deg, ${line} 0 ${Math.round(5 * scale)}px, transparent ${Math.round(5 * scale)}px ${gap}px), repeating-linear-gradient(0deg, ${line} 0 ${Math.round(5 * scale)}px, transparent ${Math.round(5 * scale)}px ${gap}px)`,
  };
}

export function ProductArt({
  product,
  hex,
  view = 0,
  className = "",
}: {
  product: Pick<Product, "art" | "name">;
  hex: string;
  view?: number;
  className?: string;
}) {
  return (
    <div role="img" aria-label={product.name} className={`rounded content-image relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 transition-colors duration-500" style={artStyle(product.art, hex, view)} />
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20" />
    </div>
  );
}
