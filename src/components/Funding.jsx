import SeatMap from "./SeatMap";
import { fundingOf, rupiah } from "@/lib/format";

export default function Funding({ film }) {
  const f = fundingOf(film);
  return (
    <div>
      <SeatMap percent={f.percent} />
      <p className="mt-7 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black leading-none tracking-[-0.025em]">{rupiah(f.raised)}</p>
      <p className="mt-2 text-[#b8b8b8]">
        dari {rupiah(f.target)}, {f.daysLeft ? `sisa ${f.daysLeft} hari` : "pendanaan ditutup"}{film.campaign.demo && " (angka contoh)"}
      </p>
    </div>
  );
}
