import { notFound, redirect } from "next/navigation";
import Checkout from "@/components/Checkout";
import { getFilm } from "@/lib/content";
import { firstTier, isOpen, tierLeft } from "@/lib/format";

export async function generateMetadata({ params }) {
  const film = await getFilm((await params).slug);
  return { title: film ? `Dukung ${film.title}` : "Dukung film", robots: { index: false } };
}

export default async function DukungPage({ params, searchParams }) {
  const film = await getFilm((await params).slug);
  if (film?.status !== "didanai") notFound();
  if (!isOpen(film)) redirect(`/film/${film.slug}`);
  const { paket } = await searchParams;
  const { tiers } = film.campaign;
  const initial = tiers.some((t) => t.id === paket && tierLeft(t) !== 0) ? paket : firstTier(tiers);
  return <Checkout film={{ slug: film.slug, title: film.title, still: film.still, year: film.year }} tiers={tiers} initial={initial} />;
}
