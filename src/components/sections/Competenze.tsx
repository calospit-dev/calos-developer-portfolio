import React from 'react'
import { Code, Cpu, Server, Globe, Sparkles } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { SKILL_CATEGORIES } from '../../data/portfolioData'

export const Competenze: React.FC = () => {
  const getCategoryIcon = (icon: string) => {
    switch (icon) {
      case 'code':
        return <Code className="w-4 h-4 text-[#3b82f6]" />
      case 'cpu':
        return <Cpu className="w-4 h-4 text-[#3b82f6]" />
      case 'server':
        return <Server className="w-4 h-4 text-[#4cc38a]" />
      case 'globe':
        return <Globe className="w-4 h-4 text-[#3b82f6]" />
      case 'sparkles':
        return <Sparkles className="w-4 h-4 text-[#3b82f6]" />
      default:
        return <Code className="w-4 h-4 text-[#3b82f6]" />
    }
  }

  return (
    <section id="competenze" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
            <span>COMPETENZE TECNICHE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
            Ingegneria del software, sistemistica &amp; automazioni
          </h2>
          <p className="text-[#a3a9b8] mt-2 text-base">
            Laurea in Ingegneria Informatica all'Università di Palermo e oltre dieci anni di collaudo sul campo. 
            Dallo sviluppo di codice nativo fino all'amministrazione di server fisici e cloud.
          </p>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat) => (
            <CraftCard
              key={cat.title}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-white/[0.06]">
                  <div className="w-8 h-8 rounded-lg bg-[#161d2a] border border-white/[0.08] flex items-center justify-center">
                    {getCategoryIcon(cat.icon)}
                  </div>
                  <h3 className="font-medium text-[#eef0f5] text-sm tracking-tight">
                    {cat.title}
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name} className="space-y-0.5">
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="text-[#eef0f5]">{skill.name}</span>
                        <span className="text-[10px] font-mono text-[#7a8296] bg-[#161d2a] px-1.5 py-0.5 rounded">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#7a8296] leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </CraftCard>
          ))}
        </div>

      </div>
    </section>
  )
}
