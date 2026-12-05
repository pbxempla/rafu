"use client";

import { useReadyToShip } from "@/components/ReadyToShipContext";

export function ReadyToShipToggle() {
  const { readyToShip, setReadyToShip } = useReadyToShip();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={readyToShip}
      onClick={() => setReadyToShip(!readyToShip)}
      className="flex items-center gap-2 whitespace-nowrap uppercase tracking-wide"
    >
      <span
        className={`relative h-5 w-9 rounded-full transition-colors ${
          readyToShip ? "bg-[#762826]" : "bg-neutral-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${
            readyToShip ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
      Ready to ship
    </button>
  );
}
