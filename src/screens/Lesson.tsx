import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronRight } from 'lucide-react'
import type { Screen } from '../App'
import type { LessonCard as LessonCardType } from '../data/lessons'
import { getLessonById } from '../data/lessons'
import { parseWithGlossary } from '../components/GlossaryTooltip'

interface Props { go: (s: Screen) => void; lessonId?: number }

// ── Diagrammi SVG inline ────────────────────────────────────────────────────

function SensorCompareDiagram() {
  return (
    <div className="bg-bg rounded-xl p-5 my-4 flex flex-col items-center gap-4">
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 22 }}
          className="w-44 h-28 border-2 border-ink-2/50 rounded-lg flex items-center justify-center relative"
        >
          <span className="absolute top-1.5 right-2 text-ink-2 text-[10px]">36×24mm</span>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute w-20 h-14 border-2 border-accent bg-accent/10 rounded-sm flex items-center justify-center"
          >
            <span className="text-accent text-[10px] font-bold">MFT</span>
          </motion.div>
          <span className="absolute bottom-1.5 left-2 text-ink-2 text-[10px]">Full Frame</span>
        </motion.div>
      </div>
      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 border-2 border-ink-2/50 inline-block rounded-sm" />
          <span className="text-ink-2">Full Frame 36×24mm</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-accent/20 border-2 border-accent inline-block rounded-sm" />
          <span className="text-ink-2">MFT 17×13mm</span>
        </span>
      </div>
    </div>
  )
}

function DofCompareDiagram() {
  return (
    <div className="bg-bg rounded-xl p-4 my-4">
      <div className="flex gap-3">
        {[{ label: 'f/1.8', desc: 'Bokeh', blurBack: true }, { label: 'f/11', desc: 'Tutto a fuoco', blurBack: false }].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15 }}
            className="flex-1 bg-surface border border-rule rounded-xl overflow-hidden"
          >
            <div className="h-20 relative flex items-center justify-center">
              {/* Subject circle */}
              <div className="w-8 h-8 bg-accent rounded-full z-10 shadow-lg" />
              {/* Background blobs */}
              <div className={`absolute right-3 w-5 h-5 bg-rule rounded-full ${item.blurBack ? 'blur-sm opacity-60' : ''}`} />
              <div className={`absolute left-3 top-2 w-4 h-4 bg-rule/60 rounded-full ${item.blurBack ? 'blur-sm opacity-60' : ''}`} />
            </div>
            <div className="border-t border-rule px-3 py-2">
              <div className="font-bold text-ink text-sm">{item.label}</div>
              <div className="text-ink-2 text-xs">{item.desc}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ExposureTriangleDiagram() {
  const nodes = [
    { label: 'Diaframma', sub: 'profondità di campo', color: 'bg-accent text-white', pos: 'top-0 left-1/2 -translate-x-1/2' },
    { label: 'Tempo', sub: 'movimento', color: 'bg-mission text-white', pos: 'bottom-0 left-0' },
    { label: 'ISO', sub: 'rumore', color: 'bg-success text-white', pos: 'bottom-0 right-0' },
  ]
  return (
    <div className="bg-bg rounded-xl p-5 my-4">
      <div className="relative h-32 flex items-center justify-center">
        {/* Triangle SVG */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 100">
          <polygon points="100,8 20,92 180,92" fill="none" stroke="#E0DFF0" strokeWidth="2" />
          <text x="100" y="58" textAnchor="middle" className="text-[8px]" fill="#6B6A82" fontSize="8">Esposizione</text>
        </svg>
        {nodes.map((n, i) => (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + i * 0.12 }}
            className={`absolute ${n.pos} ${n.color} rounded-xl px-2 py-1 text-center`}
          >
            <div className="text-xs font-bold">{n.label}</div>
            <div className="text-[9px] opacity-80">{n.sub}</div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const diagrams: Record<string, React.ReactNode> = {
  'sensor-compare': <SensorCompareDiagram />,
  'dof-compare': <DofCompareDiagram />,
  'exposure-triangle': <ExposureTriangleDiagram />,
}

// ── Card renderer ────────────────────────────────────────────────────────────

function CardContent({ card }: { card: LessonCardType }) {
  const pillStyle = card.type === 'fact'
    ? 'bg-mission-bg text-mission'
    : card.type === 'tip'
    ? 'bg-success-bg text-success'
    : 'bg-accent-bg text-accent'

  const pillLabel = card.type === 'fact' ? '💡 Fatto chiave' : card.type === 'tip' ? '🔧 Consiglio pratico' : '📖 Lezione'

  return (
    <div className="flex-1 flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`inline-flex w-fit px-3 py-1 rounded-full text-xs font-semibold mb-4 ${pillStyle}`}
      >
        {pillLabel}
      </motion.div>

      <h2 className="text-2xl font-bold text-ink mb-4 leading-tight">{card.title}</h2>

      {card.visual && diagrams[card.visual]}

      <p className="text-ink-2 text-base leading-relaxed">
        {parseWithGlossary(card.body)}
      </p>

      {card.highlight && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`mt-5 p-4 rounded-xl border ${
            card.type === 'fact' ? 'bg-mission-bg border-mission/20' :
            card.type === 'tip' ? 'bg-success-bg border-success/20' :
            'bg-accent-bg border-accent/20'
          }`}
        >
          <div className={`font-bold text-sm mb-0.5 ${
            card.type === 'fact' ? 'text-mission' : card.type === 'tip' ? 'text-success' : 'text-accent'
          }`}>Ricorda:</div>
          <div className="text-ink text-sm">{parseWithGlossary(card.highlight)}</div>
        </motion.div>
      )}
    </div>
  )
}

// ── Main component ───────────────────────────────────────────────────────────

export default function Lesson({ go, lessonId = 1 }: Props) {
  const lesson = getLessonById(lessonId)!
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const card = lesson.cards[current]
  const progress = (current + 1) / lesson.cards.length
  const isLast = current === lesson.cards.length - 1

  const next = () => {
    if (!isLast) {
      setDirection(1)
      setCurrent(c => c + 1)
    } else {
      go('quiz')
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Top bar */}
      <div className="px-5 pt-14 pb-4 flex items-center gap-4">
        <button onClick={() => go('home')} className="w-8 h-8 flex items-center justify-center rounded-full bg-surface border border-rule">
          <X size={14} className="text-ink-2" />
        </button>
        <div className="flex-1 h-2 bg-rule rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          />
        </div>
        <span className="text-ink-2 text-xs font-medium">{current + 1}/{lesson.cards.length}</span>
      </div>

      <div className="flex-1 px-5 pb-8 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={card.id}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="flex-1 flex flex-col"
          >
            <CardContent card={card} />
          </motion.div>
        </AnimatePresence>

        <motion.button
          onClick={next}
          className={`mt-6 w-full font-bold text-base py-4 rounded-2xl flex items-center justify-center gap-2 ${
            isLast ? 'bg-success text-white shadow-lg shadow-success/25' : 'bg-accent text-white shadow-lg shadow-accent/25'
          }`}
          whileTap={{ scale: 0.97 }}
        >
          {isLast ? '🎯 Vai al quiz' : <><span>Avanti</span><ChevronRight size={16} /></>}
        </motion.button>
      </div>
    </div>
  )
}
