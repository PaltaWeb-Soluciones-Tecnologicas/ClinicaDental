import { useAgendamiento } from '../context/AgendamientoContext'
import { especialistas, usarImagenRespaldo } from '../data/contenido'

export default function Equipo() {
  const { openBookingModal } = useAgendamiento()

  return (
    <section id="equipo" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-clinical-mint bg-clinical-mintLight px-3 py-1 rounded-full">Nuestro Equipo</span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-clinical-ink mt-3">
            Especialistas inscritos en la Superintendencia de Salud
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base">
            Atención cálida, cercana y basada en evidencia clínica para que pierdas el miedo al dentista.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {especialistas.map((persona) => (
            <div key={persona.id} className="bg-clinical-surface rounded-2xl overflow-hidden border border-slate-100 group">
              <div className="aspect-[4/3] overflow-hidden bg-clinical-blueLight">
                <img
                  src={persona.image}
                  onError={(event) => usarImagenRespaldo(event, persona.fallback)}
                  alt={persona.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-6">
                <span className={`text-xs font-bold uppercase tracking-wider ${persona.areaClass}`}>{persona.area}</span>
                <h3 className="font-heading font-bold text-xl text-clinical-ink mt-1">{persona.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{persona.credential}</p>
                <p className="text-sm text-slate-600 mt-3">{persona.bio}</p>
                <button
                  type="button"
                  onClick={() => openBookingModal(persona.booking, persona.doctor)}
                  className="mt-4 w-full py-2.5 bg-white hover:bg-clinical-blue hover:text-white text-clinical-blue font-semibold text-xs rounded-xl border border-slate-200 transition"
                >
                  {persona.button}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
