import { store } from "@/lib/store";

export async function GET(_, { params }) {
  const { id } = await params;
  const image = /^[0-9a-f-]{36}\.(jpeg|png|webp)$/.test(id) ? await store.getImage(id) : null;
  if (!image) return new Response("Tidak ada", { status: 404 });
  // Nama file selalu baru untuk gambar baru, jadi boleh disimpan selamanya oleh browser dan CDN
  return new Response(image.data, {
    headers: {
      "Content-Type": image.mime,
      "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
