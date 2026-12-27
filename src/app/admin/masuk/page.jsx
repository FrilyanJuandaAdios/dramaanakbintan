import Image from "next/image";
import { redirect } from "next/navigation";
import LoginForm from "@/cms/LoginForm";
import { isAdmin, loginReady } from "@/lib/auth";

export const metadata = { title: "Masuk" };

export default async function Masuk() {
  if (await isAdmin()) redirect("/admin/film");
  return (
    <main className="grid min-h-screen place-items-center bg-ink px-5 py-12">
      <div className="w-full max-w-[420px] rounded-[10px] bg-white p-6 sm:p-9">
        <Image src="/img/logo-merah.webp" alt="ADAB Productions" width={900} height={211} priority sizes="180px" className="h-[38px] w-auto" />
        <h1 className="h-item mt-8">Kelola website</h1>
        {loginReady() ? (
          <LoginForm />
        ) : (
          <p className="mt-4">Login belum bisa dipakai. Atur dulu ADMIN_PASSWORD, paling sedikit 12 huruf, di pengaturan website.</p>
        )}
      </div>
    </main>
  );
}
