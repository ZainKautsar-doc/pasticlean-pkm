import Link from "next/link";

export function Hero() {
  return (
    <section className="container-mobile py-10 sm:py-14">
      <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 to-emerald-700 px-6 py-10 text-white shadow-lg sm:px-10">
        <p className="mb-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
          Gerakan Bersih Lingkungan
        </p>
        <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl">PastiClean</h1>
        <p className="mt-3 max-w-md text-sm text-emerald-50 sm:text-base">
          Laporkan Sampah, Bersihkan Lingkungan Bersama
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            Mulai Melaporkan
          </Link>
          <Link
            href="/login"
            className="rounded-full border border-white/70 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Login
          </Link>
        </div>
      </div>
    </section>
  );
}
