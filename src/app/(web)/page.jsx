import Image from "next/image";
import Link from "next/link";
import CinemaHero from "@/components/CinemaHero";
import FilmCard from "@/components/FilmCard";
import FilmLogo from "@/components/FilmLogo";
import Funding from "@/components/Funding";
import { isOpen } from "@/lib/format";
import { getBeranda, getFilms } from "@/lib/content";

export const revalidate = 3600;

const credits = [
  ["Cerita oleh", "Kamu"],
  ["Dibuat bersama", "ADAB Productions"],
  ["Pemain", "Mungkin kamu juga"],
];

export default async function Home() {
  const [page, funding, released] = await Promise.all([getBeranda(), getFilms("didanai"), getFilms("tayang")]);
  const [lead, ...rest] = released;

  return (
    <>
      <section className="wrap flex flex-col gap-9 pt-8 sm:gap-12 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <h1 className="flex-[999_1_320px] text-[clamp(2.6rem,7.6vw,5.75rem)] font-black leading-none tracking-[-0.035em]">
            {page.title.map((line, i) => <span key={i} className="block">{line}</span>)}
          </h1>
          <div className="flex max-w-[400px] flex-[1_1_320px] flex-col gap-6">
            <p className="text-[19px]">{page.intro}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/kirim-cerita" className="btn btn-seat">Kirim cerita</Link>
              {funding.length > 0 && <Link href="#didanai" className="btn btn-line">Dukung film</Link>}
            </div>
          </div>
        </div>
        {lead && <CinemaHero films={released.map(({ slug, title, still, focus = 50 }) => ({ slug, title, still, focus }))} />}
      </section>

      {funding.length > 0 && (
        <section id="didanai" className="section wrap">
          <h2 className="h-sec">Film ini butuh kamu</h2>
          {funding.map((film) => (
          <div key={film.slug} className="mt-9 grid overflow-hidden rounded-[10px] bg-ink text-white lg:grid-cols-2">
            <div className="relative min-h-[300px] sm:min-h-[420px]">
              <Image src={film.still} alt={film.stillAlt ?? ""} fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover object-[50%_20%]" />
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:p-12 lg:p-16">
              <h3 className="mb-9">
                <FilmLogo film={film} sizes="280px" className="h-auto w-[min(260px,75%)]" />
              </h3>
              <Funding film={film} />
              <Link href={`/film/${film.slug}`} className="btn btn-seat mt-9 self-start">{isOpen(film) ? "Dukung" : "Lihat"} {film.title}</Link>
            </div>
          </div>
          ))}
        </section>
      )}

      <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h-sec max-w-[18ch]">Dari cerita jadi film</h2>
          <ol className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-3">
            {page.steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[3.25rem_1fr] md:block">
                <span aria-hidden className="text-[4rem] font-black leading-none tracking-[-0.04em]">{i + 1}</span>
                <div className="md:mt-3">
                  <h3 className="h-item">{s.title}</h3>
                  <p className="mt-1.5 max-w-[30ch]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {lead && <section className="section wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="h-sec">Yang sudah kami buat</h2>
          <Link href="/film" className="link py-2">Lihat semua film</Link>
        </div>
        <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-3 lg:gap-x-8">
          <FilmCard film={lead} sizes="(min-width: 1024px) 780px, 100vw" className="col-span-2 lg:row-span-2" />
          {rest.slice(0, 2).map((f) => (
            <FilmCard key={f.slug} film={f} sizes="(min-width: 1024px) 380px, 50vw" />
          ))}
        </div>
      </section>}

      <section className="overflow-hidden bg-seat">
        <div className="wrap grid items-end gap-x-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="pt-16 lg:self-center lg:py-24">
            <h2 className="h-sec">{page.teamTitle}</h2>
            <Link href="/tentang" className="btn mt-8 bg-ink text-white hover:bg-coal">Kenalan dengan ADAB</Link>
          </div>
          <Image
            src="/img/bts/tim-potong.webp"
            alt="Tim ADAB dan anak-anak pemain film bersorak bersama"
            width={1138}
            height={630}
            sizes="(min-width: 1024px) 640px, 100vw"
            className="mt-8 h-auto w-full"
          />
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="wrap section grid items-center gap-x-20 gap-y-14 lg:grid-cols-2">
          <dl className="grid grid-cols-[2fr_3fr] gap-x-5 gap-y-4 text-xl leading-snug">
            {credits.map(([role, name], i) => (
              <div key={role} className="contents">
                <dt className="text-right text-[#b0b0b0]">{role}</dt>
                <dd className={`font-bold ${i === 0 ? "text-seat" : ""}`}>{name}</dd>
              </div>
            ))}
          </dl>
          <form action="/kirim-cerita" className="flex flex-col gap-6">
            <h2 className="text-[clamp(2.25rem,4.8vw,3.75rem)] font-black leading-[1.04] tracking-[-0.03em]">
              {page.storyTitle}
            </h2>
            <div>
              <label htmlFor="cerita-singkat" className="label">Tulis dulu satu kalimat</label>
              <input id="cerita-singkat" name="cerita" maxLength={200} placeholder="Seorang nelayan yang takut laut..." className="field min-h-[54px]" />
            </div>
            <button className="btn btn-seat self-start">Lanjut kirim cerita</button>
          </form>
        </div>
      </section>
    </>
  );
}
