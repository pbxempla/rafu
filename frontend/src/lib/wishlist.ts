"use client";

import { useSyncExternalStore } from "react";

const KEY = "rafu-wishlist-v1";
const EMPTY: number[] = [];
let ids: number[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) ids = JSON.parse(raw) as number[];
  } catch {
    /* ignore corrupt storage */
  }
}

function set(next: number[]) {
  ids = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked */
  }
  listeners.forEach((l) => l());
}

const subscribe = (cb: () => void) => {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const wishlist = {
  toggle(id: number) {
    set(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  },
  clear() {
    set([]);
  },
};

export function useWishlist() {
  const list = useSyncExternalStore(subscribe, () => ids, () => EMPTY);
  return { ids: list, count: list.length, has: (id: number) => list.includes(id) };
}
