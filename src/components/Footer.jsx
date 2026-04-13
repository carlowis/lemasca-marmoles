export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-charcoal-900 pt-16 pb-8 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
          <div>
            <a href="#" className="font-serif text-3xl text-white/80 block mb-4">LEMASCA</a>
            <p className="text-white/40 text-sm font-light max-w-xs leading-relaxed">
              Especialistas en mármol, granito y silestone en Madrid.<br />
              Instalación y reparación para particulares y empresas.
            </p>
          </div>

          <div>
            <h4 className="text-white/50 text-xs uppercase tracking-widest mb-4">Servicios</h4>
            <ul className="space-y-2 text-white/40 text-sm font-light">
              <li><a href="#servicios" className="hover:text-gold transition-colors">Mármol</a></li>
              <li><a href="#servicios" className="hover:text-gold transition-colors">Granito</a></li>
              <li><a href="#servicios" className="hover:text-gold transition-colors">Silestone</a></li>
              <li><a href="#servicios" className="hover:text-gold transition-colors">Reparaciones</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white/50 text-xs uppercase tracking-widest mb-4">Contacto</h4>
            <ul className="space-y-2 text-white/40 text-sm font-light">
              <li>
                <a href="tel:609229744" className="hover:text-gold transition-colors">609 22 97 44</a>
              </li>
              <li>
                <a href="mailto:lemasca@lemascam.es" className="hover:text-gold transition-colors">
                  lemasca@lemascam.es
                </a>
              </li>
              <li className="text-white/30">Móstoles, Madrid</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-6 text-white/30 text-xs uppercase tracking-wider">
            <a href="#" className="hover:text-gold transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-gold transition-colors">Privacidad</a>
            <a href="#" className="hover:text-gold transition-colors">Cookies</a>
          </div>
          <p className="text-white/20 text-xs">
            © {year} Lemasca Mármoles. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
