import { useState } from 'react'
import { Check } from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'
import { filtrosTratamiento, tratamientos } from '../data/contenido'

export default function Tratamientos() {
  const { openBookingModal } = useAgendamiento()
  const [filtro, setFiltro] = useState('all')

  const visibles = tratamientos.filter((item) => filtro === 'all' || item.category === filtro)

  return (
    <section id="tratamientos" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-clinical-mint bg-clinical-mintLight px-3 py-1 rounded-full">Especialidades Odontológicas</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-clinical-ink mt-3">
            Soluciones integrales para cada etapa de tu vida
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Tecnología de escaneo intraoral 3D para diagnósticos precisos, rápidos y sin moldes incómodos.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filtrosTratamiento.map((item) => {
            const activo = filtro === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFiltro(item.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                  activo
                    ? 'bg-clinical-blue text-white'
                    : `bg-clinical-surface text-slate-600${item.id === 'all' ? '' : ' hover:bg-slate-200/70'}`
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibles.map((item) => {
            const Icono = item.icon
            return (
              <div
                key={item.id}
                className="bg-clinical-surface rounded-2xl p-6 border border-slate-100 hover:border-clinical-blue/30 hover:shadow-lg transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.iconClass}`}>
                      <Icono className="w-6 h-6" />
                    </div>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${item.badgeClass}`}>{item.badge}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-clinical-ink">{item.title}</h3>
                  <p className="text-slate-600 text-sm mt-2 leading-relaxed">{item.description}</p>
                  <ul className="mt-4 space-y-1.5 text-xs text-slate-600">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-clinical-mint" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-slate-500 block">{item.priceLabel}</span>
                    <span className={item.priceClass}>{item.price}</span>
                  </div>
                  <button type="button" onClick={() => openBookingModal(item.booking)} className={item.buttonClass}>
                    {item.buttonLabel}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
