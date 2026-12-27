import Image from "next/image";

// Judul film: memakai logo kalau ada, kalau tidak ditulis biasa
export default function FilmLogo({ film, ...props }) {
  if (!film.logo) return <span className="block text-[clamp(2.5rem,5vw,4.25rem)] font-black leading-none tracking-[-0.03em]">{film.title}</span>;
  return <Image src={film.logo} alt={film.subtitle ? `${film.title}: ${film.subtitle}` : film.title} width={800} height={283} {...props} />;
}
