import { MessageCircle } from 'lucide-react'

export default function BotonWhatsApp() {
  return (
    <a
      href="https://wa.me/56912345678?text=Hola%20Cl%C3%ADnica%20ProviDental,%20vengo%20desde%20la%20web%20y%20me%20gustar%C3%ADa%20hacer%20una%20consulta."
      target="_blank"
      rel="noopener"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 hover:bg-[#20bd5a]"
    >
      <MessageCircle className="h-7 w-7 fill-current" />
    </a>
  )
}
