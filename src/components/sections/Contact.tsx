import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle2, Terminal, Shield, Loader2 } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { PERSONAL_INFO } from '../../data/portfolioData'

export const Contact: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState('Software gestionale su misura')
  const [formSent, setFormSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    messaggio: '',
    website_trap: '',
  })

  const topics = [
    'Software gestionale su misura',
    'Automazione flussi / parsing PDF',
    'Portali web & cloud',
    'Consulenza & sicurezza IT',
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome,
          email: formData.email,
          ambito: selectedTopic,
          messaggio: formData.messaggio,
          website_trap: formData.website_trap,
        }),
      })

      if (response.ok) {
        setFormSent(true)
        setStatusMessage('Richiesta inviata con successo. Riceverai risposta a breve.')
        setFormData({ nome: '', email: '', messaggio: '', website_trap: '' })
      } else {
        throw new Error('Fallback mailto')
      }
    } catch {
      const subject = encodeURIComponent(`[Contatto calos.netsons.org] ${selectedTopic} - ${formData.nome}`)
      const body = encodeURIComponent(`Nome: ${formData.nome}\nEmail: ${formData.email}\nAmbito: ${selectedTopic}\n\nMessaggio:\n${formData.messaggio}`)
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`
      setFormSent(true)
      setStatusMessage('Apertura client email in corso...')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contatti" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
            <Terminal className="w-3.5 h-3.5 text-[#3b82f6]" />
            <span>CONTATTO DIRETTO</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
            Parliamo del tuo progetto
          </h2>
          <p className="text-[#a3a9b8] mt-2 text-base">
            Nessun intermediario o ticket anonimo: parli direttamente con chi analizza i requisiti 
            e sviluppa il codice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <CraftCard className="h-full flex flex-col justify-between p-7">
              <div>
                <h3 className="text-xl font-medium text-[#eef0f5] mb-1">
                  Calogero Pitrone
                </h3>
                <p className="text-xs font-mono text-[#3b82f6] mb-5">
                  Ingegnere Informatico &middot; CalosPit
                </p>
                <p className="text-[#a3a9b8] text-sm leading-relaxed mb-7 font-normal">
                  Supporto scuole, aziende ed enti nell'eliminazione di procedure manuali ripetitive 
                  e nella realizzazione di applicativi affidabili che durano nel tempo.
                </p>

                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded bg-[#161d2a] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <Mail className="w-3.5 h-3.5 text-[#3b82f6]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#7a8296] uppercase">Email</div>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#eef0f5] hover:text-[#3b82f6] font-mono">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded bg-[#161d2a] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-[#4cc38a]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#7a8296] uppercase">Sede</div>
                      <span className="text-[#eef0f5]">Agrigento &amp; Sincronizzazione Remota</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded bg-[#161d2a] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <Shield className="w-3.5 h-3.5 text-[#3b82f6]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#7a8296] uppercase">Riservatezza</div>
                      <span className="text-[#eef0f5]">Accordi NDA e conformità GDPR</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                <span className="text-[#7a8296]">Disponibilità:</span>
                <span className="text-[#4cc38a]">Aperto a nuovi incarichi</span>
              </div>
            </CraftCard>
          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7">
            <CraftCard className="p-7 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                
                <input
                  type="text"
                  name="website_trap"
                  value={formData.website_trap}
                  onChange={(e) => setFormData({ ...formData, website_trap: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a8296] mb-2 font-medium">
                    1. Ambito del progetto
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {topics.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setSelectedTopic(t)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium text-left transition-colors border ${
                          selectedTopic === t
                            ? 'bg-[#161d2a] border-white/[0.2] text-[#eef0f5]'
                            : 'bg-[#0b0d14] border-white/[0.06] text-[#7a8296] hover:text-[#a3a9b8]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7a8296] mb-1.5 font-medium">
                      Nome / Azienda
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="es. Mario Rossi"
                      className="w-full px-3 py-2 rounded-lg bg-[#0b0d14] border border-white/[0.08] text-[#eef0f5] text-xs focus:outline-none focus:border-[#2563eb]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#7a8296] mb-1.5 font-medium">
                      Indirizzo email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="nome@azienda.it"
                      className="w-full px-3 py-2 rounded-lg bg-[#0b0d14] border border-white/[0.08] text-[#eef0f5] text-xs focus:outline-none focus:border-[#2563eb]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#7a8296] mb-1.5 font-medium">
                    Obiettivo o problema da risolvere
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.messaggio}
                    onChange={(e) => setFormData({ ...formData, messaggio: e.target.value })}
                    placeholder="Descrivi la procedura attuale o le funzionalità richieste..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0b0d14] border border-white/[0.08] text-[#eef0f5] text-xs focus:outline-none focus:border-[#2563eb]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="text-[11px] text-[#7a8296] font-mono flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5 text-[#3b82f6]" />
                    <span>Comunicazione protetta. Nessun dato condiviso.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-medium bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Invio...</span>
                      </>
                    ) : (
                      <>
                        <span>Invia richiesta</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {formSent && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 rounded-lg bg-[#4cc38a]/10 border border-[#4cc38a]/20 text-[#4cc38a] text-xs font-mono flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </motion.div>
                )}
              </form>
            </CraftCard>
          </div>

        </div>

      </div>
    </section>
  )
}
