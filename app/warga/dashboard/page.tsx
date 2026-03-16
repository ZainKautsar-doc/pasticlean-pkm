"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PublicUser } from "@/types/user";
import { clearAuthUser, getAuthUser } from "@/utils/auth";

export default function WargaDashboardPlaceholderPage() {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    setUser(getAuthUser());
  }, []);

  return (
    <main className="container-mobile min-h-screen py-8">
      <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-emerald-700">Warga Dashboard Placeholder</h1>
        <p className="mt-2 text-sm text-slate-600">
          Halaman dashboard warga belum diimplementasikan.
        </p>
        <p className="mt-4 text-sm text-slate-700">Login sebagai: {user?.email ?? "Unknown"}</p>
        <div className="mt-6 flex gap-3">
          <Link href="/" className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white">
            Kembali ke Beranda
          </Link>
          <button
            type="button"
            onClick={() => {
              clearAuthUser();
              window.location.href = "/login";
            }}
            className="rounded-xl border border-emerald-200 px-4 py-2 text-sm font-medium text-emerald-700"
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}
