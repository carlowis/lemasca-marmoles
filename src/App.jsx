import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './index.css'

export default function App() {
  return (
    <div className="min-h-screen bg-charcoal-800 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Portfolio />

        {/* Testimonial */}
        <section className="py-24 bg-charcoal-900 border-y border-white/5">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="text-6xl text-gold/30 mb-6 font-serif leading-none select-none">"</div>
            <p className="font-serif text-xl md:text-3xl text-warmwhite leading-relaxed mb-10">
              La precisión de Lemasca en la instalación de nuestra encimera fue absoluta.
              Transformaron completamente la estética de nuestra cocina. Puros artesanos.
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-[1px] bg-gold" />
              <div className="text-left">
                <p className="text-warmwhite font-medium tracking-wide">Elena V.</p>
                <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Interiorista, Madrid</p>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  )
}
