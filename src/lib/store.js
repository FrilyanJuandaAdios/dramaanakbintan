// Tempat simpan isi website. Dipilih otomatis:
//   DATABASE_URL ada       -> Postgres (Neon, lewat menu Storage di Vercel)
//   di laptop, tanpa itu   -> folder .data/ (hanya untuk mencoba)
//   di Vercel, tanpa itu   -> isi bawaan dari src/data, hanya bisa dibaca
import "server-only";
import { promises as fs } from "fs";
import path from "path";
import { neon } from "@neondatabase/serverless";
import { films } from "@/data/films";
import { beranda, tentang } from "@/data/pages";
import { programs, site, team } from "@/data/site";
import { slugify } from "./format";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
export const storeKind = url ? "postgres" : process.env.VERCEL ? "readonly" : "file";

const rows = (type, items) =>
  items.map((data, position) => ({ type, id: data.slug ?? data.id ?? slugify(data.name), position, data, version: 1 }));

const seed = () => [
  ...rows("film", films.map((f) => ({ ...f, published: true }))),
  ...rows("program", programs),
  ...rows("tim", team),
  { type: "halaman", id: "beranda", position: 0, data: beranda, version: 1 },
  { type: "halaman", id: "tentang", position: 1, data: tentang, version: 1 },
  { type: "halaman", id: "kontak", position: 2, data: site, version: 1 },
];

export class Conflict extends Error {}

/* ---------- Postgres ---------- */
function postgres() {
  const sql = neon(url);
  let ready;
  const prepare = async () => {
    await sql.transaction([
      sql`create table if not exists cms_items (
        type text not null, id text not null, position int not null default 0,
        data jsonb not null, version int not null default 1,
        updated_at timestamptz not null default now(), primary key (type, id))`,
      sql`create table if not exists cms_images (
        id text primary key, mime text not null, data bytea not null, created_at timestamptz not null default now())`,
    ]);
    // Baris "meta" menandai isi awal sudah disalin, jadi yang dihapus tidak muncul lagi
    await sql`
      with first as (insert into cms_items (type, id, data) values ('meta', 'seeded', '{}') on conflict do nothing returning id)
      insert into cms_items (type, id, position, data)
      select r.type, r.id, r.position, r.data
      from jsonb_to_recordset(${JSON.stringify(seed())}::jsonb) as r(type text, id text, position int, data jsonb), first
      on conflict do nothing`;
  };
  const ensure = () => (ready ??= prepare().catch((e) => { ready = null; throw e; }));
  const missing = (e) => e?.code === "42P01"; // tabel belum dibuat

  return {
    async all() {
      try {
        const found = await sql`select type, id, position, data, version from cms_items order by position, id`;
        return found.length ? found : seed();
      } catch (e) {
        if (missing(e)) return seed();
        throw e;
      }
    },
    async create({ type, id, data, position }) {
      await ensure();
      const r = await sql`insert into cms_items (type, id, position, data) values (${type}, ${id}, ${position}, ${JSON.stringify(data)}::jsonb)
        on conflict do nothing returning version`;
      if (!r.length) throw new Conflict();
      return r[0].version;
    },
    async update({ type, id, data, version }) {
      await ensure();
      const r = await sql`update cms_items set data = ${JSON.stringify(data)}::jsonb, version = version + 1, updated_at = now()
        where type = ${type} and id = ${id} and version = ${version} returning version`;
      if (!r.length) throw new Conflict();
      return r[0].version;
    },
    async remove(type, id) {
      await ensure();
      await sql`delete from cms_items where type = ${type} and id = ${id}`;
    },
    async order(type, ids) {
      await ensure();
      await sql`update cms_items c set position = o.n::int
        from jsonb_array_elements_text(${JSON.stringify(ids)}::jsonb) with ordinality as o(id, n)
        where c.type = ${type} and c.id = o.id`;
    },
    async putImage(id, mime, buffer) {
      await ensure();
      await sql`insert into cms_images (id, mime, data) values (${id}, ${mime}, decode(${buffer.toString("base64")}, 'base64'))`;
    },
    async getImage(id) {
      try {
        const [r] = await sql`select mime, encode(data, 'base64') as data from cms_images where id = ${id}`;
        return r ? { mime: r.mime, data: Buffer.from(r.data, "base64") } : null;
      } catch (e) {
        if (missing(e)) return null;
        throw e;
      }
    },
  };
}

/* ---------- Folder .data/ di laptop ---------- */
function file() {
  const dir = path.join(process.cwd(), ".data");
  const db = path.join(dir, "isi.json");
  const read = async () => {
    try {
      return JSON.parse(await fs.readFile(db, "utf8"));
    } catch (e) {
      if (e.code === "ENOENT") return seed();
      throw e;
    }
  };
  // Satu penulisan pada satu waktu, dan file lama baru diganti setelah yang baru lengkap
  let queue = Promise.resolve();
  const change = (fn) => {
    const run = queue.then(async () => {
      const items = await read();
      const result = fn(items);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(`${db}.tmp`, JSON.stringify(items, null, 2));
      await fs.rename(`${db}.tmp`, db);
      return result;
    });
    queue = run.catch(() => {});
    return run;
  };
  const at = (items, type, id) => items.findIndex((r) => r.type === type && r.id === id);

  return {
    all: async () => (await read()).sort((a, b) => a.position - b.position),
    create: ({ type, id, data, position }) =>
      change((items) => {
        if (at(items, type, id) >= 0) throw new Conflict();
        items.push({ type, id, position, data, version: 1 });
        return 1;
      }),
    update: ({ type, id, data, version }) =>
      change((items) => {
        const row = items[at(items, type, id)];
        if (!row || row.version !== version) throw new Conflict();
        Object.assign(row, { data, version: version + 1 });
        return row.version;
      }),
    remove: (type, id) => change((items) => { const i = at(items, type, id); if (i >= 0) items.splice(i, 1); }),
    order: (type, ids) => change((items) => { for (const r of items) if (r.type === type && ids.includes(r.id)) r.position = ids.indexOf(r.id) + 1; }),
    async putImage(id, mime, buffer) {
      await fs.mkdir(path.join(dir, "gambar"), { recursive: true });
      await fs.writeFile(path.join(dir, "gambar", id), buffer);
    },
    async getImage(id) {
      try {
        return { mime: `image/${id.split(".").pop()}`, data: await fs.readFile(path.join(dir, "gambar", id)) };
      } catch {
        return null;
      }
    },
  };
}

function readonly() {
  const no = async () => { throw new Error("Database belum disambungkan"); };
  return { all: async () => seed(), create: no, update: no, remove: no, order: no, putImage: no, getImage: async () => null };
}

export const store = { postgres, file, readonly }[storeKind]();
