import Image from "next/image";
import Link from "next/link";
import FilmCard from "@/components/FilmCard";
import { getFilms } from "@/lib/content";
import { isOpen } from "@/lib/format";

export const revalidate = 3600;
export const metadata = {
  title: "Film",
  description: "Film ADAB yang sedang didanai, yang sudah tayang, dan yang sedang disiapkan.",
};

export default async function FilmPage() {
  const [funding, released, upcoming] = await Promise.all([getFilms("didanai"), getFilms("tayang"), getFilms("pengembangan")]);
  return (
    <>
      <section className="wrap pt-10 sm:pt-16">
        <h1 className="h-page">Film</h1>
        {funding.map((film) => (
          <Link key={film.slug} href={`/film/${film.slug}`} className="group mt-9 grid overflow-hidden rounded-[10px] bg-ink text-white sm:grid-cols-2">
            <span className="relative block min-h-[220px] sm:min-h-[380px]">
              <Image src={film.still} alt={film.stillAlt ?? ""} fill priority sizes="(min-width: 640px) 600px, 100vw" className="object-cover object-[50%_20%]" />
            </span>
            <span className="flex flex-col justify-center px-6 py-9 sm:p-14">
              <span className="text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-none tracking-[-0.03em]">{film.title}</span>
              <span className="mt-3 text-[19px]">{isOpen(film) ? "Sedang mencari dana" : "Pendanaan ditutup"}</span>
              <span className="btn btn-seat mt-8 self-start group-hover:bg-[#ff7070]">{isOpen(film) ? "Dukung" : "Lihat"} {film.title}</span>
            </span>
          </Link>
        ))}
      </section>

      <section className="wrap section">
        <h2 className="h-sec">Sudah tayang</h2>
        <div className="mt-9 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {released.map((f) => <FilmCard key={f.slug} film={f} />)}
        </div>
      </section>

      {upcoming.length > 0 && <section className="bg-ink text-white">
        <div className="wrap section">
          <h2 className="h-sec text-seat">Segera</h2>
          <ul className="mt-9 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {upcoming.map((f) => (
              <li key={f.slug}>
                <h3 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-black leading-[1.05] tracking-[-0.025em]">{f.title}</h3>
                <p className="mt-3 text-[#b8b8b8]">{f.stage}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>}
    </>
  );
}
