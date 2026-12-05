export function TopBar({ message = "Free shipping across India on orders above ₹5,000" }: { message?: string }) {
  return (
    <div className="bg-black px-4 py-2 text-center text-xs tracking-wide text-white">
      {message}
    </div>
  );
}
