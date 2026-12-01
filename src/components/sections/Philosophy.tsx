import React from 'react'
import { Target, Shield, Handshake, Check } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { PILLARS } from '../../data/portfolioData'

export const Philosophy: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'target':
        return <Target className="w-5 h-5 text-[#3b82f6]" />
      case 'shield':
        return <Shield className="w-5 h-5 text-[#4cc38a]" />
      case 'handshake':
        return <Handshake className="w-5 h-5 text-[#3b82f6]" />
      default:
        return <Target className="w-5 h-5 text-[#3b82f6]" />
    }
  }

  return (
    <section id="metodo" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
            <span>METODO DI SVILUPPO</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
            I tre principi dell'ingegneria su misura
          </h2>
          <p className="text-[#a3a9b8] mt-3 text-base">
            Perché un software progettato specificamente per le tue procedure operative è più veloce, 
            più sicuro ed economico di un abbonamento commerciale generico.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <CraftCard
              key={pillar.title}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#161d2a] border border-white/[0.08] flex items-center justify-center mb-5">
                  {getIcon(pillar.icon)}
                </div>

                <h3 className="text-lg font-medium text-[#eef0f5] mb-1 tracking-tight">
                  {pillar.title}
                </h3>
                <div className="text-xs font-mono text-[#3b82f6] mb-3">
                  {pillar.subtitle}
                </div>

                <p className="text-[#a3a9b8] text-sm leading-relaxed mb-6 font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                {pillar.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono bg-[#161d2a] text-[#a3a9b8] border border-white/[0.06]"
                  >
                    <Check className="w-3 h-3 text-[#3b82f6]" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </CraftCard>
          ))}
        </div>
      </div>
    </section>
  )
}
