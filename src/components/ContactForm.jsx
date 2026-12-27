"use client";
import { useState } from "react";

const empty = { name: "", address: "", whatsapp: "", program: "" };

export default function ContactForm({ programs, initialProgram }) {
  const options = [...programs, "Lainnya"];
  const [form, setForm] = useState({ ...empty, program: options.includes(initialProgram) ? initialProgram : "" });
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new URLSearchParams(form) });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error);
      setForm(empty);
      setState("sent");
    } catch {
      setState("error");
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6 self-start rounded-[10px] bg-white p-5 sm:p-9">
      <div><label htmlFor="name" className="label">Nama lengkap</label><input id="name" name="name" required autoComplete="name" value={form.name} onChange={set} className="field" /></div>
      <div><label htmlFor="whatsapp" className="label">Nomor WhatsApp</label><input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" required autoComplete="tel" placeholder="0812xxxx" value={form.whatsapp} onChange={set} className="field" /></div>
      <div><label htmlFor="address" className="label">Kota atau alamat</label><input id="address" name="address" required autoComplete="address-level2" value={form.address} onChange={set} className="field" /></div>
      <div>
        <label htmlFor="program" className="label">Yang kamu minati</label>
        <select id="program" name="program" required value={form.program} onChange={set} className="field min-h-[52px]">
          <option value="">Pilih satu</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <button disabled={state === "sending"} className="btn bg-ink text-white hover:bg-coal w-full disabled:opacity-60 sm:w-auto">{state === "sending" ? "Mengirim..." : "Kirim"}</button>
      <p role="status" className="font-bold empty:hidden">
        {state === "sent" && "Terkirim. Kami hubungi kamu lewat WhatsApp."}
        {state === "error" && "Belum terkirim. Coba lagi, atau langsung WhatsApp kami."}
      </p>
    </form>
  );
}
