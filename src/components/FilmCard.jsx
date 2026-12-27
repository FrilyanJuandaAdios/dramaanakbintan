import Image from "next/image";
import Link from "next/link";

export default function FilmCard({ film, sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw", className = "" }) {
  return (
    <Link href={`/film/${film.slug}`} className={`group block ${className}`}>
      <span className="relative block aspect-video overflow-hidden rounded-lg bg-ink">
        <Image
          src={film.still}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </span>
      <span className="mt-3 block text-xl font-bold leading-snug decoration-seat decoration-2 underline-offset-4 group-hover:underline">
        {film.title}
      </span>
      <span className="mt-0.5 block text-ash">{film.award || film.genre}</span>
    </Link>
  );
}
