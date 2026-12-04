import { convenios } from '../data/contenido'

export default function Convenios() {
  return (
    <section id="convenios" className="py-10 bg-clinical-surface border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Convenios Activos y Medios de Pago</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {convenios.map((convenio) => (
            <div key={convenio.name} className="bg-white py-3.5 px-4 rounded-xl border border-slate-200/70 text-center shadow-sm">
              <span className={`font-heading font-extrabold text-base ${convenio.nameClass}`}>{convenio.name}</span>
              <span className={`block text-[11px] ${convenio.detailClass}`}>{convenio.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
