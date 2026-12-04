import { createContext, useContext, useMemo, useState } from 'react'

const AgendamientoContext = createContext(null)

export function AgendamientoProvider({ children }) {
  const [abierto, setAbierto] = useState(false)
  const [preset, setPreset] = useState({ tratamiento: '', especialista: '' })

  const value = useMemo(() => ({
    abierto,
    preset,
    openBookingModal(tratamiento = '', especialista = '') {
      setPreset({ tratamiento, especialista })
      setAbierto(true)
    },
    closeBookingModal() {
      setAbierto(false)
    },
  }), [abierto, preset])

  return (
    <AgendamientoContext.Provider value={value}>
      {children}
    </AgendamientoContext.Provider>
  )
}

export function useAgendamiento() {
  const context = useContext(AgendamientoContext)
  if (!context) {
    throw new Error('useAgendamiento debe usarse dentro de AgendamientoProvider')
  }
  return context
}
