export default function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-end pb-24 md:pb-32 px-6 md:px-12 pt-32">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/marmol-home.jpg"
          alt="Superficie de mármol blanco de lujo - Lemasca Mármoles Madrid"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/80 via-charcoal-900/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-end gap-10">
        <div className="max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-gold" />
            <span className="text-gold text-xs uppercase tracking-[0.3em] font-semibold">Especialistas en Madrid</span>
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-warmwhite mb-8">
            La Elegancia <br />
            <span className="italic text-white/90">Eterna</span> de la <br />
            Piedra Natural.
          </h1>

          <p className="text-warmwhite/70 font-light text-lg md:text-xl max-w-xl leading-relaxed mb-10">
            Más de 30 años transformando mármol, granito y silestone en obras que perduran.
            Instalación profesional en toda la Comunidad de Madrid.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.15em] border-b border-gold pb-1 hover:text-gold transition-colors group w-fit"
            >
              Ver nuestros trabajos
              <span className="text-gold group-hover:translate-x-2 transition-transform duration-300">→</span>
            </a>
            <a
              href="tel:609229744"
              className="inline-flex items-center gap-2 text-sm text-warmwhite/60 hover:text-gold transition-colors w-fit"
            >
              📞 609 22 97 44
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden md:flex flex-col items-center gap-4 text-white/50">
          <span className="text-[10px] uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>
            Descubrir
          </span>
          <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-gold" style={{ animation: 'slideDown 2s ease-in-out infinite' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
