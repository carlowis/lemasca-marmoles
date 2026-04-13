const services = [
  {
    num: '01',
    title: 'Mármol',
    desc: 'Belleza clásica y texturas únicas. Ideal para baños de lujo, chimeneas y pavimentos exclusivos con vetas naturales irrepetibles.',
    img: '/images/marmol-home.jpg',
    alt: 'Mármol natural instalado por Lemasca Mármoles Madrid',
    gold: true,
  },
  {
    num: '02',
    title: 'Granito',
    desc: 'Resistencia extrema e inalterabilidad. La elección maestra para encimeras de cocina y exteriores que duran décadas.',
    img: '/images/granito.jpg',
    alt: 'Encimera de granito instalada por Lemasca Mármoles',
    gold: false,
  },
  {
    num: '03',
    title: 'Silestone',
    desc: 'Innovación tecnológica. Formatos ultracompactos, sin juntas, con una gama cromática infinita para cocinas y baños modernos.',
    img: '/images/silvestone.jpg',
    alt: 'Encimera de Silestone instalada en Madrid por Lemasca',
    gold: false,
  },
]

export default function Services() {
  return (
    <section id="servicios" className="relative z-20 -mt-12 px-6 md:px-12 w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div
            key={s.num}
            className={`bg-charcoal-700 p-8 border-t-2 ${s.gold ? 'border-gold' : 'border-white/10 hover:border-gold'} group hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-black/50 cursor-pointer flex flex-col justify-between h-[400px] relative overflow-hidden`}
          >
            <img
              src={s.img}
              alt={s.alt}
              className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800 to-transparent" />

            <div className="relative z-10 flex justify-between items-start">
              <span className={`text-4xl font-serif ${s.gold ? 'text-gold' : 'text-white/40 group-hover:text-gold'} transition-colors`}>
                {s.num}
              </span>
            </div>

            <div className="relative z-10">
              <h3 className="font-serif text-3xl text-warmwhite mb-3">{s.title}</h3>
              <p className="text-white/60 text-sm font-light leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
