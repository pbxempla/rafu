import type { Metadata } from "next";
import { PageHeader, Prose } from "@/components/info/Prose";

export const metadata: Metadata = { title: "Size guide | Rafu Calcutta" };

// Measurements are in inches, body measurements. Confirm against the actual patterns before launch.
const rows = [
  ["XS", "32", "26", "35"],
  ["S", "34", "28", "37"],
  ["M", "36", "30", "39"],
  ["L", "38", "32", "41"],
  ["XL", "40", "34", "43"],
  ["XXL", "42", "36", "45"],
];

export default function Page() {
  return (
    <>
      <PageHeader title="Size guide" intro="Body measurements in inches. Sarees, stoles and dupattas are free size." />
      <div className="max-w-2xl overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <caption className="sr-only">Body measurements by size, in inches</caption>
          <thead>
            <tr className="border-b border-black text-xs uppercase tracking-[0.15em]">
              <th scope="col" className="py-3 pr-4 font-normal">Size</th>
              <th scope="col" className="py-3 pr-4 font-normal">Bust</th>
              <th scope="col" className="py-3 pr-4 font-normal">Waist</th>
              <th scope="col" className="py-3 font-normal">Hip</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([s, b, w, h]) => (
              <tr key={s} className="border-b border-neutral-200">
                <th scope="row" className="py-3 pr-4 font-normal">{s}</th>
                <td className="py-3 pr-4">{b}</td>
                <td className="py-3 pr-4">{w}</td>
                <td className="py-3">{h}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-12">
        <Prose>
          <h2>How to measure</h2>
          <ul>
            <li>
              <strong>Bust:</strong> around the fullest part of your chest, keeping the tape level.
            </li>
            <li>
              <strong>Waist:</strong> around the narrowest part of your waist.
            </li>
            <li>
              <strong>Hip:</strong> around the fullest part of your hips.
            </li>
          </ul>
          <p>Between two sizes? Choose the larger one, or ask us about <a href="/customisation">custom fitting</a>.</p>
        </Prose>
      </div>
    </>
  );
}
