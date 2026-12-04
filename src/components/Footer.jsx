export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-10 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-heading font-bold text-white text-base">PROVIDENTAL</span>
          <span className="block text-xs text-slate-500 mt-0.5">Clínica Odontológica Integral • Autorización Sanitaria SEREMI RM</span>
        </div>
        <div className="text-center sm:text-right">
          <p>© 2026 Clínica Dental Providencia. Todos los derechos reservados.</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Proyecto demostrativo de portafolio web comercial.</p>
        </div>
      </div>
    </footer>
  )
}
