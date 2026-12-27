// Foto dari HP dikecilkan di browser sebelum dikirim, supaya website tetap ringan
const SIDE = 2000;
const blobOf = (canvas, type) => new Promise((ok) => canvas.toBlob(ok, type, 0.84));

export async function uploadImage(file) {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) throw new Error("Gambar ini tidak bisa dibuka. Pakai JPG, PNG, atau WebP.");
  const scale = Math.min(1, SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  let blob = await blobOf(canvas, "image/webp");
  // Safari belum bisa membuat WebP dan memberi PNG. PNG hanya dipertahankan kalau aslinya bisa transparan
  if (blob?.type !== "image/webp" && !/png|webp/.test(file.type)) blob = await blobOf(canvas, "image/jpeg");
  if (!blob || blob.size > 4 * 1024 * 1024) throw new Error("Gambarnya masih terlalu besar. Coba yang lebih kecil.");
  const res = await fetch("/api/admin/gambar", { method: "POST", body: blob });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.url) throw new Error(json.error || "Gambar belum terkirim. Coba lagi.");
  return json.url;
}
