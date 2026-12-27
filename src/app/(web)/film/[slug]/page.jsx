import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Campaign from "@/components/Campaign";
import FilmCard from "@/components/FilmCard";
import Player from "@/components/Player";
import { getFilm, getFilms, getItems } from "@/lib/content";
import { isOpen } from "@/lib/format";

export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getItems())
    .filter((r) => r.type === "film" && r.data.published && r.data.status !== "pengembangan")
    .map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }) {
  const film = await getFilm((await params).slug);
  if (!film) return {};
  const image = film.og ?? film.still;
  return { title: film.title, description: film.summary, openGraph: { title: film.title, description: film.summary, images: image ? [image] : [] } };
}

export default async function FilmDetail({ params }) {
  const film = await getFilm((await params).slug);
  if (!film || film.status === "pengembangan") notFound();
  if (film.status === "didanai") return <Campaign film={film} />;

  const others = (await getFilms("tayang")).filter((f) => f.slug !== film.slug).slice(0, 3);
  const funding = (await getFilms("didanai")).find((f) => isOpen(f));

  return (
    <>
      <div className="sm:wrap sm:pt-4">
        <Player film={film} />
      </div>
      <section className="wrap grid gap-x-16 gap-y-8 pb-16 pt-8 sm:pb-24 sm:pt-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h1 className="text-[clamp(2.25rem,5.4vw,4rem)] font-black leading-[1.02] tracking-[-0.03em]">{film.title}</h1>
          <p className="mt-3 text-ash">{[film.genre, film.award].filter(Boolean).join(". ")}</p>
          <div className="mt-6 max-w-[62ch] space-y-4 text-[19px]">
            {film.synopsis?.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
        {funding && (
          <Link href={`/film/${funding.slug}`} className="group flex items-center gap-5 self-start rounded-[10px] bg-ink p-5 text-white">
            <span className="relative block h-[132px] w-[104px] shrink-0 overflow-hidden rounded-md">
              <Image src={funding.still} alt="" fill sizes="104px" className="object-cover" />
            </span>
            <span>
              <span className="block text-xl font-bold leading-snug">Bantu film berikutnya</span>
              <span className="mt-2 inline-block font-bold underline decoration-seat decoration-2 underline-offset-[6px] group-hover:decoration-4">Dukung {funding.title}</span>
            </span>
          </Link>
        )}
      </section>
      {others.length > 0 && <section className="bg-mist">
        <div className="wrap section">
          <h2 className="h-sec">Tonton juga</h2>
          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((f, i) => <FilmCard key={f.slug} film={f} className={i === 2 ? "sm:hidden lg:block" : ""} />)}
          </div>
        </div>
      </section>}
    </>
  );
}
