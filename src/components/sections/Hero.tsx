import React from 'react'
import { ArrowRight, Check, Terminal, ExternalLink } from 'lucide-react'
import { METRICS, PERSONAL_INFO } from '../../data/portfolioData'

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            
            {/* Engineer Identity Tag */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]"></span>
              <span>CALOGERO PITRONE · INGEGNERIA DEL SOFTWARE</span>
            </div>

            {/* Main Headline (Solid color, weight 500/600, calm & authoritative) */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#eef0f5] leading-[1.15] mb-6">
              Software gestionali su misura, automazione flussi e infrastrutture IT.
            </h1>

            {/* Paragraph Bio */}
            <p className="text-base sm:text-lg text-[#a3a9b8] max-w-2xl leading-relaxed mb-8 font-normal">
              Sostituisco procedure manuali lente e fogli di calcolo disallineati con applicativi desktop 
              e web progettati solo per risolvere il problema reale. Nessun abbonamento forzato SaaS, 
              crittografia nativa DPAPI e filo diretto con chi progetta e scrive il codice.
            </p>

            {/* Concrete Proof Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-9 w-full max-w-lg">
              <div className="flex items-center gap-2 text-xs text-[#a3a9b8] font-mono">
                <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <span>Zero canoni o sovrastrutture commerciali</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#a3a9b8] font-mono">
                <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <span>Crittografia hardware DPAPI &amp; AES-256</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#a3a9b8] font-mono">
                <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <span>Sincronizzazione cloud 7 sedi operative</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#a3a9b8] font-mono">
                <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <span>Aggiornamenti automatici firmati SHA-256</span>
              </div>
            </div>

            {/* Actions: 1 Primary + 1 Secondary */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#progetti"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors"
              >
                <span>Esplora i software in produzione</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contatti"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#161d2a] hover:bg-[#1c2436] text-[#eef0f5] border border-white/[0.08] transition-colors"
              >
                <Terminal className="w-4 h-4 text-[#a3a9b8]" />
                <span>Richiedi valutazione tecnica</span>
              </a>

              <a
                href={PERSONAL_INFO.officialSite}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-[#7a8296] hover:text-[#a3a9b8] transition-colors ml-2"
              >
                <span>calospit.com</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Product / Architecture Terminal Inspector */}
          <div className="lg:col-span-5 w-full">
            <div className="rounded-xl border border-white/[0.08] bg-[#11141c] overflow-hidden shadow-sm">
              
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#161d2a] border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.15]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.15]"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-white/[0.15]"></span>
                </div>
                <div className="text-[11px] font-mono text-[#7a8296]">
                  calospit-system-monitor.py
                </div>
                <div className="text-[10px] font-mono text-[#4cc38a]">LIVE</div>
              </div>

              {/* Console Body */}
              <div className="p-5 font-mono text-xs leading-relaxed space-y-3.5 bg-[#0b0d14]">
                <div className="text-[#7a8296]"># Telemetria &amp; flussi attivi in produzione</div>
                
                <div className="space-y-1 text-[#a3a9b8]">
                  <div className="text-[#eef0f5] flex items-center justify-between border-b border-white/[0.06] pb-1.5">
                    <span>[NODE_STATUS]</span>
                    <span className="text-[#4cc38a]">7/7 Sedi Sincronizzate</span>
                  </div>
                  <div className="pt-1.5 flex justify-between">
                    <span className="text-[#7a8296]">Eurolingue Network:</span>
                    <span className="text-[#eef0f5]">Agrigento, Palermo, CL + 4 sedi</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7a8296]">Buste Paga &amp; CU Engine:</span>
                    <span className="text-[#eef0f5]">v4.0.1 (Parsing PDF + DPAPI)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7a8296]">Storage S.M.A.R.T. Watcher:</span>
                    <span className="text-[#eef0f5]">4.0 TB indicizzati / 1.2M file</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7a8296]">OTA Distribution Hub:</span>
                    <span className="text-[#eef0f5]">Firmato SHA-256 · Rollback OK</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#11141c] border border-white/[0.06] text-[11px] text-[#a3a9b8] space-y-1">
                  <div className="text-[#3b82f6] font-semibold">Pipeline Automazione PA &amp; MEPA:</div>
                  <div>Compilazione automatica di 9 allegati gara Word (.docx)</div>
                  <div className="text-[#7a8296] text-[10px]">Tempo esecuzione: 42s (da 2h manuali)</div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Live Metrics Grid: Tabular, Clean Weights */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-10 border-t border-white/[0.08]">
          {METRICS.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#11141c] border border-white/[0.06]"
            >
              <div className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight font-mono">
                {m.value}
              </div>
              <div className="text-xs font-medium text-[#a3a9b8] mt-1">{m.label}</div>
              <div className="text-[11px] text-[#7a8296] mt-0.5">{m.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
