import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#nosotros', label: 'Nosotros' },
    { href: '#proyectos', label: 'Proyectos' },
  ]

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-charcoal-800/95 backdrop-blur-lg shadow-lg' : 'bg-charcoal-800/80 backdrop-blur-lg'} border-b border-white/5`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center py-4">
        <a href="#" className="font-serif text-2xl md:text-3xl tracking-wide text-warmwhite relative group">
          LEMASCA
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-500 group-hover:w-full" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-10 text-xs uppercase tracking-[0.2em] font-medium text-warmwhite/80">
          {links.map(l => (
            <a key={l.href} href={l.href} className="hover:text-gold transition-colors">{l.label}</a>
          ))}
          <a href="#contacto" className="border border-gold text-gold px-6 py-3 hover:bg-gold hover:text-charcoal-900 transition-colors duration-300">
            Presupuesto
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-warmwhite text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-charcoal-900 border-t border-white/10 px-6 py-6 flex flex-col gap-6 text-xs uppercase tracking-[0.2em] font-medium">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-warmwhite/80 hover:text-gold transition-colors" onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contacto" className="border border-gold text-gold px-6 py-3 text-center hover:bg-gold hover:text-charcoal-900 transition-colors" onClick={() => setMenuOpen(false)}>
            Presupuesto
          </a>
        </div>
      )}
    </nav>
  )
}
