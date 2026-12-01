import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileSpreadsheet, Plus, CheckCircle2, Mail, Database, Terminal } from 'lucide-react'
import { CraftCard } from '../ui/CraftCard'
import { GOOGLE_HUB_DATA } from '../../data/portfolioData'

export const GoogleFormsHub: React.FC = () => {
  const [selectedAccountId, setSelectedAccountId] = useState('acc-main')
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newFormTitle, setNewFormTitle] = useState('')
  const [newFormCategory, setNewFormCategory] = useState('Registrazione Eventi')
  const [createdNotification, setCreatedNotification] = useState('')

  const currentAccount = GOOGLE_HUB_DATA.find((a) => a.id === selectedAccountId) || GOOGLE_HUB_DATA[0]

  const categories = [
    { id: 'all', label: 'Tutti i flussi' },
    { id: 'Registrazione Eventi', label: 'Eventi' },
    { id: 'Test & Valutazione', label: 'Test' },
    { id: 'Amministrazione', label: 'Amministrazione' },
    { id: 'Feedback', label: 'Feedback' },
  ]

  const filteredForms = filterCategory === 'all'
    ? currentAccount.forms
    : currentAccount.forms.filter((f) => f.category === filterCategory)

  const handleCreateForm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newFormTitle) return
    setCreatedNotification(`Modulo "${newFormTitle}" generato per ${currentAccount.email}`)
    setNewFormTitle('')
    setShowCreateModal(false)
    setTimeout(() => setCreatedNotification(''), 4000)
  }

  return (
    <section id="form-hub" className="py-20 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#161d2a] border border-white/[0.08] text-xs font-mono text-[#a3a9b8] mb-3">
              <Database className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>DATA AGGREGATOR</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#eef0f5] tracking-tight">
              Hub Google Form &amp; Fogli di calcolo
            </h2>
            <p className="text-[#a3a9b8] mt-2 text-base max-w-2xl">
              Monitoraggio centralizzato di flussi di registrazione, test e questionari 
              distribuiti su più account Google, sincronizzati con file Excel/Sheets.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg font-medium text-xs bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Nuovo form Google</span>
          </button>
        </div>

        {createdNotification && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-3 rounded-lg bg-[#4cc38a]/10 border border-[#4cc38a]/20 text-[#4cc38a] text-xs font-mono flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{createdNotification}</span>
          </motion.div>
        )}

        {/* Account Selector Tabs (Quiet, Precise) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {GOOGLE_HUB_DATA.map((acc) => {
            const isSelected = acc.id === selectedAccountId
            return (
              <button
                key={acc.id}
                onClick={() => setSelectedAccountId(acc.id)}
                className={`p-3.5 rounded-xl text-left transition-colors border ${
                  isSelected
                    ? 'bg-[#161d2a] border-white/[0.2] text-[#eef0f5]'
                    : 'bg-[#11141c] border-white/[0.06] text-[#a3a9b8] hover:border-white/[0.1]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#7a8296]">
                    <Mail className="w-3.5 h-3.5 text-[#3b82f6]" />
                    <span className="truncate max-w-[170px]">{acc.email}</span>
                  </div>
                  {isSelected && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4cc38a]"></span>
                  )}
                </div>
                <div className="font-medium text-sm text-[#eef0f5] mb-1">{acc.role}</div>
                <div className="flex items-center gap-3 text-[11px] font-mono text-[#7a8296]">
                  <span>{acc.totalForms} moduli</span>
                  <span>&middot;</span>
                  <span className="text-[#a3a9b8]">{acc.totalResponses} risposte</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Account Status Strip */}
        <div className="p-4 rounded-xl bg-[#11141c] border border-white/[0.06] mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FileSpreadsheet className="w-5 h-5 text-[#3b82f6] shrink-0" />
            <div className="text-xs">
              <span className="text-[#7a8296]">Account attivo: </span>
              <span className="font-mono text-[#eef0f5]">{currentAccount.email}</span>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#161d2a] border border-white/[0.06]">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilterCategory(c.id)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
                  filterCategory === c.id
                    ? 'bg-[#2563eb] text-white'
                    : 'text-[#a3a9b8] hover:text-[#eef0f5]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Forms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredForms.map((form) => (
              <motion.div
                key={form.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <CraftCard className="flex flex-col justify-between h-full p-5">
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#161d2a] text-[#a3a9b8] border border-white/[0.06]">
                        {form.category}
                      </span>
                      <span className="text-[11px] font-mono text-[#4cc38a]">
                        {form.status}
                      </span>
                    </div>

                    <h3 className="text-base font-medium text-[#eef0f5] mb-2 tracking-tight">
                      {form.title}
                    </h3>

                    {/* Sheet Link */}
                    <div className="p-2.5 rounded-lg bg-[#0b0d14] border border-white/[0.04] mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-[#3b82f6] shrink-0" />
                        <span className="text-xs font-mono text-[#a3a9b8] truncate">
                          {form.connectedSheet}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-[#7a8296] shrink-0">XLSX</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                    <div>
                      <span className="text-[#7a8296]">Risposte: </span>
                      <span className="text-[#eef0f5] font-semibold">{form.responsesCount}</span>
                    </div>
                    <div className="text-[11px] text-[#7a8296]">
                      Ultima: <span className="text-[#a3a9b8]">{form.lastResponse}</span>
                    </div>
                  </div>
                </CraftCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Architecture Note */}
        <div className="mt-8 p-4 rounded-xl bg-[#11141c] border border-white/[0.06] text-xs font-mono text-[#7a8296] flex items-center gap-2">
          <Terminal className="w-4 h-4 text-[#3b82f6] shrink-0" />
          <span>Autenticazione OAuth 2.0 multi-tenant: chiavi memorizzate con crittografia DPAPI locale senza dispersione dati.</span>
        </div>

      </div>

      {/* Modal: Creazione Nuovo Form */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateModal(false)}
              className="absolute inset-0 bg-[#07080d]/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="relative w-full max-w-md bg-[#11141c] border border-white/[0.12] rounded-xl p-6 z-10 shadow-xl"
            >
              <h3 className="text-lg font-medium text-[#eef0f5] mb-1">
                Genera nuovo modulo Google
              </h3>
              <p className="text-xs text-[#7a8296] mb-5">
                Verrà registrato sull'account: <span className="font-mono text-[#eef0f5]">{currentAccount.email}</span>
              </p>

              <form onSubmit={handleCreateForm} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-[#7a8296] mb-1.5 uppercase font-medium">
                    Titolo modulo
                  </label>
                  <input
                    type="text"
                    required
                    value={newFormTitle}
                    onChange={(e) => setNewFormTitle(e.target.value)}
                    placeholder="es. Modulo Registrazione Evento 2026"
                    className="w-full px-3 py-2 rounded-lg bg-[#0b0d14] border border-white/[0.08] text-[#eef0f5] text-sm focus:outline-none focus:border-[#2563eb]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#7a8296] mb-1.5 uppercase font-medium">
                    Categoria
                  </label>
                  <select
                    value={newFormCategory}
                    onChange={(e) => setNewFormCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0b0d14] border border-white/[0.08] text-[#eef0f5] text-sm focus:outline-none focus:border-[#2563eb]"
                  >
                    <option value="Registrazione Eventi">Registrazione Eventi</option>
                    <option value="Test & Valutazione">Test &amp; Valutazione</option>
                    <option value="Amministrazione">Amministrazione</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>

                <div className="pt-3 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#7a8296] hover:text-[#eef0f5]"
                  >
                    Annulla
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-xs font-medium bg-[#2563eb] hover:bg-[#1d4ed8] text-white"
                  >
                    Crea modulo
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
