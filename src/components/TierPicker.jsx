"use client";
import { rupiah, tierLeft } from "@/lib/format";

export default function TierPicker({ tiers, value, onChange }) {
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">Pilih paket dukungan</legend>
      {tiers.map((t) => {
        const left = tierLeft(t);
        const on = t.id === value;
        return (
          <label
            key={t.id}
            className={`block rounded-md px-4 py-3.5 focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-seat ${
              left === 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer"
            } ${on ? "bg-ink text-white" : "bg-mist hover:bg-[#e6e6e6]"}`}
          >
            <span className="flex items-baseline justify-between gap-4">
              <input type="radio" name="paket" value={t.id} checked={on} disabled={left === 0} onChange={() => onChange(t.id)} className="sr-only" />
              <span className="text-lg font-bold">{t.name}</span>
              <span className="font-bold">{rupiah(t.price)}</span>
            </span>
            {on && <span className="mt-1.5 block leading-snug">{t.perk}</span>}
            {left !== null && (
              <span className={`mt-1 block text-[15px] ${on ? "text-[#c8c8c8]" : "text-ash"}`}>
                {left ? `Sisa ${left} dari ${t.limit}` : "Sudah habis"}
              </span>
            )}
          </label>
        );
      })}
    </fieldset>
  );
}
