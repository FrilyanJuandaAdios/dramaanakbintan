import Image from "next/image";
import Link from "next/link";
import { getPrograms } from "@/lib/content";

export const revalidate = 3600;
export const metadata = { title: "Program", description: "Workshop, screening, casting, dan kesempatan ikut produksi film bersama ADAB di Bintan." };

export default async function Program() {
  const programs = await getPrograms();
  return (
    <>
      <section className="bg-seat">
        <div className="wrap py-14 sm:py-24">
          <h1 className="h-page">Ikut bikin film</h1>
          <p className="mt-5 text-[19px]">Kebanyakan tidak butuh pengalaman.</p>
        </div>
      </section>
      <div className="wrap section grid gap-x-10 gap-y-14 md:grid-cols-2">
        {programs.map((p, i) => (
          <article key={p.id} id={p.id}>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[10px] bg-mist">
              <Image src={p.photo} alt={p.alt ?? ""} fill priority={i === 0} sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
            </div>
            <h2 className="mt-5 text-[1.75rem] font-black leading-tight tracking-[-0.02em]">{p.title}</h2>
            <p className="mt-2 max-w-[46ch]">{p.short}</p>
            <details className="group mt-2">
              <summary className="link inline-block cursor-pointer list-none py-2.5 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">Selengkapnya</span>
                <span className="hidden group-open:inline">Tutup</span>
              </summary>
              <div className="space-y-5 pb-4 pt-2">
                <p>{p.text}</p>
                {p.does?.length > 0 && <div><h3 className="font-bold">Yang kamu lakukan</h3><ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-seat">{p.does.map((d, i) => <li key={i}>{d}</li>)}</ul></div>}
                {p.gets?.length > 0 && <div><h3 className="font-bold">Yang kamu dapat</h3><ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-seat">{p.gets.map((d, i) => <li key={i}>{d}</li>)}</ul></div>}
                {p.audience && <p><strong>Untuk siapa?</strong> {p.audience}</p>}
              </div>
            </details>
            <Link href={`/kontak?program=${encodeURIComponent(p.form || p.title)}`} aria-label={`Daftar ${p.title}`} className="btn btn-seat mt-3">Daftar</Link>
          </article>
        ))}
      </div>
    </>
  );
}
