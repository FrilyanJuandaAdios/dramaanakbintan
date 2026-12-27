"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { remove, save } from "@/app/admin/actions";
import { missingFor } from "./clean";
import Fields from "./Fields";
import { schemaOf } from "./schema";

const publicPath = (type, id) =>
  ({ program: "/program", tim: "/tentang", halaman: { beranda: "/", tentang: "/tentang", kontak: "/kontak" }[id] })[type];

export default function Editor({ type, id, version: v0, initial, fresh }) {
  const schema = schemaOf(type, id);
  const router = useRouter();
  const [data, setData] = useState(initial);
  const [version, setVersion] = useState(v0);
  const [dirty, setDirty] = useState(false);
  const [state, setState] = useState(fresh ? "saved" : "idle"); // idle | saving | saved
  const [errors, setErrors] = useState([]);
  const [uploads, setUploads] = useState(0);
  const errorBox = useRef(null);
  const isNew = version === 0;

  const change = useCallback((fn) => {
    setData(fn);
    setDirty(true);
    setState("idle");
  }, []);
  const onBusy = useCallback((n) => setUploads((u) => u + n), []);

  // Jangan sampai isian hilang karena salah tekan
  useEffect(() => {
    if (!dirty) return;
    const leave = (e) => e.preventDefault();
    const click = (e) => {
      const a = e.target.closest?.("a[href]");
      if (a && a.target !== "_blank" && !confirm("Perubahanmu belum disimpan. Tetap pindah halaman?")) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", leave);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("beforeunload", leave);
      document.removeEventListener("click", click, true);
    };
  }, [dirty]);

  useEffect(() => { if (errors.length) errorBox.current?.focus(); }, [errors]);

  const submit = async (e) => {
    e.preventDefault();
    if (state === "saving" || uploads) return;
    setState("saving");
    setErrors([]);
    const r = await save({ type, id, version, data }).catch(() => ({ errors: ["Belum tersimpan. Periksa internetmu, lalu coba lagi."] }));
    if (!r || r.errors) {
      setState("idle");
      setErrors(r?.errors ?? ["Belum tersimpan. Coba lagi."]);
      return;
    }
    setVersion(r.version);
    setDirty(false);
    setState("saved");
    if (isNew) router.replace(`/admin/${type}/${r.id}?baru=1`);
  };

  const erase = async () => {
    if (!confirm(`Hapus ${data[schema.title] || schema.one} untuk selamanya? Ini tidak bisa dibatalkan.`)) return;
    const r = await remove({ type, id }).catch(() => ({ errors: ["Belum terhapus. Coba lagi."] }));
    if (r?.errors) return setErrors(r.errors);
    setDirty(false);
    router.push(`/admin/${type}`);
  };

  let view = publicPath(type, id);
  let viewName = "Lihat di website";
  if (type === "film") {
    const soon = data.status === "pengembangan";
    view = data.published ? (soon ? "/film" : `/film/${id}`) : soon || missingFor(schema, data).length ? null : `/admin/pratinjau?film=${id}`;
    if (!data.published) viewName = "Pratinjau";
  }

  return (
    <form onSubmit={submit} noValidate className="mt-4">
      <h1 className="h-sec">{isNew ? `Tambah ${schema.one}` : (schema.title && data[schema.title]) || schema.label}</h1>
      <div inert={state === "saving"}>
      {schema.sections.filter((s) => !s.when || s.when(data)).map((s) => (
        <section key={s.title} className="mt-12 border-t-4 border-ink pt-6">
          <h2 className="h-item">{s.title}</h2>
          {s.note && <p className="mt-1.5 text-ash">{s.note}</p>}
          <div className="mt-7"><Fields fields={s.fields} value={data} onChange={change} root={data} onBusy={onBusy} /></div>
        </section>
      ))}
      </div>

      {!isNew && type !== "halaman" && (
        <button type="button" onClick={erase} className="link mt-16 min-h-[44px]">Hapus {schema.one} ini</button>
      )}

      {errors.length > 0 && (
        <div ref={errorBox} tabIndex={-1} role="alert" className="mt-10 rounded-md bg-seat p-5 outline-none">
          <p className="font-bold">Belum tersimpan</p>
          <ul className="mt-1 list-disc pl-5">{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>
        </div>
      )}

      <div className="sticky bottom-0 z-10 -mx-5 mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 bg-ink px-5 py-3 text-white sm:mx-0 sm:rounded-t-md">
        <button disabled={state === "saving" || uploads > 0} className="btn btn-seat min-h-[48px] disabled:opacity-60">
          {state === "saving" ? "Menyimpan..." : uploads ? "Menunggu gambar..." : "Simpan"}
        </button>
        <p role="status" className="min-w-0 flex-1">{state === "saved" ? "Tersimpan" : dirty && state !== "saving" ? "Belum disimpan" : ""}</p>
        {!isNew && !dirty && view && <a href={view} target="_blank" rel="noopener" className="link py-2.5">{viewName}</a>}
      </div>
    </form>
  );
}
