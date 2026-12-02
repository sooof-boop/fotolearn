import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronDown, Search } from 'lucide-react'
import { glossaryByLetter, glossaryTerms, type GlossaryTerm } from '../data/glossary'
import type { Screen } from '../App'

interface Props { go: (s: Screen, dir?: number) => void }

function TermCard({ term, initialOpen = false }: { term: GlossaryTerm; initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen)

  return (
    <motion.div
      layout
      className="bg-surface border border-rule rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
      >
        {term.emoji && <span className="text-xl w-7 text-center flex-shrink-0">{term.emoji}</span>}
        <div className="flex-1 min-w-0">
          <div className="text-ink font-semibold text-sm leading-tight">{term.term}</div>
          <div className="text-ink-2 text-xs mt-0.5 line-clamp-1">{term.short}</div>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={16} className="text-ink-2 flex-shrink-0" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-rule">
              <p className="text-ink-2 text-sm leading-relaxed mt-3">{term.long}</p>
              {term.related && term.related.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {term.related.map(r => (
                    <span
                      key={r}
                      className="text-accent text-xs bg-accent/10 px-2 py-0.5 rounded-full border border-accent/20"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}
              {term.lessonId && (
                <div className="mt-2 text-ink-2 text-xs">
                  📚 Introdotto nella Lezione {term.lessonId}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Glossary({ go }: Props) {
  const [query, setQuery] = useState('')

  const filtered = query.trim().length > 1
    ? glossaryTerms.filter(t =>
        t.term.toLowerCase().includes(query.toLowerCase()) ||
        t.short.toLowerCase().includes(query.toLowerCase())
      )
    : null

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="px-5 pt-14 pb-4 sticky top-0 bg-bg/95 backdrop-blur z-10">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => go('home', -1)} className="p-2 -ml-2 rounded-xl active:bg-rule">
            <ArrowLeft size={20} className="text-ink" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-ink">Glossario</h1>
            <p className="text-ink-2 text-xs">{glossaryTerms.length} termini fotografici</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-2" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Cerca un termine…"
            className="w-full bg-surface border border-rule rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-2 outline-none focus:border-accent/50 transition-colors"
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pb-10">
        {filtered ? (
          // Risultati ricerca
          <div>
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-3xl mb-3">🔍</div>
                <p className="text-ink-2 text-sm">Nessun termine trovato per "{query}"</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <p className="text-ink-2 text-xs mb-1">{filtered.length} risultati</p>
                {filtered.map(t => (
                  <TermCard key={t.term} term={t} initialOpen />
                ))}
              </div>
            )}
          </div>
        ) : (
          // Lista alfabetica
          <div className="flex flex-col gap-6">
            {Object.entries(glossaryByLetter).map(([letter, terms]) => (
              <div key={letter}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-accent font-bold text-lg w-6">{letter}</span>
                  <div className="flex-1 h-px bg-rule" />
                </div>
                <div className="flex flex-col gap-2">
                  {terms.map(t => (
                    <TermCard key={t.term} term={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
