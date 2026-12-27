"use client";
import { useState } from "react";
import Link from "next/link";
import TierPicker from "./TierPicker";
import { firstTier } from "@/lib/format";

export default function SupportPanel({ slug, tiers }) {
  const [tier, setTier] = useState(() => firstTier(tiers));
  const name = tiers.find((t) => t.id === tier).name;
  return (
    <div id="paket" className="scroll-mt-24 lg:sticky lg:top-[92px]">
      <h2 className="h-item mb-4">Mau ikut sebagai apa?</h2>
      <TierPicker tiers={tiers} value={tier} onChange={setTier} />
      <Link href={`/film/${slug}/dukung?paket=${tier}`} className="btn btn-seat mt-4 w-full">Ikut sebagai {name}</Link>
      <p className="mt-3 text-[15px] text-ash">Kalau target tidak tercapai, uangmu kembali.</p>
    </div>
  );
}
