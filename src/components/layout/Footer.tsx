import React from 'react'
import { ArrowUp, ExternalLink, Globe } from 'lucide-react'
import { PERSONAL_INFO } from '../../data/portfolioData'

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#07080d] pt-14 pb-10 text-[#7a8296] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/[0.06]">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#161d2a] border border-white/[0.08] flex items-center justify-center text-xs font-mono font-medium text-[#60a5fa]">
                CP
              </div>
              <span className="font-medium text-[#eef0f5] text-sm">CalosPit</span>
            </div>

            <p className="text-xs text-[#a3a9b8] leading-relaxed max-w-sm mb-5 font-normal">
              Ingegneria del software, applicativi gestionali su misura, automazione di flussi complessi 
              e amministrazione server Linux/Windows.
            </p>

            <div className="flex items-center gap-2.5 font-mono text-xs">
              <a
                href={PERSONAL_INFO.officialSite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#11141c] hover:bg-[#161d2a] text-[#a3a9b8] hover:text-[#eef0f5] border border-white/[0.06] transition-colors"
              >
                <Globe className="w-3 h-3 text-[#3b82f6]" />
                <span>calospit.com</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>

              <a
                href="https://www.calospit.com/hub/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#11141c] hover:bg-[#161d2a] text-[#a3a9b8] hover:text-[#eef0f5] border border-white/[0.06] transition-colors"
              >
                <span>Software Hub</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <div className="font-mono text-xs text-[#eef0f5] uppercase mb-2.5 font-medium">
                Sezioni
              </div>
              <ul className="space-y-1.5 text-xs">
                <li><a href="#progetti" className="hover:text-[#eef0f5] transition-colors">Soluzioni</a></li>
                <li><a href="#metodo" className="hover:text-[#eef0f5] transition-colors">Metodo</a></li>
                <li><a href="#form-hub" className="hover:text-[#eef0f5] transition-colors">Hub Form Google</a></li>
                <li><a href="#competenze" className="hover:text-[#eef0f5] transition-colors">Competenze</a></li>
                <li><a href="#hub" className="hover:text-[#eef0f5] transition-colors">Software Hub</a></li>
                <li><a href="#contatti" className="hover:text-[#eef0f5] transition-colors">Contatti</a></li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-xs text-[#eef0f5] uppercase mb-2.5 font-medium">
                Architettura
              </div>
              <ul className="space-y-1.5 text-xs text-[#7a8296]">
                <li>Lenis Smooth Scroll</li>
                <li>GSAP ScrollTrigger</li>
                <li>Vite 8 &amp; React 19</li>
                <li>Tailwind CSS v4</li>
                <li>Unslopped Editorial UI</li>
              </ul>
            </div>
          </div>

          {/* Infrastructure */}
          <div className="md:col-span-3 flex flex-col justify-between">
            <div className="p-3 rounded-lg bg-[#11141c] border border-white/[0.06] space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between text-[#a3a9b8]">
                <span>Host:</span>
                <span className="text-[#eef0f5]">Netsons WebApp5</span>
              </div>
              <div className="flex justify-between text-[#a3a9b8]">
                <span>Dominio:</span>
                <span className="text-[#eef0f5]">calos.netsons.org</span>
              </div>
              <div className="flex justify-between text-[#a3a9b8]">
                <span>Sicurezza:</span>
                <span className="text-[#4cc38a]">TLS 1.3 / HTTPS</span>
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="mt-4 self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#11141c] hover:bg-[#161d2a] font-mono text-[#a3a9b8] hover:text-[#eef0f5] border border-white/[0.06] transition-colors"
            >
              <span>Inizio pagina</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-[#7a8296]">
          <div>
            &copy; {new Date().getFullYear()} Ing. Calogero Pitrone &middot; CalosPit
          </div>
          <div>
            Design ingegneristico privo di AI-slop &middot; Riservatezza &amp; GDPR
          </div>
        </div>

      </div>
    </footer>
  )
}
