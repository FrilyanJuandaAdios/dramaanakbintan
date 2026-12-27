export const rupiah = (n) => `Rp${new Intl.NumberFormat("id-ID").format(n)}`;

export const tierLeft = (t) => (t.limit ? Math.max(0, t.limit - (t.backers || 0)) : null);

export const slugify = (s = "") =>
  s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

// 6285893883536 -> +62 858 9388 3536
export const phoneLabel = (n) => `+${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5).replace(/(\d{4})(?=\d)/g, "$1 ")}`;

const day = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const period = (start, end) => day.formatRange(new Date(start), new Date(end));

// Ringkasan pendanaan dihitung dari paket, jadi angkanya tidak bisa saling bertentangan
export function fundingOf({ campaign }, now = new Date()) {
  const raised = campaign.tiers.reduce((sum, t) => sum + t.price * (t.backers || 0), 0);
  const end = new Date(`${campaign.endsAt}T23:59:59+07:00`);
  return {
    raised,
    target: campaign.target,
    percent: Math.floor((raised / campaign.target) * 100),
    daysLeft: Math.max(0, Math.ceil((end - now) / 86400000)),
  };
}

// Status baris jadwal terhadap waktu sekarang (WIB): "done" | "current" | "upcoming"
export function scheduleStatus({ start, end }, now) {
  if (now > new Date(`${end}T23:59:59+07:00`)) return "done";
  return now >= new Date(`${start}T00:00:00+07:00`) ? "current" : "upcoming";
}

export const isOpen = (film) => fundingOf(film).daysLeft > 0;

// Paket yang terpilih lebih dulu: yang kedua dari yang masih tersedia
export const firstTier = (tiers) => {
  const ready = tiers.filter((t) => tierLeft(t) !== 0);
  return (ready[1] ?? ready[0] ?? tiers[0]).id;
};
