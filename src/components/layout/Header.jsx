import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '../ui/Button'

const navLinks = [
  { label: 'Serviços',  href: '#servicos' },
  { label: 'Stack',     href: '#stack' },
  { label: 'Processo',  href: '#processo' },
  { label: 'Cases',     href: '#cases' },
  { label: 'Contato',   href: '#contato' },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (href) => {
    setMobileMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0e1a]/80 backdrop-blur-md border-b border-[#1e293b]'
            : 'bg-transparent'
        }`}
      >
        <div className="container-xl flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            className="font-mono text-lg font-bold text-[#00d4ff] tracking-tight hover:opacity-80 transition-opacity"
            aria-label="Ir para o topo"
          >
            {'<DevOps />'}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Navegação principal">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); handleNavClick(link.href) }}
                className="font-mono text-sm text-[#94a3b8] hover:text-[#00d4ff] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:block">
            <Button
              variant="primary"
              onClick={() => handleNavClick('#contato')}
              aria-label="Entrar em contato"
            >
              Fale com a gente
            </Button>
          </div>

          {/* Hamburger Mobile */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 text-[#94a3b8] hover:text-[#e2e8f0]"
            onClick={() => setMobileMenuOpen(v => !v)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-5 h-0.5 bg-current transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-0.5 bg-current transition-transform duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-[#0f1629] border-l border-[#1e293b] flex flex-col p-6 md:hidden"
              aria-label="Menu mobile"
            >
              <div className="flex justify-end mb-8">
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[#94a3b8] hover:text-[#e2e8f0] p-1"
                  aria-label="Fechar menu"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="flex flex-col gap-4">
                {navLinks.map(link => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={e => { e.preventDefault(); handleNavClick(link.href) }}
                    className="font-mono text-base text-[#94a3b8] hover:text-[#00d4ff] transition-colors py-2 border-b border-[#1e293b]"
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  variant="primary"
                  className="mt-4 w-full justify-center"
                  onClick={() => handleNavClick('#contato')}
                >
                  Fale com a gente
                </Button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
