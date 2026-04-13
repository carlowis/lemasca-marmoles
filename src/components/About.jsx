export default function About() {
  return (
    <section id="nosotros" className="py-32 bg-warmwhite text-charcoal-900 mt-20 relative overflow-hidden">
      {/* Decorative bg text */}
      <div className="absolute top-0 right-[-10%] text-[20vw] font-serif leading-none opacity-5 select-none pointer-events-none whitespace-nowrap text-charcoal-900">
        Maestría
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center gap-20">
        {/* Text */}
        <div className="w-full lg:w-5/12">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-8 bg-charcoal-900" />
            <span className="text-charcoal-900 uppercase tracking-widest text-xs font-semibold">Taller Artesano</span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight text-charcoal-900">
            Herencia, Precisión<br />
            y <span className="italic text-gold">Corte Perfecto.</span>
          </h2>

          <div className="space-y-6 text-charcoal-800/80 font-light text-base md:text-lg">
            <p>
              En <strong className="font-medium">Lemasca Mármoles</strong> somos especialistas en trabajos de
              instalación y reparación de mármol en Móstoles, trabajando en toda la{' '}
              <strong className="font-medium">Comunidad de Madrid</strong>.
            </p>
            <p>
              Ofrecemos un amplio servicio de distribución, transporte y venta de mármol y otros materiales
              como el granito y el silestone, al mejor precio y con una calidad excelente.
            </p>
            <p>
              Nos encargamos de ofrecerte un <strong className="font-medium">servicio y atención personalizada</strong>{' '}
              de la mano de un equipo de profesionales en el tratamiento de mármol.
              Desde interiores a exteriores, para particulares, empresas y todo tipo de compañías.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-charcoal-900/10 pt-8">
            <div>
              <span className="block font-serif text-4xl text-charcoal-900 mb-2">30+</span>
              <span className="text-xs uppercase tracking-wider text-charcoal-900/60 font-semibold">Años de Experiencia</span>
            </div>
            <div>
              <span className="block font-serif text-4xl text-charcoal-900 mb-2">Madrid</span>
              <span className="text-xs uppercase tracking-wider text-charcoal-900/60 font-semibold">Toda la Comunidad</span>
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="w-full lg:w-7/12 relative">
          <div className="aspect-[3/4] w-[80%] ml-auto relative overflow-hidden shadow-2xl">
            <img
              src="/images/granito.jpg"
              alt="Encimera de granito instalada por Lemasca Mármoles en Madrid"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-10 left-0 w-[50%] aspect-square border-8 border-warmwhite overflow-hidden shadow-xl">
            <img
              src="/images/silvestone.jpg"
              alt="Silestone encimera instalación Madrid - Lemasca Mármoles"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
