"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Ctx = { readyToShip: boolean; setReadyToShip: (v: boolean) => void };
const ReadyToShipContext = createContext<Ctx | null>(null);

export function ReadyToShipProvider({ children }: { children: ReactNode }) {
  const [readyToShip, setReadyToShip] = useState(false);
  return (
    <ReadyToShipContext value={{ readyToShip, setReadyToShip }}>{children}</ReadyToShipContext>
  );
}

export function useReadyToShip() {
  const ctx = useContext(ReadyToShipContext);
  if (!ctx) throw new Error("useReadyToShip must be used inside ReadyToShipProvider");
  return ctx;
}
