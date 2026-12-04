import { CalendarCheck, Info, Navigation } from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'

export default function Ubicacion() {
  const { openBookingModal } = useAgendamiento()

  return (
    <section id="ubicacion" className="py-16 bg-clinical-surface border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-clinical-blue rounded-3xl p-8 sm:p-12 text-white shadow-xl grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">Estamos en Providencia</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight">
              Agenda tu evaluación hoy y recibe tu presupuesto detallado en el acto.
            </h2>
            <p className="text-blue-100 text-sm sm:text-base max-w-xl">
              Av. Providencia 2133, Oficina 402. A solo 2 minutos caminando de Estación Metro Los Leones (L1 y L6). Estacionamiento subterráneo disponible en el edificio.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="px-6 py-3.5 bg-clinical-coral hover:bg-clinical-coralHover text-white font-bold rounded-xl shadow-lg transition flex items-center gap-2 text-sm"
              >
                <CalendarCheck className="w-4 h-4" />
                Reservar Hora Online
              </button>
              <a
                href="https://maps.google.com/?q=Av.+Providencia+2133,+Providencia,+Chile"
                target="_blank"
                rel="noopener"
                className="px-5 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl transition flex items-center gap-2 text-sm"
              >
                <Navigation className="w-4 h-4" />
                Abrir en Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-clinical-ink p-6 rounded-2xl shadow-lg space-y-4">
            <h3 className="font-heading font-bold text-lg text-clinical-blue">Horarios de Atención</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Lunes a Viernes</span>
                <span className="font-semibold">08:30 – 20:00 hrs</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Sábados</span>
                <span className="font-semibold">09:00 – 14:00 hrs</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-600">Domingos y Festivos</span>
                <span className="text-slate-400">Cerrado</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-clinical-mintLight text-clinical-mint text-xs font-medium flex items-center gap-2">
              <Info className="w-4 h-4 shrink-0" />
              Confirmamos tu hora vía WhatsApp 24 hrs antes para tu comodidad.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
