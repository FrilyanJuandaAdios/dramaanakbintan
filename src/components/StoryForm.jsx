"use client";
import { useState } from "react";

// Cerita dikirim lewat WhatsApp tim
export default function StoryForm({ whatsapp, initial }) {
  const [form, setForm] = useState({ cerita: initial, nama: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const text = `Halo ADAB, saya ${form.nama}. Saya mau kirim cerita.\n\n${form.cerita}`;
    window.location.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  };

  return (
    <form onSubmit={submit} className="space-y-6 rounded-[10px] bg-white p-5 text-ink sm:p-9">
      <div>
        <label htmlFor="cerita" className="label">Ceritamu</label>
        <textarea id="cerita" required rows={7} maxLength={1500} value={form.cerita} onChange={set("cerita")} placeholder="Seorang nelayan yang takut laut..." className="field" />
      </div>
      <div>
        <label htmlFor="nama" className="label">Nama</label>
        <input id="nama" required autoComplete="name" maxLength={80} value={form.nama} onChange={set("nama")} className="field" />
      </div>
      <div>
        <button className="btn btn-seat w-full sm:w-auto">Kirim lewat WhatsApp</button>
      </div>
    </form>
  );
}
