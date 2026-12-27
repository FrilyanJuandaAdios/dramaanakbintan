import Image from "next/image";
import Link from "next/link";
import Fold from "./Fold";
import Funding from "./Funding";
import SupportPanel from "./SupportPanel";
import FilmLogo from "./FilmLogo";
import { getSite } from "@/lib/content";
import { isOpen, period, rupiah, scheduleStatus } from "@/lib/format";

// Yang langsung terlihat: gambar, dana, cerita, paket. Sisanya dilipat dan opsional.
export default async function Campaign({ film }) {
  const { campaign, sponsorship } = film;
  const site = await getSite();
  const open = isOpen(film);
  const maxCost = Math.max(...(campaign.budget ?? []).map((b) => b.amount));
  const now = new Date();
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-[1440px] lg:min-h-[620px] lg:grid-cols-2">
          <div className="relative min-h-[320px] sm:min-h-[460px]">
            <Image src={film.still} alt={film.stillAlt ?? ""} fill priority sizes="(min-width: 1024px) 720px, 100vw" className="object-cover object-[50%_20%]" />
          </div>
          <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:px-20">
            <h1 className="mb-10">
              <FilmLogo film={film} priority sizes="340px" className="h-auto w-[min(340px,82%)]" />
            </h1>
            <Funding film={film} />
            {open && <Link href="#paket" className="btn btn-seat mt-9 hidden self-start lg:inline-flex">Dukung {film.title}</Link>}
          </div>
        </div>
      </section>

      <div className="wrap grid gap-x-20 gap-y-14 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-[1fr_380px] lg:grid-rows-[auto_1fr]">
        <section>
          <h2 className="h-sec">Ceritanya</h2>
          <div className="mt-6 max-w-[58ch] space-y-4 text-[19px]">
            {film.synopsis?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {film.contentNote && <p className="mt-6 text-ash">{film.contentNote}</p>}
        </section>

        <aside className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {open ? (
            <SupportPanel slug={film.slug} tiers={campaign.tiers} />
          ) : (
            <p className="rounded-[10px] bg-mist p-6 text-lg font-bold">Pendanaan film ini sudah ditutup. Terima kasih untuk semua yang ikut.</p>
          )}
        </aside>

        <div>
          {film.why?.paragraphs?.length > 0 && (
            <Fold title="Kenapa cerita ini penting">
              <div className="max-w-[58ch] space-y-4">
                {film.why.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Fold>
          )}

          {film.characters?.length > 0 && (
            <Fold title="Tokoh">
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {film.characters.map((c, i) => (
                  <div key={i}>
                    <h3 className="h-item">{c.name}</h3>
                    <p className="mt-2">{c.intro}</p>
                  </div>
                ))}
              </div>
            </Fold>
          )}

          {film.schedule?.length > 0 && (
            <Fold title="Jadwal sampai tayang">
              <ol className="space-y-5">
                {film.schedule.map((s, i) => {
                  const st = scheduleStatus(s, now);
                  return (
                    <li key={i} className={`grid gap-x-6 sm:grid-cols-[150px_1fr] ${st === "done" ? "text-ash" : ""}`}>
                      <p className="font-bold">{period(s.start, s.end)}</p>
                      <div>
                        <h3 className="font-bold">
                          {s.stage}
                          {st === "current" && <span className="ml-3 rounded bg-seat px-2 py-0.5 text-[15px]">Sekarang</span>}
                          {st === "done" && <span className="font-normal"> (selesai)</span>}
                        </h3>
                        <p>{s.activity}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 text-[15px] text-ash">{film.scheduleNote}</p>
            </Fold>
          )}

        </div>
      </div>

      {campaign.budget?.length > 0 && <section className="bg-mist">
        <div className="wrap section grid gap-x-20 gap-y-9 lg:grid-cols-[2fr_3fr]">
          <h2 className="h-sec">Dananya untuk apa</h2>
          <ul className="space-y-5">
            {campaign.budget.map((b, i) => (
              <li key={i}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <span>{b.label}</span>
                  <strong>{rupiah(b.amount)}</strong>
                </div>
                <div aria-hidden className="mt-2 h-3 rounded-sm bg-seat" style={{ width: `${(b.amount / maxCost) * 100}%` }} />
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {film.team?.length > 0 && (
        <section className="bg-black text-white">
          <div className="wrap section">
            <h2 className="h-sec">Yang membuatnya</h2>
            <ul className="mt-9 grid grid-cols-3 gap-x-3 gap-y-8 sm:gap-x-8">
              {film.team.map((p, i) => (
                <li key={i}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                    <Image src={p.photo} alt="" fill sizes="(min-width: 1200px) 360px, 33vw" className="object-cover object-[50%_25%]" />
                  </div>
                  <h3 className="mt-3 font-bold leading-snug sm:text-xl">{p.name}</h3>
                  <p className="text-[14px] leading-snug text-[#b8b8b8] sm:text-[17px]">{p.role}</p>
                </li>
              ))}
            </ul>
            {film.crew?.length > 0 && (
              <details className="group mt-9">
                <summary className="link inline-block cursor-pointer list-none py-2.5 [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Lihat semua kru</span>
                  <span className="hidden group-open:inline">Tutup daftar kru</span>
                </summary>
                <dl className="mx-auto mt-8 grid max-w-[760px] grid-cols-2 gap-x-5 gap-y-3">
                  {film.crew.map((c, i) => (
                    <div key={i} className="contents">
                      <dt className="text-right text-[#b0b0b0]">{c.role}</dt>
                      <dd className="font-bold">{c.names.map((n) => <span key={n} className="block">{n}</span>)}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            )}
          </div>
        </section>
      )}

      {(sponsorship?.proposalUrl || sponsorship?.benefits?.length > 0) && (
        <section id="sponsorship" className="bg-seat">
          <div className="wrap section grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
            <div>
              <h2 className="h-sec">Punya usaha? Jadi sponsor {film.title}</h2>
              <div className="mt-8 flex flex-wrap gap-3">
                {sponsorship.proposalUrl && <a href={sponsorship.proposalUrl} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white hover:bg-coal">Buka proposal (PDF)</a>}
                <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Sponsorship film ${film.title}`)}`} className="btn btn-line">Email kami</a>
              </div>
            </div>
            <ul className="list-disc space-y-1.5 pl-5 text-[19px] font-medium">
              {sponsorship.benefits?.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        </section>
      )}

      {open && <div className="sticky bottom-0 z-40 bg-ink p-3 lg:hidden">
        <Link href={`/film/${film.slug}/dukung`} className="btn btn-seat w-full">Dukung mulai {rupiah(Math.min(...campaign.tiers.map((t) => t.price)))}</Link>
      </div>}
    </>
  );
}
