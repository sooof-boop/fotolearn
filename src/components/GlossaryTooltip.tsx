import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { GlossaryTerm } from '../data/glossary'

interface TooltipProps {
  term: GlossaryTerm
  children: React.ReactNode
}

export function GlossaryTooltip({ term, children }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  // Chiudi al tap fuori
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('touchstart', handler)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [open])

  return (
    <span ref={ref} className="relative inline">
      {/* Termine sottolineato con puntino */}
      <button
        onClick={e => { e.stopPropagation(); setOpen(o => !o) }}
        className="inline border-b-2 border-dotted border-accent/60 text-inherit font-inherit leading-inherit cursor-pointer focus:outline-none"
        aria-expanded={open}
        aria-label={`Definizione: ${term.term}`}
      >
        {children}
      </button>

      {/* Tooltip card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute z-50 left-0 top-full mt-2 w-72 bg-surface border border-rule rounded-2xl shadow-xl shadow-ink/10 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between px-4 pt-3.5 pb-2 border-b border-rule">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {term.emoji && <span className="text-lg flex-shrink-0">{term.emoji}</span>}
                <span className="font-bold text-ink text-sm leading-tight">{term.term}</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-2 p-1 rounded-lg hover:bg-rule/60 transition-colors flex-shrink-0"
              >
                <X size={13} className="text-ink-2" />
              </button>
            </div>

            {/* Body */}
            <div className="px-4 py-3">
              <p className="text-ink-2 text-sm leading-relaxed">{term.short}</p>
              {term.related && term.related.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {term.related.slice(0, 3).map(r => (
                    <span
                      key={r}
                      className="text-accent text-[11px] bg-accent/8 px-2 py-0.5 rounded-full border border-accent/15"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  )
}

// ── Parser: converte un testo in nodi React con GlossaryTooltip ──────────────

import { glossaryTerms } from '../data/glossary'

// Costruisce una regex che matcha tutti i termini del glossario (case-insensitive)
// es: "diaframma", "ISO", "bokeh", "profondità di campo"
function buildTermRegex(): RegExp {
  // Ordina per lunghezza decrescente: "profondità di campo" prima di "campo"
  const sorted = [...glossaryTerms]
    .map(t => t.term)
    .sort((a, b) => b.length - a.length)

  const escaped = sorted.map(t =>
    t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  )
  return new RegExp(`(${escaped.join('|')})`, 'gi')
}

const TERM_REGEX = buildTermRegex()

// Mappa term → GlossaryTerm per lookup veloce
const TERM_MAP = new Map<string, GlossaryTerm>(
  glossaryTerms.map(t => [t.term.toLowerCase(), t])
)

export function parseWithGlossary(text: string): React.ReactNode[] {
  const parts = text.split(TERM_REGEX)
  const result: React.ReactNode[] = []

  parts.forEach((part, i) => {
    const found = TERM_MAP.get(part.toLowerCase())
    if (found) {
      result.push(
        <GlossaryTooltip key={i} term={found}>
          {part}
        </GlossaryTooltip>
      )
    } else {
      if (part) result.push(part)
    }
  })

  return result
}
