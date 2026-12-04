import { useEffect, useRef, useState } from 'react'
import { ArrowRight, MoveHorizontal } from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'
import { usarImagenRespaldo } from '../data/contenido'

export default function Resultados() {
  const { openBookingModal } = useAgendamiento()
  const [posicion, setPosicion] = useState(50)
  const contenedorRef = useRef(null)
  const imagenAntesRef = useRef(null)

  useEffect(() => {
    const sincronizarAncho = () => {
      if (contenedorRef.current && imagenAntesRef.current) {
        imagenAntesRef.current.style.width = `${contenedorRef.current.offsetWidth}px`
      }
    }

    sincronizarAncho()
    window.addEventListener('resize', sincronizarAncho)
    window.addEventListener('load', sincronizarAncho)
    return () => {
      window.removeEventListener('resize', sincronizarAncho)
      window.removeEventListener('load', sincronizarAncho)
    }
  }, [])

  return (
    <section id="resultados" className="py-16 lg:py-24 bg-clinical-surface border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-clinical-blue bg-clinical-blueLight px-3 py-1 rounded-full">Resultados Reales</span>
            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-clinical-ink">
              Transformaciones diseñadas a medida
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Desliza la barra sobre la imagen para comparar el antes y después de nuestros tratamientos combinados de ortodoncia invisible y estética conservadora.
            </p>
            <div className="bg-white p-4 rounded-2xl border border-slate-200/70 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-clinical-blue">
                <span>CASO CLÍNICO #142</span>
                <span>DURACIÓN: 6 MESES</span>
              </div>
              <p className="text-sm font-semibold text-clinical-ink">Alineación + Blanqueamiento Clínico</p>
              <p className="text-xs text-slate-500">Paciente de 31 años. Corrección de apiñamiento anterior sin desgaste dental.</p>
            </div>
            <button
              type="button"
              onClick={() => openBookingModal('Evaluación Estética Dental')}
              className="px-6 py-3.5 bg-clinical-blue hover:bg-clinical-blueDark text-white font-bold rounded-xl transition inline-flex items-center gap-2 text-sm"
            >
              Quiero evaluar mi sonrisa
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7">
            <div
              ref={contenedorRef}
              className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden shadow-xl border-4 border-white select-none"
            >
              <img
                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=80"
                onError={(event) => usarImagenRespaldo(event, 'https://placehold.co/900x560/E6F5F0/2D8A6D?text=Despues+del+Tratamiento')}
                alt="Sonrisa después del tratamiento dental"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <span className="absolute top-4 right-4 bg-clinical-mint text-white text-xs font-bold px-3 py-1 rounded-full shadow">DESPUÉS</span>

              <div className="absolute inset-0 overflow-hidden" style={{ width: `${posicion}%` }}>
                <img
                  ref={imagenAntesRef}
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1000&q=80"
                  onError={(event) => usarImagenRespaldo(event, 'https://placehold.co/900x560/EBF3FA/1D5B9E?text=Antes+del+Tratamiento')}
                  alt="Sonrisa antes del tratamiento dental"
                  className="w-full h-full object-cover max-w-none filter sepia-[.25] brightness-90"
                />
                <span className="absolute top-4 left-4 bg-slate-800/80 text-white text-xs font-bold px-3 py-1 rounded-full">ANTES</span>
              </div>

              <div className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize" style={{ left: `${posicion}%` }}>
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-clinical-blue text-white shadow-xl flex items-center justify-center border-2 border-white">
                  <MoveHorizontal className="w-5 h-5" />
                </div>
              </div>

              <input
                type="range"
                min="5"
                max="95"
                value={posicion}
                aria-label="Comparar antes y después"
                onChange={(event) => setPosicion(Number(event.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
