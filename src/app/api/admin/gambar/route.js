import { randomUUID } from "crypto";
import { isAdmin } from "@/lib/auth";
import { store } from "@/lib/store";

const MAX = 4 * 1024 * 1024; // batas kiriman di Vercel 4,5 MB

// Jenis gambar dibaca dari isinya, bukan dari nama filenya
function kind(b) {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "webp";
  return null;
}

export async function POST(request) {
  if (!(await isAdmin())) return Response.json({ error: "Sesi login habis. Masuk lagi di tab lain, lalu ulangi." }, { status: 401 });
  if (Number(request.headers.get("content-length")) > MAX) return Response.json({ error: "Gambarnya terlalu besar." }, { status: 413 });
  const data = Buffer.from(await request.arrayBuffer());
  const type = kind(data);
  if (!type) return Response.json({ error: "Pakai gambar JPG, PNG, atau WebP." }, { status: 415 });
  if (data.length > MAX) return Response.json({ error: "Gambarnya terlalu besar." }, { status: 413 });
  try {
    const id = `${randomUUID()}.${type}`;
    await store.putImage(id, `image/${type}`, data);
    return Response.json({ url: `/uploads/${id}` });
  } catch (e) {
    console.error("CMS:", e);
    return Response.json({ error: "Gambar belum tersimpan. Coba lagi." }, { status: 500 });
  }
}
