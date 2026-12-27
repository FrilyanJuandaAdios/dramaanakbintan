"use client";
import { useState, useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { reorder } from "@/app/admin/actions";
import { IconButton } from "./icons";
import { STATUS } from "./schema";

export default function ItemList({ type, items: initial }) {
  const [items, setItems] = useState(initial);
  const [error, setError] = useState("");
  const [busy, start] = useTransition();
  const groups = type === "film" ? Object.entries(STATUS).map(([status, title]) => ({ title, rows: items.filter((i) => i.status === status) })) : [{ rows: items }];

  const swap = (a, b) => {
    const before = items;
    const next = items.map((i) => (i === a ? b : i === b ? a : i));
    setItems(next);
    setError("");
    start(async () => {
      const r = await reorder({ type, ids: next.map((i) => i.id) }).catch(() => ({ errors: ["Urutan belum tersimpan. Coba lagi."] }));
      if (r?.errors) {
        setItems(before);
        setError(r.errors[0]);
      }
    });
  };

  if (!items.length) return <p>Belum ada isinya.</p>;
  return (
    <div className="space-y-12">
      <p role="alert" className="font-bold empty:hidden">{error}</p>
      {groups.filter((g) => g.rows.length).map((g, n) => (
        <section key={n}>
          {g.title && <h2 className="h-item mb-3">{g.title}</h2>}
          <ul className="divide-y divide-[#dcdcdc] border-y border-[#dcdcdc]">
            {g.rows.map((item, i) => (
              <li key={item.id} className="flex items-center gap-2 py-3">
                <Link href={`/admin/${type}/${item.id}`} className="group flex min-w-0 flex-1 items-center gap-4">
                  <span className={`relative block shrink-0 overflow-hidden rounded-md bg-ink ${type === "tim" ? "h-16 w-14" : "h-14 w-[88px] sm:h-16 sm:w-28"}`}>
                    {item.image && <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold leading-snug decoration-seat decoration-2 underline-offset-4 group-hover:underline">{item.title}</span>
                    {(item.hidden || item.note) && <span className="block text-[15px] text-ash">{item.hidden ? "Disembunyikan" : item.note}</span>}
                  </span>
                </Link>
                <IconButton icon="up" label={`Naikkan ${item.title}`} disabled={i === 0 || busy} onClick={() => swap(item, g.rows[i - 1])} />
                <IconButton icon="down" label={`Turunkan ${item.title}`} disabled={i === g.rows.length - 1 || busy} onClick={() => swap(item, g.rows[i + 1])} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
