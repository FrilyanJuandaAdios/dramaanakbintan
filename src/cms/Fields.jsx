"use client";
import { useId, useState } from "react";
import Image from "next/image";
import { IconButton, move } from "./icons";
import { uploadImage } from "./image";

let count = 0;
const key = () => `baru-${++count}`;

const setIn = (value, name, v) => ({ ...value, [name]: v });
const dots = (n) => (n === undefined || n === null || n === "" ? "" : new Intl.NumberFormat("id-ID").format(n));

export default function Fields({ fields, value, onChange, root, onBusy }) {
  return (
    <div className="space-y-7">
      {fields
        .filter((f) => f.type !== "id" && (!f.when || f.when(root)))
        .map((f) => {
          const set = (v) => onChange((old) => setIn(old, f.name, typeof v === "function" ? v(old?.[f.name]) : v));
          const props = { field: f, value: value?.[f.name], set, root, onBusy };
          if (f.type === "group") return <Fields key={f.name} fields={f.fields} value={props.value} onChange={set} root={root} onBusy={onBusy} />;
          if (f.type === "list") return <List key={f.name} {...props} />;
          return <Field key={f.name} {...props} parent={value} />;
        })}
    </div>
  );
}

const Help = ({ id, children }) => (children ? <p id={id} className="mt-1.5 text-[15px] text-ash">{children}</p> : null);

function Field({ field: f, value, set, parent, onBusy }) {
  const id = useId();
  const help = f.help ? `${id}-help` : undefined;
  const common = { id, "aria-describedby": help, placeholder: f.placeholder, className: "field" };
  const on = (e) => set(e.target.value);

  if (f.type === "toggle")
    return (
      <div>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-3 font-bold">
          <input type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} aria-describedby={help} className="h-6 w-6 shrink-0 accent-ink" />
          {f.label}
        </label>
        <Help id={help}>{f.help}</Help>
      </div>
    );

  if (f.type === "choice")
    return (
      <fieldset>
        <legend className="label">{f.label}</legend>
        <div className="flex flex-wrap gap-2">
          {Object.entries(f.options).map(([k, label]) => (
            <label key={k} className={`flex min-h-[48px] cursor-pointer items-center rounded-md px-5 font-bold focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-seat ${value === k ? "bg-ink text-white" : "bg-mist hover:bg-[#e6e6e6]"}`}>
              <input type="radio" name={id} checked={value === k} onChange={() => set(k)} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
    );

  if (f.type === "image") return <ImageField id={id} help={help} field={f} value={value} set={set} onBusy={onBusy} />;

  if (f.type === "focus") {
    if (!parent?.[f.image]) return null;
    return (
      <div>
        <label htmlFor={id} className="label">{f.label}</label>
        <div className="relative aspect-[2.43] max-w-[440px] overflow-hidden rounded-md bg-ink">
          <Image src={parent[f.image]} alt="" fill sizes="440px" className="object-cover" style={{ objectPosition: `50% ${value ?? 50}%` }} />
        </div>
        <input id={id} type="range" min="0" max="100" value={value ?? 50} onChange={(e) => set(Number(e.target.value))} className="mt-2 block h-11 w-full max-w-[440px] accent-ink" />
        <p className="text-[15px] text-ash">Geser sampai bagian yang penting terlihat.</p>
      </div>
    );
  }

  let input;
  if (f.type === "textarea") input = <textarea {...common} rows={4} value={value ?? ""} onChange={on} />;
  else if (f.type === "lines" || f.type === "paragraphs") input = <Lines common={common} gap={f.type === "paragraphs" ? "\n\n" : "\n"} value={value} set={set} />;
  else if (f.type === "money")
    input = (
      <div className="relative max-w-[280px]">
        <span aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 text-ash">Rp</span>
        <input {...common} inputMode="numeric" value={dots(value)} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 12); set(d ? Number(d) : ""); }} className="field pl-12" />
      </div>
    );
  else if (f.type === "number")
    input = <input {...common} inputMode="numeric" value={value ?? ""} onChange={(e) => { const d = e.target.value.replace(/\D/g, "").slice(0, 7); set(d ? Number(d) : ""); }} className="field max-w-[160px]" />;
  else if (f.type === "date") input = <input {...common} type="date" value={value ?? ""} onChange={on} className="field max-w-[220px]" />;
  else {
    const kind = { url: "url", youtube: "url", email: "email", phone: "tel" }[f.type] ?? "text";
    input = <input {...common} type={kind === "tel" ? "tel" : "text"} inputMode={kind} maxLength={f.type === "text" ? f.max ?? 200 : undefined} value={value ?? ""} onChange={on} />;
  }
  return (
    <div>
      <label htmlFor={id} className="label">{f.label}</label>
      {input}
      {f.type === "youtube" && value && <p className="mt-1.5 text-[15px] text-ash">Tempel link lain untuk mengganti videonya.</p>}
      <Help id={help}>{f.help}</Help>
    </div>
  );
}

// Teksnya disimpan apa adanya selama diketik, supaya baris kosong tidak hilang di tengah jalan
function Lines({ common, gap, value, set }) {
  const [text, setText] = useState(() => (value ?? []).join(gap));
  return (
    <textarea {...common} rows={Math.min(12, Math.max(4, text.split("\n").length + 1))} value={text}
      onChange={(e) => {
        setText(e.target.value);
        set(e.target.value.split(/\n+/).map((s) => s.trim()).filter(Boolean));
      }} />
  );
}

function ImageField({ id, help, field: f, value, set, onBusy }) {
  const [state, setState] = useState({});
  const pick = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setState({ busy: true });
    onBusy(1);
    try {
      set(await uploadImage(file));
      setState({});
    } catch (err) {
      setState({ error: err.message });
    } finally {
      onBusy(-1);
    }
  };
  return (
    <div>
      <p id={`${id}-l`} className="label">{f.label}</p>
      <div className="flex flex-wrap items-center gap-4">
        {value && (
          <span className="block rounded-md bg-coal p-1">
            <Image src={value} alt="" width={320} height={200} sizes="320px" className="h-28 w-auto max-w-[220px] rounded object-contain" />
          </span>
        )}
        <label className="btn btn-line cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-2 focus-within:outline-seat">
          {state.busy ? "Mengunggah..." : value ? "Ganti gambar" : "Pilih gambar"}
          <input type="file" accept="image/*" disabled={state.busy} onChange={pick} aria-labelledby={`${id}-l`} aria-describedby={help} className="sr-only" />
        </label>
        {value && !f.required && !state.busy && <button type="button" onClick={() => set("")} className="link min-h-[44px] px-1">Hapus gambar</button>}
      </div>
      <p role="alert" className="mt-2 font-bold empty:hidden">{state.error}</p>
      <Help id={help}>{f.help}</Help>
    </div>
  );
}

function List({ field: f, value, set, root, onBusy }) {
  const items = value ?? [];
  const [keys, setKeys] = useState(() => items.map(key));
  const [opened, setOpened] = useState(null);
  const shift = (from, to) => { setKeys(move(keys, from, to)); set((old) => move(old, from, to)); };
  const drop = (i, name) => {
    if (!confirm((f.guard && f.guard(items[i])) || `Hapus ${name}?`)) return;
    setKeys(keys.filter((_, n) => n !== i));
    set((old) => old.filter((_, n) => n !== i));
  };
  const add = () => {
    const k = key();
    setKeys([...keys, k]);
    setOpened(k);
    set((old) => [...(old ?? []), {}]);
  };
  return (
    <section>
      <h3 className="label">{f.label}</h3>
      <ul className="space-y-2">
        {items.map((item, i) => {
          const name = (f.title && item[f.title]) || `${f.label} ${i + 1}`;
          return (
            <li key={keys[i]} className="relative rounded-md bg-mist">
              <details open={opened === keys[i] || undefined}>
                <summary className="flex min-h-[56px] cursor-pointer list-none items-center py-2 pl-4 pr-36 font-bold [&::-webkit-details-marker]:hidden">
                  {item.photo && <Image src={item.photo} alt="" width={80} height={100} sizes="80px" className="mr-3 h-11 w-9 shrink-0 rounded object-cover" />}
                  <span className="min-w-0 break-words underline decoration-[#a0a0a0] underline-offset-4">{name}</span>
                </summary>
                <div className="px-4 pb-6 pt-3">
                  <Fields fields={f.fields} value={item} root={root} onBusy={onBusy}
                    onChange={(fn) => set((old) => old.map((x, n) => (n === i ? fn(x) : x)))} />
                </div>
              </details>
              <div className="absolute right-1 top-1.5 flex">
                <IconButton icon="up" label={`Naikkan ${name}`} disabled={i === 0} onClick={() => shift(i, i - 1)} />
                <IconButton icon="down" label={`Turunkan ${name}`} disabled={i === items.length - 1} onClick={() => shift(i, i + 1)} />
                <IconButton icon="remove" label={`Hapus ${name}`} onClick={() => drop(i, name)} />
              </div>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={add} className="btn btn-line mt-3">{f.add}</button>
    </section>
  );
}
