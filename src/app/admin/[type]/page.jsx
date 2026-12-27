import Link from "next/link";
import { notFound } from "next/navigation";
import AdminShell from "@/cms/AdminShell";
import ItemList from "@/cms/ItemList";
import { collections } from "@/cms/schema";
import { requireAdmin } from "@/lib/auth";
import { getItems } from "@/lib/content";

export async function generateMetadata({ params }) {
  return { title: collections[(await params).type]?.label };
}

export default async function Daftar({ params }) {
  await requireAdmin();
  const { type } = await params;
  if (!Object.hasOwn(collections, type)) notFound();
  const schema = collections[type];
  const items = (await getItems())
    .filter((r) => r.type === type)
    .map(({ id, data }) => ({
      id,
      title: data[schema.title],
      image: data[schema.image] || null,
      status: data.status,
      note: type === "tim" ? data.role : "",
      hidden: type === "film" && !data.published,
    }));
  return (
    <AdminShell active={type}>
      <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
        <h1 className="h-sec">{schema.label}</h1>
        <Link href={`/admin/${type}/baru`} className="btn btn-seat">Tambah {schema.one}</Link>
      </div>
      <ItemList key={items.map((i) => i.id).join()} type={type} items={items} />
    </AdminShell>
  );
}
