import { useState } from 'react'
import { CalendarCheck, Menu, Sparkles } from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'

const enlaces = [
  { href: '#tratamientos', label: 'Tratamientos' },
  { href: '#convenios', label: 'Convenios e Isapres' },
  { href: '#resultados', label: 'Casos Clínicos' },
  { href: '#equipo', label: 'Especialistas' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export default function Navegacion() {
  const { openBookingModal } = useAgendamiento()
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => setMenuAbierto(false)

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-clinical-blue flex items-center justify-center text-white shadow-md group-hover:bg-clinical-blueDark transition">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-clinical-blue block leading-none">
                PROVI<span className="text-clinical-mint">DENTAL</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500 tracking-wider uppercase">Clínica Odontológica</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            {enlaces.map((enlace) => (
              <a key={enlace.href} href={enlace.href} className="hover:text-clinical-blue transition">
                {enlace.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              onClick={() => openBookingModal('Urgencia Dental')}
              className="px-4 py-2.5 text-sm font-semibold text-clinical-blue bg-clinical-blueLight hover:bg-blue-100 rounded-xl transition"
            >
              Urgencia
            </button>
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="px-5 py-2.5 text-sm font-bold text-white bg-clinical-coral hover:bg-clinical-coralHover rounded-xl shadow-md shadow-orange-500/20 transition flex items-center gap-2"
            >
              <CalendarCheck className="w-4 h-4" />
              Agendar Hora
            </button>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Abrir menú"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className={`${menuAbierto ? '' : 'hidden'} lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-6 space-y-3 shadow-lg`}>
        {enlaces.map((enlace) => (
          <a
            key={enlace.href}
            href={enlace.href}
            onClick={cerrarMenu}
            className="block py-2 text-base font-medium text-slate-700 hover:text-clinical-blue"
          >
            {enlace.label}
          </a>
        ))}
        <div className="pt-3 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              cerrarMenu()
              openBookingModal()
            }}
            className="w-full py-3 text-center font-bold text-white bg-clinical-coral rounded-xl shadow"
          >
            Agendar Evaluación Online
          </button>
        </div>
      </div>
    </header>
  )
}
