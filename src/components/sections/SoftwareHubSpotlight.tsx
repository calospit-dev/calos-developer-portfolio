import React from 'react'
import { Cloud, ArrowUpRight, Check } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'

export const SoftwareHubSpotlight: React.FC = () => {
  return (
    <section id="hub" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CraftCard className="p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Description */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-4">
                <Cloud className="w-3.5 h-3.5 text-[#3b82f6]" />
                <span>DISTRIBUZIONE SOFTWARE OTA</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight mb-3">
                Calos Software Hub
              </h2>

              <p className="text-[#a3a9b8] text-sm leading-relaxed mb-6 font-normal">
                Piattaforma proprietaria per distribuire, sincronizzare e aggiornare automaticamente 
                via cloud le applicazioni desktop dei clienti. Verifica crittografica all'avvio con firma 
                SHA-256 e rollback atomico in caso di anomalie di sistema.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                <div className="flex items-center gap-2 text-xs font-mono text-[#a3a9b8]">
                  <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                  <span>Firma crittografica SHA-256</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#a3a9b8]">
                  <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                  <span>Rollback atomico di sicurezza</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#a3a9b8]">
                  <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                  <span>Aggiornamenti a zero downtime</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#a3a9b8]">
                  <Check className="w-4 h-4 text-[#3b82f6] shrink-0" />
                  <span>Sincronizzazione centralizzata</span>
                </div>
              </div>

              <a
                href="https://www.calospit.com/hub/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors"
              >
                <span>Accedi a Calos Software Hub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Right Schematic Visual */}
            <div className="lg:col-span-5 w-full">
              <div className="p-5 rounded-xl bg-[#0b0d14] border border-white/[0.08] text-xs font-mono space-y-3">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                  <span className="text-[#a3a9b8] font-medium">[PIPELINE_OTA]</span>
                  <span className="text-[#4cc38a]">ATTIVA · REPOSITORY ONLINE</span>
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-lg bg-[#11141c] border border-white/[0.06] flex items-center justify-between">
                    <span className="text-[#a3a9b8]">1. Release Repository</span>
                    <span className="text-[#7a8296]">AWS / VPS CDN</span>
                  </div>

                  <div className="text-center text-[#7a8296] text-[11px]">↓ canale sicuro HTTPS + hash check</div>

                  <div className="p-2.5 rounded-lg bg-[#11141c] border border-white/[0.06] flex items-center justify-between">
                    <span className="text-[#a3a9b8]">2. Verifica Firma Digitale</span>
                    <span className="text-[#4cc38a]">CONVALIDATA</span>
                  </div>

                  <div className="text-center text-[#7a8296] text-[11px]">↓ sostituzione atomica binario</div>

                  <div className="p-2.5 rounded-lg bg-[#161d2a] border border-white/[0.08] flex items-center justify-between text-[#eef0f5]">
                    <span>3. Client Desktop Workspace</span>
                    <span className="text-[#4cc38a] font-medium">Aggiornato</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </CraftCard>
      </div>
    </section>
  )
}
