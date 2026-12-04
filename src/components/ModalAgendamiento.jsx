import { useEffect, useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { useAgendamiento } from '../context/AgendamientoContext'
import { horarios, opcionesEspecialista, opcionesTratamiento, previsiones } from '../data/contenido'

function fechaHoy() {
  return new Date().toISOString().split('T')[0]
}

function coincidencia(opciones, texto) {
  if (!texto) return ''
  const busqueda = texto.toLowerCase()
  const encontrada = opciones.find((opcion) => opcion.value.toLowerCase().includes(busqueda))
  return encontrada ? encontrada.value : ''
}

export default function ModalAgendamiento() {
  const { abierto, preset, closeBookingModal } = useAgendamiento()
  const [paso, setPaso] = useState(1)
  const [tratamiento, setTratamiento] = useState(opcionesTratamiento[0].value)
  const [especialista, setEspecialista] = useState(opcionesEspecialista[0].value)
  const [prevision, setPrevision] = useState('Fonasa')
  const [fecha, setFecha] = useState(fechaHoy)
  const [hora, setHora] = useState('15:30')
  const [nombre, setNombre] = useState('')
  const [rut, setRut] = useState('')
  const [telefono, setTelefono] = useState('')
  const [error, setError] = useState('')
  const [resumen, setResumen] = useState(null)

  useEffect(() => {
    if (!abierto) return
    setPaso(1)
    const tratamientoCoincidente = coincidencia(opcionesTratamiento, preset.tratamiento)
    const especialistaCoincidente = coincidencia(opcionesEspecialista, preset.especialista)
    if (tratamientoCoincidente) setTratamiento(tratamientoCoincidente)
    if (especialistaCoincidente) setEspecialista(especialistaCoincidente)
  }, [abierto, preset])

  const confirmarReserva = (event) => {
    event.preventDefault()
    if (!nombre.trim() || !telefono.trim()) {
      setError('Por favor completa tu nombre y teléfono de contacto.')
      return
    }
    setError('')
    setResumen({
      paciente: nombre.trim(),
      tratamiento,
      especialista,
      fecha,
      hora,
      prevision,
    })
    setPaso(4)
  }

  const clasePaso = (numero) => (numero <= paso ? 'text-clinical-blue' : 'text-slate-400')

  return (
    <div
      className={`fixed inset-0 z-50 items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm ${abierto ? 'flex' : 'hidden'}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeBookingModal()
      }}
    >
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-[fadeIn_0.2s_ease-out]">
        <div className="bg-clinical-blue px-6 py-4 text-white flex justify-between items-center">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">Reserva Online 24/7</span>
            <h3 className="font-heading font-bold text-lg">Agendar Hora Dental</h3>
          </div>
          <button
            type="button"
            onClick={closeBookingModal}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-clinical-surface px-6 py-3 border-b border-slate-100 flex items-center justify-between text-xs font-semibold">
          <span className={clasePaso(1)}>1. Servicio</span>
          <span className="text-slate-300">→</span>
          <span className={clasePaso(2)}>2. Fecha y Hora</span>
          <span className="text-slate-300">→</span>
          <span className={clasePaso(3)}>3. Tus Datos</span>
        </div>

        <div className="p-6">
          <div className={paso === 1 ? 'space-y-4' : 'hidden'}>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Tratamiento o Motivo</label>
              <select
                value={tratamiento}
                onChange={(event) => setTratamiento(event.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-clinical-blue bg-white"
              >
                {opcionesTratamiento.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>{opcion.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Especialista</label>
              <select
                value={especialista}
                onChange={(event) => setEspecialista(event.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-clinical-blue bg-white"
              >
                {opcionesEspecialista.map((opcion) => (
                  <option key={opcion.value} value={opcion.value}>{opcion.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Previsión de Salud</label>
              <div className="grid grid-cols-3 gap-2">
                {previsiones.map((item) => {
                  const activo = prevision === item
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPrevision(item)}
                      className={activo
                        ? 'py-2 px-3 rounded-xl border border-clinical-blue bg-clinical-blueLight text-clinical-blue text-xs font-bold'
                        : 'py-2 px-3 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold'}
                    >
                      {item}
                    </button>
                  )
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setPaso(2)}
              className="w-full py-3.5 bg-clinical-blue hover:bg-clinical-blueDark text-white font-bold rounded-xl transition text-sm mt-2"
            >
              Continuar a Horarios
            </button>
          </div>

          <div className={paso === 2 ? 'space-y-4' : 'hidden space-y-4'}>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Selecciona Fecha</label>
              <input
                type="date"
                min={fechaHoy()}
                value={fecha}
                onChange={(event) => setFecha(event.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-clinical-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">Bloques Disponibles</label>
              <div className="grid grid-cols-3 gap-2">
                {horarios.map((bloque) => {
                  const activo = hora === bloque
                  return (
                    <button
                      key={bloque}
                      type="button"
                      onClick={() => setHora(bloque)}
                      className={activo
                        ? 'py-2.5 rounded-xl border border-clinical-blue bg-clinical-blueLight text-clinical-blue text-xs font-bold'
                        : 'py-2.5 rounded-xl border border-slate-200 text-xs font-semibold hover:border-clinical-blue'}
                    >
                      {bloque} hrs
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              <button type="button" onClick={() => setPaso(1)} className="w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm">Atrás</button>
              <button type="button" onClick={() => setPaso(3)} className="w-2/3 py-3 bg-clinical-blue hover:bg-clinical-blueDark text-white font-bold rounded-xl text-sm">Siguiente</button>
            </div>
          </div>

          <form onSubmit={confirmarReserva} className={paso === 3 ? 'space-y-3.5' : 'hidden space-y-3.5'}>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Nombre y Apellido</label>
              <input
                type="text"
                required
                value={nombre}
                onChange={(event) => setNombre(event.target.value)}
                placeholder="Ej: Javiera González"
                className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-clinical-blue"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">RUT (Opcional)</label>
                <input
                  type="text"
                  value={rut}
                  onChange={(event) => setRut(event.target.value)}
                  placeholder="12.345.678-9"
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-clinical-blue"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Teléfono / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={telefono}
                  onChange={(event) => setTelefono(event.target.value)}
                  placeholder="+56 9 8765 4321"
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-clinical-blue"
                />
              </div>
            </div>
            <p className={`${error ? '' : 'hidden'} text-xs text-red-600 font-medium`}>{error}</p>

            <div className="flex gap-2.5 pt-2">
              <button type="button" onClick={() => setPaso(2)} className="w-1/3 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm">Atrás</button>
              <button type="submit" className="w-2/3 py-3.5 bg-clinical-coral hover:bg-clinical-coralHover text-white font-bold rounded-xl shadow-md text-sm">Confirmar Reserva</button>
            </div>
          </form>

          <div className={paso === 4 ? 'text-center py-4 space-y-4' : 'hidden text-center py-4 space-y-4'}>
            <div className="w-16 h-16 rounded-full bg-clinical-mintLight text-clinical-mint flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-xl text-clinical-ink">¡Hora Reservada con Éxito!</h4>
              <p className="text-xs text-slate-500 mt-1">Hemos enviado el comprobante y ubicación a tu WhatsApp.</p>
            </div>
            {resumen && (
              <div className="bg-clinical-surface p-4 rounded-2xl text-left text-xs space-y-1.5 border border-slate-200/70">
                <p><strong>Paciente:</strong> {resumen.paciente}</p>
                <p><strong>Tratamiento:</strong> {resumen.tratamiento}</p>
                <p><strong>Especialista:</strong> {resumen.especialista}</p>
                <p><strong>Fecha y Hora:</strong> {resumen.fecha} a las {resumen.hora} hrs</p>
                <p><strong>Previsión:</strong> {resumen.prevision}</p>
              </div>
            )}
            <button type="button" onClick={closeBookingModal} className="w-full py-3 bg-clinical-blue text-white font-bold rounded-xl text-sm">
              Listo, volver al sitio
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
