import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { slugify } from "@/lib/format";

// /admin/pratinjau?film=layla membuka film yang masih disembunyikan, ?tutup=1 mengakhirinya
export async function GET(request) {
  const q = new URL(request.url).searchParams;
  const draft = await draftMode();
  if (q.get("tutup")) {
    draft.disable();
    redirect("/admin/film");
  }
  await requireAdmin();
  draft.enable();
  redirect(`/film/${slugify(q.get("film") ?? "")}`);
}
