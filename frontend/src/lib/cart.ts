"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  key: string;
  wcKey?: string;
  productId: number;
  slug: string;
  name: string;
  price: number;
  colour: string;
  colourHex: string;
  art: "jamdani" | "gamcha";
  size: string;
  qty: number;
  readyToShip?: boolean;
};

type State = { items: CartItem[]; open: boolean };

const STORAGE_KEY = "rafu-cart-v1";
const EMPTY: State = { items: [], open: false };
let state: State = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) state = { items: JSON.parse(raw) as CartItem[], open: false };
  } catch {
    /* ignore corrupt storage */
  }
}

function set(next: State) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next.items));
  } catch {
    /* storage full / blocked */
  }
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  load();
  listeners.add(cb);
  // Items loaded from storage after hydration need to reach subscribers.
  queueMicrotask(cb);
  return () => listeners.delete(cb);
};
const getSnapshot = () => state;
const getServerSnapshot = () => EMPTY;

function syncWcCart(payload: Record<string, unknown>, onSynced?: (items: { key: string; id: number }[]) => void) {
  if (typeof window === "undefined") return;
  fetch("/api/wc/cart", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.items && onSynced) onSynced(data.items);
    })
    .catch(() => {
      /* background sync */
    });
}

export const cart = {
  add(item: Omit<CartItem, "key">) {
    const key = `${item.productId}|${item.size}|${item.colour}`;
    const existing = state.items.find((i) => i.key === key);
    const items = existing
      ? state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + item.qty, 10) } : i))
      : [...state.items, { ...item, key }];
    set({ items, open: state.open });
    syncWcCart({ action: "add", id: item.productId, quantity: item.qty }, (wcItems) => {
      const match = wcItems.find((w) => w.id === item.productId);
      if (match) {
        set({
          items: state.items.map((i) => (i.key === key ? { ...i, wcKey: match.key } : i)),
          open: state.open,
        });
      }
    });
  },
  setQty(key: string, qty: number) {
    const target = state.items.find((i) => i.key === key);
    set({
      items: qty <= 0 ? state.items.filter((i) => i.key !== key) : state.items.map((i) => (i.key === key ? { ...i, qty: Math.min(qty, 10) } : i)),
      open: state.open,
    });
    if (target?.wcKey) {
      syncWcCart(qty <= 0 ? { action: "remove", key: target.wcKey } : { action: "update", key: target.wcKey, quantity: qty });
    }
  },
  remove(key: string) {
    const target = state.items.find((i) => i.key === key);
    set({ items: state.items.filter((i) => i.key !== key), open: state.open });
    if (target?.wcKey) {
      syncWcCart({ action: "remove", key: target.wcKey });
    }
  },
  clear() {
    set({ items: [], open: state.open });
    syncWcCart({ action: "clear" });
  },
  openDrawer() {
    set({ items: state.items, open: true });
  },
  closeDrawer() {
    set({ items: state.items, open: false });
  },
};

export function useCart() {
  const s = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = s.items.reduce((n, i) => n + i.qty, 0);
  const subtotal = s.items.reduce((n, i) => n + i.qty * i.price, 0);
  return { items: s.items, open: s.open, count, subtotal };
}
