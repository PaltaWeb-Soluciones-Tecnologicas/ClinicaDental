import {
  Calendar,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'
import { usarImagenRespaldo } from '../data/contenido'

const imagenHero = 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80'
const imagenRespaldo = 'https://placehold.co/1600x900/154478/EBF3FA?text=Clinica+Dental+Moderna'

export default function Hero() {
  const { openBookingModal } = useAgendamiento()

  return (
    <section className="relative isolate overflow-hidden bg-clinical-blueDark">
      <img
        src={imagenHero}
        onError={(event) => usarImagenRespaldo(event, imagenRespaldo)}
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[72%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-clinical-blueDark/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-clinical-blueDark/85 via-clinical-blueDark/35 to-clinical-blueDark/55 lg:bg-gradient-to-r lg:from-clinical-blueDark/95 lg:via-clinical-blueDark/72 lg:to-clinical-blueDark/25" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-clinical-surface to-transparent" />

      <div className="relative mx-auto flex max-w-7xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:min-h-[620px] lg:px-8 lg:py-24">
        <div className="max-w-2xl space-y-6 drop-shadow-[0_8px_24px_rgba(12,36,64,0.35)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm sm:text-sm">
            <ShieldCheck className="h-4 w-4 text-clinical-mintLight" />
            Diagnóstico Digital 3D + Presupuesto Sin Sorpresas
          </div>

          <h1 className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            Recupera la confianza en tu sonrisa con <span className="text-clinical-mintLight">odontología sin dolor</span>.
          </h1>

          <p className="text-base leading-relaxed text-blue-100 sm:text-lg">
            Especialistas certificados en implantología, ortodoncia invisible y estética dental en el corazón de Providencia. Atendemos con <strong className="font-semibold text-white">Fonasa, Isapres y hasta 12 cuotas sin interés</strong>.
          </p>

          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={() => openBookingModal('Evaluación General + Radiografía')}
              className="flex items-center justify-center gap-2 rounded-xl bg-clinical-coral px-7 py-4 text-base font-bold text-white shadow-lg shadow-orange-950/30 transition hover:bg-clinical-coralHover"
            >
              <Calendar className="h-5 w-5" />
              Agendar Evaluación
            </button>
            <a
              href="https://wa.me/56912345678?text=Hola%20Cl%C3%ADnica%20ProviDental,%20quisiera%20agendar%20una%20evaluaci%C3%B3n%20dental."
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/15 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-clinical-blueDark/20 backdrop-blur-md transition hover:bg-white/25"
            >
              <MessageCircle className="h-5 w-5 text-clinical-mintLight" />
              Consultar por WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-4">
            <div className="flex items-center gap-2">
              <div className="flex text-amber-300">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-white">4.9/5</span>
              <span className="text-xs text-blue-100">(+640 reseñas en Google)</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-blue-100 sm:text-sm">
              <CheckCircle2 className="h-4 w-4 text-clinical-mintLight" />
              Reembolso directo en clínica (I-Med)
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
