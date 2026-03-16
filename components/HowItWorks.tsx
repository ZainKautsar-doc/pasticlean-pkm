const steps = [
  "Laporkan lokasi sampah",
  "Admin memverifikasi laporan",
  "Petugas melakukan pengangkutan",
  "Warga mendapatkan reward poin",
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="container-mobile py-6 sm:py-10">
      <h2 className="text-xl font-bold text-emerald-700">Cara Kerja</h2>
      <div className="mt-4 grid gap-3">
        {steps.map((step, index) => (
          <div key={step} className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-500">
              Step {index + 1}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-700">{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
