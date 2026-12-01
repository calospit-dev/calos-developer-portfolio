import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Soluzioni', href: '#progetti' },
    { name: 'Metodo', href: '#metodo' },
    { name: 'Hub Form', href: '#form-hub' },
    { name: 'Competenze', href: '#competenze' },
    { name: 'Guide Tecniche', href: '#guide-ai' },
    { name: 'Software Hub', href: '#hub' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#0b0d14]/90 backdrop-blur-md border-b border-white/[0.08] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-lg bg-[#161d2a] border border-white/[0.12] flex items-center justify-center">
              <span className="font-mono text-xs font-semibold text-[#60a5fa]">CP</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-semibold text-base tracking-tight text-[#eef0f5]">Calos</span>
                <span className="font-semibold text-base tracking-tight text-[#60a5fa]">Pit</span>
              </div>
              <span className="text-[10px] font-mono text-[#7a8296] -mt-1 tracking-wider uppercase">
                Ingegneria del Software
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-[#11141c]/70 px-3 py-1.5 rounded-xl border border-white/[0.08]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-1 text-xs font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-white/[0.04] rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action & Status */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]"></span>
              <span>Disponibile per incarichi</span>
            </div>

            <a
              href="#contatti"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors"
            >
              <span>Parla con l'ingegnere</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/80" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              href="#contatti"
              className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#2563eb] text-white"
            >
              Contatta
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#a3a9b8] hover:text-[#eef0f5] rounded-lg"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0b0d14] border-b border-white/[0.08] px-4 pt-2 pb-6"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-[#a3a9b8] hover:text-[#eef0f5] hover:bg-white/[0.04] rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-white/[0.08] flex flex-col gap-2">
                <a
                  href="#contatti"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-lg bg-[#2563eb] text-white"
                >
                  <span>Richiedi valutazione tecnica</span>
                  <ArrowUpRight className="w-4 h-4 text-white/80" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
