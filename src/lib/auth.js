import "server-only";
import { createHash, createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const NAME = "adab_admin";
const DAYS = 14;
const password = () => process.env.ADMIN_PASSWORD || "";

export const loginReady = () => password().length >= 12;

const same = (a, b) => {
  const h = (s) => createHash("sha256").update(s).digest();
  return timingSafeEqual(h(a), h(b));
};
export const passwordOk = (input) => loginReady() && same(input, password());

// Kuncinya diturunkan dari kata sandi: ganti kata sandi, semua yang masih login otomatis keluar
const sign = (exp) => createHmac("sha256", `adab-sesi:${password()}`).update(String(exp)).digest("base64url");

export async function startSession() {
  const exp = Date.now() + DAYS * 86400000;
  (await cookies()).set(NAME, `${exp}.${sign(exp)}`, {
    httpOnly: true,
    secure: !!process.env.VERCEL,
    sameSite: "lax",
    path: "/",
    maxAge: DAYS * 86400,
  });
}
export const endSession = async () => (await cookies()).delete(NAME);

export async function isAdmin() {
  if (!loginReady()) return false;
  const [exp, sig] = ((await cookies()).get(NAME)?.value ?? "").split(".");
  return !!sig && same(sig, sign(exp)) && Number(exp) > Date.now();
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/masuk");
}
