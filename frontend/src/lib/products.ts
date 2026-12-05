// Placeholder catalogue. Replaced by WooCommerce products later
// (ready-to-ship will map to a product tag or in-stock-with-no-lead-time flag).
export type MockProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  readyToShip: boolean;
  tone: string;
};

export const mockProducts: MockProduct[] = [
  { id: 1, name: "Jamdani Saree — Indigo", category: "Jamdani sarees", price: 14500, readyToShip: true, tone: "bg-indigo-200" },
  { id: 2, name: "Jamdani Saree — Ivory", category: "Jamdani sarees", price: 16800, readyToShip: false, tone: "bg-amber-100" },
  { id: 3, name: "Gamcha Wrap Dress", category: "Gamcha dresses", price: 6200, readyToShip: true, tone: "bg-red-200" },
  { id: 4, name: "Gamcha Co-ord Set", category: "Co-ord sets", price: 7400, readyToShip: false, tone: "bg-rose-100" },
  { id: 5, name: "Gamcha Kurta Set", category: "Kurta sets", price: 5800, readyToShip: true, tone: "bg-stone-300" },
  { id: 6, name: "Jamdani Stole", category: "Dupattas & stoles", price: 3200, readyToShip: false, tone: "bg-teal-100" },
  { id: 7, name: "Jamdani Dupatta", category: "Dupattas & stoles", price: 4100, readyToShip: true, tone: "bg-orange-200" },
  { id: 8, name: "Gamcha Shirt Dress", category: "Gamcha dresses", price: 6900, readyToShip: false, tone: "bg-sky-100" },
];
