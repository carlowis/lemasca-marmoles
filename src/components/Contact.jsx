import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // En producción aquí se conectaría con un servicio de email
    setSent(true)
  }

  return (
    <section id="contacto" className="py-32 bg-charcoal-800 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* Info */}
        <div>
          <h2 className="font-serif text-4xl md:text-5xl text-warmwhite mb-6">
            Hablemos de su Proyecto.
          </h2>
          <p className="text-white/60 font-light text-lg mb-12 max-w-md">
            Contáctenos para agendar una visita a nuestro taller o pedir un
            presupuesto sin compromiso. Trabajamos en toda la Comunidad de Madrid.
          </p>

          <div className="space-y-10">
            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-colors text-gold text-xl">
                📍
              </div>
              <div>
                <h4 className="text-white/50 text-xs uppercase tracking-widest mb-1">Zona de Trabajo</h4>
                <p className="text-warmwhite text-lg font-light">
                  Móstoles y toda la<br />Comunidad de Madrid
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-colors text-gold text-xl">
                📞
              </div>
              <div>
                <h4 className="text-white/50 text-xs uppercase tracking-widest mb-1">Teléfono Directo</h4>
                <a href="tel:609229744" className="text-warmwhite text-xl font-light hover:text-gold transition-colors">
                  609 22 97 44
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-colors text-gold text-xl">
                ✉️
              </div>
              <div>
                <h4 className="text-white/50 text-xs uppercase tracking-widest mb-1">Email</h4>
                <a href="mailto:lemasca@lemascam.es" className="text-warmwhite text-lg font-light hover:text-gold transition-colors">
                  lemasca@lemascam.es
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-charcoal-900 p-10 md:p-14 border border-white/5 relative">
          <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-gold/50" />
          <div className="absolute bottom-0 left-0 w-20 h-20 border-b border-l border-gold/50" />

          <h3 className="font-serif text-2xl text-warmwhite mb-8">Solicitar Presupuesto</h3>

          {sent ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✦</div>
              <p className="font-serif text-2xl text-warmwhite mb-2">¡Mensaje recibido!</p>
              <p className="text-white/50 font-light">Le contactaremos en breve.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="relative">
                <label htmlFor="name" className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                  Nombre completo
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-warmwhite focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="relative">
                <label htmlFor="email" className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-warmwhite focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              <div className="relative">
                <label htmlFor="service" className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                  Interés Principal
                </label>
                <select
                  id="service"
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-charcoal-900 border-b border-white/20 py-3 text-warmwhite focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                >
                  <option value="">Seleccione...</option>
                  <option value="cocina">Encimera de Cocina</option>
                  <option value="bano">Revestimiento de Baño</option>
                  <option value="suelo">Pavimentos / Suelos</option>
                  <option value="escalera">Escaleras / Fachadas</option>
                  <option value="reparacion">Reparación</option>
                  <option value="otro">Otro Proyecto</option>
                </select>
              </div>

              <div className="relative">
                <label htmlFor="message" className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                  Detalles del Proyecto
                </label>
                <textarea
                  id="message"
                  rows={3}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-warmwhite focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-charcoal-900 py-4 font-semibold uppercase tracking-[0.2em] text-sm hover:bg-[#d4b16a] transition-colors cursor-pointer"
              >
                Enviar Solicitud
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
