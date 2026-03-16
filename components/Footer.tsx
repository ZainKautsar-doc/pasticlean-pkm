export function Footer() {
  return (
    <footer className="mt-8 border-t border-emerald-100 bg-white py-8">
      <div className="container-mobile space-y-4 text-sm text-slate-600">
        <p className="font-semibold text-slate-700">Tentang aplikasi</p>
        <p>Kontak: hello@pasticlean.com</p>
        <p>&copy; {new Date().getFullYear()} PastiClean. Semua hak dilindungi.</p>
      </div>
    </footer>
  );
}
