const defaultMessages = [
  "Free shipping across India on orders above ₹5,000",
  "Handwoven Jamdani & Gamcha wear from Calcutta",
  "Ready-to-ship styles dispatched within 24 hours",
];

export function TopBar({ messages = defaultMessages }: { messages?: string[] }) {
  // Track holds two identical halves so the -50% loop is seamless.
  const half = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {messages.map((m) => (
        <li key={m} className="flex items-center whitespace-nowrap px-10">
          {m}
          <span className="ml-20 text-[#c0504d]" aria-hidden>
            ●
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden bg-black py-2 text-xs tracking-wide text-white">
      <div className="marquee-track">
        {half(false)}
        {half(true)}
      </div>
    </div>
  );
}
