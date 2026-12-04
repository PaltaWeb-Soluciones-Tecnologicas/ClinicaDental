import { AgendamientoProvider } from './context/AgendamientoContext'
import Navegacion from './components/Navegacion'
import Hero from './components/Hero'
import Convenios from './components/Convenios'
import Tratamientos from './components/Tratamientos'
import Resultados from './components/Resultados'
import Equipo from './components/Equipo'
import Ubicacion from './components/Ubicacion'
import Footer from './components/Footer'
import BotonWhatsApp from './components/BotonWhatsApp'
import ModalAgendamiento from './components/ModalAgendamiento'

export default function App() {
  return (
    <AgendamientoProvider>
      <Navegacion />
      <Hero />
      <Convenios />
      <Tratamientos />
      <Resultados />
      <Equipo />
      <Ubicacion />
      <Footer />
      <BotonWhatsApp />
      <ModalAgendamiento />
    </AgendamientoProvider>
  )
}
