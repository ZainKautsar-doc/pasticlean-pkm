"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { PublicUser } from "@/types/user";
import { getRedirectPathByRole, setAuthUser } from "@/utils/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!name.trim()) {
      setError("Nama wajib diisi");
      return;
    }

    if (!email.trim()) {
      setError("Email wajib diisi");
      return;
    }

    if (!password.trim()) {
      setError("Password wajib diisi");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const payload = (await response.json()) as { user?: PublicUser; message?: string };

      if (!response.ok || !payload.user) {
        setError(payload.message ?? "Registrasi gagal");
        return;
      }

      setAuthUser(payload.user);
      setSuccess("Registrasi berhasil. Anda akan diarahkan ke dashboard warga.");
      router.push(getRedirectPathByRole(payload.user.role));
    } catch {
      setError("Terjadi kesalahan koneksi");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="container-mobile flex min-h-screen items-center py-8">
      <div className="w-full rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-emerald-700">Daftar Akun</h1>
        <p className="mt-2 text-sm text-slate-600">Buat akun warga untuk mulai berkontribusi.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
              Nama
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"
              placeholder="Nama lengkap"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none transition focus:border-emerald-500"
              placeholder="Buat password"
            />
          </div>

          {error && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
          {success && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Memproses..." : "Daftar"}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-600">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-emerald-700 hover:underline">
            Login di sini
          </Link>
        </p>
      </div>
    </main>
  );
}
