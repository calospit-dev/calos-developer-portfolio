import React from 'react'
import { BookOpen, ArrowUpRight } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { AI_GUIDES } from '../../data/portfolioData'

export const AiGuides: React.FC = () => {
  return (
    <section id="guide-ai" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
              <BookOpen className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>NOTE &amp; GUIDE OPERATIVE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
              Guide pratiche &amp; tutorial tecnici
            </h2>
            <p className="text-[#a3a9b8] mt-2 text-base max-w-2xl">
              Approfondimenti su agenti IA, pipeline di sviluppo, configurazioni di sicurezza 
              e programmazione senza codice ridondante.
            </p>
          </div>

          <a
            href="https://www.calospit.com/guide-ai/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#3b82f6] hover:text-[#60a5fa]"
          >
            <span>Tutti gli articoli su calospit.com</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {AI_GUIDES.map((guide) => (
            <CraftCard
              key={guide.id}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-mono text-[#7a8296] mb-2">
                  {guide.category}
                </div>

                <h3 className="text-base font-medium text-[#eef0f5] mb-2 tracking-tight">
                  {guide.title}
                </h3>

                <p className="text-[#a3a9b8] text-xs leading-relaxed mb-5">
                  {guide.summary}
                </p>
              </div>

              <div className="pt-3.5 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {guide.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#0b0d14] text-[#7a8296] border border-white/[0.04]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={guide.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono text-[#3b82f6] hover:text-[#60a5fa]"
                >
                  <span>Leggi</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </CraftCard>
          ))}
        </div>

      </div>
    </section>
  )
}
