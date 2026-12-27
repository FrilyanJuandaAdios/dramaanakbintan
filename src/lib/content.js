// Satu-satunya pintu halaman ke data.
import { cache } from "react";
import { draftMode } from "next/headers";
import { beranda, tentang } from "@/data/pages";
import { site } from "@/data/site";
import { store } from "./store";

export const getItems = cache(() => store.all());
const ofType = async (type) => (await getItems()).filter((r) => r.type === type);

// Film yang disembunyikan hanya terlihat oleh admin yang membuka pratinjau
export async function getFilms(status) {
  const preview = (await draftMode()).isEnabled;
  return (await ofType("film"))
    .map((r) => ({ ...r.data, slug: r.id }))
    .filter((f) => (f.published || preview) && (!status || f.status === status));
}
export const getFilm = async (slug) => (await getFilms()).find((f) => f.slug === slug) ?? null;

export const getPrograms = async () => (await ofType("program")).map((r) => ({ ...r.data, id: r.id }));
export const getTeam = async () => (await ofType("tim")).map((r) => ({ ...r.data, id: r.id }));

const page = async (id, fallback) => ({ ...fallback, ...(await ofType("halaman")).find((r) => r.id === id)?.data });
export const getSite = () => page("kontak", site);
export const getBeranda = () => page("beranda", beranda);
export const getTentang = () => page("tentang", tentang);
