import Image from "next/image";
import Fold from "@/components/Fold";
import { getSite, getTeam, getTentang } from "@/lib/content";

export const revalidate = 3600;
export const metadata = { title: "Tentang", description: "ADAB Productions, rumah produksi film dari Bintan. Cerita, visi, tim, dan rencana kami." };

export default async function Tentang() {
  const [page, team, site] = await Promise.all([getTentang(), getTeam(), getSite()]);
  const { pillars, vision, missions, roadmap, reels } = page;
  return (
    <>
      <section className="overflow-hidden bg-seat">
        <div className="wrap grid items-end gap-x-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="pt-10 sm:pt-16 lg:self-center lg:py-24">
            <h1 className="h-page">Drama Anak Bintan</h1>
            <p className="mt-6 max-w-[30ch] text-balance text-[19px]">{page.motto}</p>
          </div>
          <Image src="/img/bts/tim-potong.webp" alt="Tim ADAB dan anak-anak pemain film bersorak bersama" width={1138} height={630} priority sizes="(min-width: 1024px) 640px, 100vw" className="mt-8 h-auto w-full" />
        </div>
      </section>

      <section className="wrap section grid items-center gap-x-20 gap-y-9 lg:grid-cols-2">
        <Image src={page.storyPhoto} alt={page.storyPhotoAlt ?? ""} width={1100} height={1467} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-square h-auto w-full rounded-[10px] object-cover" />
        <div>
          <h2 className="h-sec">{page.storyTitle}</h2>
          <p className="mt-6 max-w-[46ch] text-[19px]">
            {page.storyText}
          </p>
        </div>
      </section>

      {pillars.length > 0 && <section className="bg-ink text-white">
        <div className="wrap section">
          <h2 className="h-sec">Pilar ADAB</h2>
          <ul className="mt-9 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {pillars.map((p, i) => <li key={i}><h3 className="h-item text-seat">{p.title}</h3><p className="mt-2 max-w-[36ch]">{p.text}</p></li>)}
          </ul>
        </div>
      </section>}

      <section className="wrap section">
        <h2 className="h-sec">Tim kami</h2>
        <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
          {team.map((m) => (
            <li key={m.id}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-mist">
                <Image src={m.photo} alt="" fill sizes="(min-width: 1024px) 215px, 50vw" className="object-cover grayscale" style={{ objectPosition: m.focus }} />
              </div>
              <h3 className="mt-3 font-bold leading-snug">{m.name}</h3>
              <p className="text-[15px] leading-snug text-ash">{m.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h-sec">Ke mana kami menuju</h2>
          <p className="mb-10 mt-6 max-w-[44ch] text-[clamp(1.25rem,2.2vw,1.625rem)] font-medium leading-[1.35]">{vision}</p>
          {missions.length > 0 && <Fold title="Misi kami">
            <ul className="max-w-[68ch] list-disc space-y-2 pl-5 marker:text-seat">
              {missions.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
          </Fold>}
          {roadmap.length > 0 && <Fold title={`Rencana sampai ${roadmap.at(-1).year}`}>
            <ol className="grid gap-x-12 gap-y-9 md:grid-cols-3">
              {roadmap.map((r, i) => (
                <li key={i}>
                  <h3 className="h-item">{[r.year, r.title].filter(Boolean).join(". ")}</h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-seat">{r.items.map((t, n) => <li key={n}>{t}</li>)}</ul>
                </li>
              ))}
            </ol>
          </Fold>}
        </div>
      </section>

      <section className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div>
            <h2 className="h-sec">Patah Pulih</h2>
            <p className="mt-3">Cerita pendek kami di Instagram.</p>
          </div>
          <a href={site.patahPulih} target="_blank" rel="noopener noreferrer" className="btn btn-line">Lihat reels</a>
        </div>
        <ul className="-mx-5 mt-9 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-6 lg:px-0">
          {reels.map((r, n) => (
            <li key={n} className="relative aspect-[9/16] w-[42vw] max-w-[200px] shrink-0 snap-start overflow-hidden rounded-lg bg-mist shadow-[inset_0_0_0_1px_#d9d9d9] lg:w-auto">
              <Image src={r.photo} alt={`Cuplikan konten Patah Pulih ${n + 1}`} fill sizes="200px" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
