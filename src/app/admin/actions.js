"use server";
import { draftMode, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { clean } from "@/cms/clean";
import { collections, schemaOf } from "@/cms/schema";
import { endSession, loginReady, passwordOk, requireAdmin, startSession } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { Conflict, store } from "@/lib/store";

// Penahan tebak-tebakan kata sandi, dihitung per alamat pengunjung
const tries = new Map();
const WINDOW = 10 * 60000;

export async function login(_, form) {
  if (!loginReady()) return "ADMIN_PASSWORD belum diatur, atau kurang dari 12 huruf.";
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "lokal";
  const now = Date.now();
  if (tries.size > 5000) tries.clear();
  const recent = (tries.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= 8) return "Terlalu banyak percobaan. Coba lagi 10 menit lagi.";
  if (!passwordOk(String(form.get("password") ?? ""))) {
    tries.set(ip, [...recent, now]);
    return "Kata sandinya belum cocok.";
  }
  tries.delete(ip);
  await startSession();
  redirect("/admin/film");
}

export async function logout() {
  await endSession();
  (await draftMode()).disable();
  redirect("/admin/masuk");
}

const refresh = () => revalidatePath("/", "layout");
const failed = (e) => {
  console.error("CMS:", e);
  return { errors: ["Belum tersimpan karena penyimpanannya bermasalah. Isianmu masih ada di sini, coba simpan lagi."] };
};

export async function save({ type, id, version, data }) {
  await requireAdmin();
  const schema = schemaOf(type, id);
  if (!schema || typeof data !== "object") return { errors: ["Isian tidak dikenali."] };
  try {
    const rows = (await store.all()).filter((r) => r.type === type);
    const row = rows.find((r) => r.id === id);
    const isNew = version === 0 && type !== "halaman";
    if (!isNew && !row) return { errors: ["Data ini sudah dihapus. Kembali ke daftar untuk membuat yang baru."] };

    const result = clean(schema, data, isNew ? schema.blank : row.data);
    if (result.errors.length) return { errors: result.errors };

    if (!isNew) {
      const next = await store.update({ type, id, data: result.data, version });
      refresh();
      return { id, version: next, data: result.data };
    }
    // Alamat halaman dibuat dari judul dan tidak berubah lagi, supaya link yang tersebar tetap jalan
    const base = slugify(result.data[schema.title]) || type;
    const taken = new Set([...rows.map((r) => r.id), "baru"]);
    let slug = base;
    for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
    const spots = rows.map((r) => r.position);
    const position = schema.newOnTop ? Math.min(0, ...spots) - 1 : Math.max(0, ...spots) + 1;
    const next = await store.create({ type, id: slug, data: result.data, position });
    refresh();
    return { id: slug, version: next, data: result.data };
  } catch (e) {
    if (e instanceof Conflict)
      return { errors: ["Sudah ada yang mengubah ini sejak kamu membukanya. Salin dulu perubahanmu, lalu muat ulang halaman ini."] };
    return failed(e);
  }
}

export async function remove({ type, id }) {
  await requireAdmin();
  if (!collections[type]) return { errors: ["Isian tidak dikenali."] };
  try {
    await store.remove(type, id);
    refresh();
    return {};
  } catch (e) {
    return failed(e);
  }
}

export async function reorder({ type, ids }) {
  await requireAdmin();
  if (!collections[type] || !Array.isArray(ids) || !ids.every((i) => typeof i === "string")) return { errors: ["Isian tidak dikenali."] };
  try {
    await store.order(type, ids);
    refresh();
    return {};
  } catch (e) {
    return failed(e);
  }
}
