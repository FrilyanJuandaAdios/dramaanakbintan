// Merapikan dan memeriksa isian sebelum disimpan. Dijalankan di server:
// hanya isian yang ada di schema yang masuk.
import { slugify } from "@/lib/format";

const text = (v) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "").replace(/\r\n?/g, "\n").trim();
const LIMIT = { text: 200, textarea: 5000 };

export function youtubeId(v) {
  const s = text(v);
  if (/^[\w-]{11}$/.test(s)) return s;
  return s.match(/^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})(?![\w-])/)?.[1] ?? null;
}

const readers = {
  toggle: (v) => v === true,
  choice: (v, f) => (Object.hasOwn(f.options, v) ? v : Object.keys(f.options)[0]),
  focus: (v) => Math.min(100, Math.max(0, Math.round(Number(v ?? 50)) || 0)),
  lines: (v) => (Array.isArray(v) ? v.map(text).filter(Boolean).slice(0, 100) : []),
  number: (v, f, fail) => {
    if (v === "" || v == null) return undefined;
    const n = Number(v);
    return Number.isSafeInteger(n) && n >= 0 && n <= 1e12 ? n : fail("harus angka bulat");
  },
  date: (v, f, fail) => {
    const s = text(v);
    if (!s) return "";
    const d = new Date(`${s}T00:00:00Z`);
    return /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(d) && d.toISOString().startsWith(s) ? s : fail("tanggalnya tidak sah");
  },
  image: (v, f, fail) => {
    const s = text(v);
    return !s || /^\/(img|uploads)\/[\w./-]+$/.test(s) && !s.includes("..") ? s : fail("gambarnya tidak dikenali");
  },
  url: (v, f, fail) => {
    const s = text(v);
    if (!s || /^\/(?!\/)[^\s\\]*$/.test(s)) return s;
    return /^https?:\/\/[^\s]+\.[^\s]+$/.test(s) && URL.canParse(s) ? s : fail("harus link lengkap yang diawali https://");
  },
  email: (v, f, fail) => {
    const s = text(v);
    return !s || /^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(s) ? s : fail("alamat emailnya belum benar");
  },
  phone: (v, f, fail) => {
    const s = text(v).replace(/[\s()+.-]/g, "").replace(/^0/, "62");
    return !s || /^62\d{8,12}$/.test(s) ? s : fail("tulis seperti 0812 3456 7890");
  },
  youtube: (v, f, fail) => (text(v) ? youtubeId(v) ?? fail("bukan link video YouTube") : ""),
};
readers.money = readers.number;
readers.paragraphs = readers.lines;

const empty = (v) => v === undefined || v === "" || v === 0 || (Array.isArray(v) && !v.length);

function cleanFields(fields, input, ctx, path) {
  const out = {};
  for (const f of fields) {
    const raw = input?.[f.name];
    if (f.when && !f.when(ctx.root)) continue; // yang sedang tidak tampil dibiarkan seperti semula
    if (f.type === "id") continue;
    const where = [...path, f.label].filter(Boolean).join(", ");
    const fail = (msg) => { ctx.errors.push(`${where}: ${msg}`); };

    if (f.type === "group") {
      out[f.name] = cleanFields(f.fields, raw, ctx, path);
      continue;
    }
    if (f.type === "list") {
      const used = new Set();
      out[f.name] = (Array.isArray(raw) ? raw : []).slice(0, 100).map((item, i) => {
        const row = cleanFields(f.fields, item, ctx, [...path, `${f.label} nomor ${i + 1}`]);
        const idField = f.fields.find((x) => x.type === "id");
        if (idField) {
          const base = slugify(text(item?.id)) || slugify(row[idField.from]) || "paket";
          let id = base;
          for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
          used.add(id);
          row.id = id;
        }
        return row;
      });
    } else if (readers[f.type]) {
      out[f.name] = readers[f.type](raw, f, fail);
    } else {
      const s = text(raw);
      const max = f.max ?? LIMIT[f.type];
      if (s.length > max) fail(`terlalu panjang, paling banyak ${max} huruf`);
      out[f.name] = s;
    }
    const must = f.required || (ctx.root.published && f.needed?.(ctx.root));
    // Isian yang tidak sah sudah punya pesannya sendiri
    const badInput = out[f.name] === undefined && !empty(raw);
    if (must && empty(out[f.name]) && !badInput) fail(f.type === "list" ? "isi paling sedikit satu" : "belum diisi");
  }
  return out;
}

export function clean(schema, input, before = {}) {
  const ctx = { root: input ?? {}, errors: [] };
  const fields = schema.sections.filter((s) => !s.when || s.when(ctx.root)).flatMap((s) => s.fields);
  const data = { ...before, ...cleanFields(fields, input, ctx, []) };
  for (const s of data.status === "didanai" ? data.schedule ?? [] : [])
    if (s.start && s.end && s.end < s.start) ctx.errors.push(`Jadwal ${s.stage}: tanggal selesai lebih awal dari tanggal mulai`);
  return { data, errors: ctx.errors };
}

// Yang masih kurang supaya halaman film bisa ditampilkan (dipakai untuk pratinjau)
export const missingFor = (schema, data) => clean(schema, { ...data, published: true }).errors;
