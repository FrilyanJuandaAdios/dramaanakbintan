"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export default function LoginForm() {
  const [error, action, busy] = useActionState(login, null);
  return (
    <form action={action} className="mt-5 space-y-5">
      <div>
        <label htmlFor="password" className="label">Kata sandi</label>
        <input id="password" name="password" type="password" required autoFocus autoComplete="current-password" className="field" />
      </div>
      <p role="alert" className="font-bold empty:hidden">{error}</p>
      <button disabled={busy} className="btn btn-seat w-full disabled:opacity-60">{busy ? "Memeriksa..." : "Masuk"}</button>
    </form>
  );
}
