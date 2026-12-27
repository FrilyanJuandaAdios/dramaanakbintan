import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "@/cms/AdminShell";
import Editor from "@/cms/Editor";
import { schemaOf, collections, pages } from "@/cms/schema";
import { requireAdmin } from "@/lib/auth";
import { getItems } from "@/lib/content";

export const metadata = { title: "Ubah isi" };

export default async function Ubah({ params, searchParams }) {
  await requireAdmin();
  const { type, id } = await params;
  const known = type === "halaman" ? Object.hasOwn(pages, id) : Object.hasOwn(collections, type);
  if (!known) notFound();
  const schema = schemaOf(type, id);
  const isNew = type !== "halaman" && id === "baru";
  const row = isNew ? { data: schema.blank, version: 0 } : (await getItems()).find((r) => r.type === type && r.id === id);
  if (!row) notFound();
  return (
    <AdminShell active={type === "halaman" ? id : type}>
      {type !== "halaman" && <Link href={`/admin/${type}`} className="link inline-block py-2">Semua {schema.label.toLowerCase()}</Link>}
      <Editor key={`${type}/${id}`} type={type} id={id} version={row.version} initial={row.data} fresh={!!(await searchParams).baru} />
    </AdminShell>
  );
}
