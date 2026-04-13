const projects = [
  {
    id: 1,
    category: 'Cocinas',
    title: 'Encimera en Mármol Blanco',
    subtitle: 'Instalación en Madrid capital. Acabado pulido a espejo.',
    img: '/images/marmol-home.jpg',
    alt: 'Encimera de mármol blanco instalada por Lemasca en cocina de Madrid',
    span: 'md:col-span-8 row-span-2',
    large: true,
  },
  {
    id: 2,
    category: 'Encimeras',
    title: 'Granito Negro Absoluto',
    subtitle: 'Encimera resistente para uso intensivo.',
    img: '/images/granito.jpg',
    alt: 'Encimera de granito negro instalada en Madrid por Lemasca Mármoles',
    span: 'md:col-span-4 row-span-1',
    large: false,
  },
  {
    id: 3,
    category: 'Baños & Cocinas',
    title: 'Silestone Moderno',
    subtitle: 'Superficie ultracompacta sin juntas. Cocina residencial.',
    img: '/images/silvestone.jpg',
    alt: 'Silestone instalado en baño moderno Madrid por Lemasca Mármoles',
    span: 'md:col-span-4 row-span-1',
    large: false,
  },
]

function PortfolioCard({ project }) {
  return (
    <div className={`portfolio-card relative ${project.span} overflow-hidden bg-charcoal-900 group cursor-pointer`}>
      <img
        src={project.img}
        alt={project.alt}
        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
        <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
          <span className="text-gold text-xs uppercase tracking-widest mb-2 block">{project.category}</span>
          <h3 className={`font-serif text-white mb-1 ${project.large ? 'text-3xl' : 'text-xl'}`}>{project.title}</h3>
          {project.subtitle && (
            <p className="text-white/70 text-sm font-light max-w-md">{project.subtitle}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="proyectos" className="py-32 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl text-warmwhite mb-4">
              Nuestro Trabajo en Piedra
            </h2>
            <p className="text-white/50 font-light max-w-lg">
              Instalaciones en hogares y empresas de la Comunidad de Madrid.
              Mármol, granito y silestone con acabados de máxima calidad.
            </p>
          </div>
          <a href="#contacto" className="text-gold uppercase tracking-[0.2em] text-xs font-semibold hover:text-white transition-colors flex items-center gap-2 whitespace-nowrap">
            Solicitar Presupuesto →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[300px]">
          {projects.map(p => <PortfolioCard key={p.id} project={p} />)}

          {/* CTA card */}
          <div className="relative md:col-span-12 row-span-1 overflow-hidden bg-charcoal-900 group cursor-pointer flex items-center justify-center p-8 text-center border border-white/5 hover:border-gold/50 transition-colors">
            <img
              src="/images/marmol-home.jpg"
              alt="Mármol textura"
              className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale"
            />
            <div className="relative z-10">
              <span className="text-4xl mb-4 block">✦</span>
              <h3 className="font-serif text-2xl text-white mb-2">¿Tiene un proyecto en mente?</h3>
              <p className="text-white/50 text-sm mb-4">Visítenos en nuestro taller o llámenos para un presupuesto sin compromiso.</p>
              <a href="tel:609229744" className="text-gold text-lg font-light hover:text-white transition-colors">
                609 22 97 44
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
