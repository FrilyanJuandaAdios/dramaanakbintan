"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TierPicker from "./TierPicker";
import { rupiah } from "@/lib/format";

// Fase 1: alur tampilan saja. Tidak ada data yang dikirim dan tidak ada uang yang ditarik.
export default function Checkout({ film, tiers, initial }) {
  const [tierId, setTierId] = useState(initial);
  const [name, setName] = useState("");
  const [hidden, setHidden] = useState(false);
  const [done, setDone] = useState(false);
  const ticket = useRef(null);
  const tier = tiers.find((t) => t.id === tierId);
  const credit = hidden ? "Pendukung anonim" : name.trim();

  useEffect(() => {
    if (done) {
      window.scrollTo(0, 0);
      ticket.current?.focus();
    }
  }, [done]);

  if (done) {
    return (
      <section className="bg-ink text-white">
        <div className="wrap flex flex-col items-center py-12 sm:py-20">
          <h1 ref={ticket} tabIndex={-1} className="h-sec text-center outline-none">Kursimu sudah kami simpan</h1>
          <p className="mt-4 max-w-[46ch] text-center">Ini contoh tiket yang diterima pendukung. Pembayaran belum aktif, jadi tidak ada uang yang ditarik.</p>
          <div className="mt-10 grid w-full max-w-[720px] overflow-hidden rounded-[10px] bg-white text-ink sm:grid-cols-[200px_1fr]">
            <div className="relative h-[180px] sm:h-auto">
              <Image src={film.still} alt="" fill sizes="(min-width: 640px) 200px, 100vw" className="object-cover object-[50%_20%]" />
            </div>
            <div className="relative border-t-[3px] border-dashed border-ink p-6 sm:border-l-[3px] sm:border-t-0 sm:p-8">
              <p className="text-[2.75rem] font-black leading-none tracking-[-0.03em]">{film.title}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
                {[["Nama di credit", credit], ["Paket", tier.name], ["Dukungan", rupiah(tier.price)], ["Tayang", film.year]].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="min-w-0"><dt className="text-[15px] text-ash">{k}</dt><dd className="break-words text-lg font-bold leading-snug">{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href={`/film/${film.slug}`} className="btn btn-seat">Kembali ke {film.title}</Link>
            <button type="button" onClick={() => setDone(false)} className="btn btn-line-dark">Ubah dukungan</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <form
      className="wrap pb-16 pt-6 sm:pb-24 sm:pt-10"
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <Link href={`/film/${film.slug}`} className="link inline-block py-2">Kembali ke {film.title}</Link>
      <h1 className="mt-4 text-[clamp(2.25rem,5.4vw,4rem)] font-black leading-[1.02] tracking-[-0.03em]">Dukung {film.title}</h1>
      <p className="mt-4 inline-block rounded-md bg-mist px-4 py-3">Pratinjau desain, pembayaran belum aktif.</p>

      <div className="mt-10 grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_360px]">
        <div className="space-y-12">
          <section>
            <h2 className="h-item mb-4">Pilih paket</h2>
            <TierPicker tiers={tiers} value={tierId} onChange={setTierId} />
          </section>

          <section>
            <h2 className="h-item mb-4">Data kamu</h2>
            <div className="space-y-5">
              <div>
                <label htmlFor="nama" className="label">Nama untuk credit film</label>
                <input id="nama" autoComplete="name" required={!hidden} disabled={hidden} value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="field disabled:bg-mist" />
                <label className="mt-2 flex min-h-[44px] items-center gap-3">
                  <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} className="h-5 w-5 accent-ink" />
                  Jangan tampilkan namaku
                </label>
              </div>
              <div>
                <label htmlFor="wa" className="label">Nomor WhatsApp</label>
                <input id="wa" type="tel" inputMode="tel" autoComplete="tel" required placeholder="0812xxxx" className="field" />
              </div>
            </div>
          </section>
        </div>

        <aside>
          <div className="rounded-[10px] bg-ink p-6 text-white lg:sticky lg:top-[92px]">
            <h2>Paket {tier.name}</h2>
            <p className="mt-1 text-[2rem] font-black leading-tight tracking-[-0.02em]">{rupiah(tier.price)}</p>
            <button className="btn btn-seat mt-6 w-full">Lihat contoh tiket</button>
            <p className="mt-4 text-[15px] text-[#c8c8c8]">Kalau target tidak tercapai, uangmu kembali.</p>
          </div>
        </aside>
      </div>
    </form>
  );
}
