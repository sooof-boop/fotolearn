import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Screen } from '../App'
import { getLessonById } from '../data/lessons'

interface Props { go: (s: Screen) => void; onComplete: () => void; lessonId?: number }

type AnswerState = 'question' | 'correct' | 'wrong'

function RippleEffect({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <motion.div
      className="fixed pointer-events-none rounded-full z-50"
      style={{ left: x - 100, top: y - 100, width: 200, height: 200, background: color }}
      initial={{ scale: 0, opacity: 0.6 }}
      animate={{ scale: 10, opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    />
  )
}

export default function Quiz({ go, onComplete, lessonId = 1 }: Props) {
  const lesson = getLessonById(lessonId)!
  const questions = lesson.quiz

  const [qIdx, setQIdx] = useState(0)
  const [answerState, setAnswerState] = useState<AnswerState>('question')
  const [selected, setSelected] = useState<number | null>(null)
  const [ripple, setRipple] = useState<{ x: number; y: number; color: string; key: number } | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = questions[qIdx]

  const handleAnswer = useCallback((idx: number, e: React.MouseEvent) => {
    if (answerState !== 'question') return
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    const isCorrect = idx === q.correct
    setSelected(idx)
    setAnswerState(isCorrect ? 'correct' : 'wrong')
    setRipple({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      color: isCorrect ? 'rgba(47,158,68,0.3)' : 'rgba(224,49,49,0.25)',
      key: Date.now(),
    })
    if (isCorrect) setScore(s => s + 1)
  }, [answerState, q.correct])

  const handleNext = () => {
    if (qIdx < questions.length - 1) {
      setQIdx(i => i + 1)
      setAnswerState('question')
      setSelected(null)
      setRipple(null)
    } else {
      setDone(true)
      onComplete()
    }
  }

  if (done) {
    const pct = score / questions.length
    const emoji = pct === 1 ? '🏆' : pct >= 0.6 ? '🌟' : '💪'
    const msg = pct === 1 ? 'Perfetto! Lezione assimilata 💯' : pct >= 0.6 ? 'Ottimo lavoro!' : 'Continua a praticare!'
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 240, damping: 16 }}
          className="text-7xl mb-6"
        >
          {emoji}
        </motion.div>
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-ink mb-2">
          {msg}
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="text-ink-2 mb-2">
          {score} risposte corrette su {questions.length}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="w-full h-2 bg-rule rounded-full overflow-hidden mb-8">
          <motion.div
            className="h-full bg-success rounded-full"
            animate={{ width: `${(score / questions.length) * 100}%` }}
            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
          />
        </motion.div>
        <motion.button
          initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}
          onClick={() => go('mission')}
          className="w-full bg-accent text-white font-bold py-4 rounded-2xl shadow-lg shadow-accent/25"
          whileTap={{ scale: 0.97 }}
        >
          🎯 Vai alla missione
        </motion.button>
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          onClick={() => go('home')}
          className="mt-3 text-ink-2 text-sm"
        >
          Torna a casa
        </motion.button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {ripple && <RippleEffect key={ripple.key} x={ripple.x} y={ripple.y} color={ripple.color} />}

      {/* Header */}
      <div className="px-5 pt-14 pb-4 flex items-center gap-4">
        <button onClick={() => go('home')} className="w-8 h-8 flex items-center justify-center rounded-full bg-surface border border-rule">
          <X size={14} className="text-ink-2" />
        </button>
        <div className="flex-1 h-2 bg-rule rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            animate={{ width: `${(qIdx / questions.length) * 100}%` }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
          />
        </div>
        <span className="text-ink-2 text-xs">{qIdx + 1}/{questions.length}</span>
      </div>

      <div className="flex-1 px-5 pb-8 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={qIdx}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="flex-1 flex flex-col"
          >
            <div className="inline-flex w-fit bg-accent-bg text-accent text-xs px-3 py-1 rounded-full font-semibold mb-5">
              Domanda {qIdx + 1}
            </div>
            <h2 className="text-xl font-bold text-ink mb-6 leading-snug">{q.q}</h2>

            <div className="flex flex-col gap-3 flex-1">
              {q.options.map((opt, i) => {
                const isSelected = selected === i
                const isCorrect = i === q.correct
                let border = 'border-rule'
                let bg = 'bg-surface'
                let textColor = 'text-ink'
                if (answerState !== 'question' && isSelected && isCorrect) {
                  border = 'border-success'; bg = 'bg-success-bg'; textColor = 'text-success'
                } else if (answerState !== 'question' && isSelected && !isCorrect) {
                  border = 'border-wrong'; bg = 'bg-wrong-bg'; textColor = 'text-wrong'
                } else if (answerState !== 'question' && isCorrect) {
                  border = 'border-success'; bg = 'bg-success-bg'; textColor = 'text-success'
                }

                return (
                  <motion.button
                    key={i}
                    onClick={(e) => handleAnswer(i, e)}
                    className={`border-2 ${border} ${bg} rounded-xl px-4 py-3.5 text-left text-sm font-medium ${answerState === 'question' ? 'active:scale-98 cursor-pointer' : 'cursor-default'}`}
                    whileTap={answerState === 'question' ? { scale: 0.97 } : {}}
                  >
                    <span className={textColor}>{opt}</span>
                  </motion.button>
                )
              })}
            </div>

            <AnimatePresence>
              {answerState !== 'question' && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-5 p-4 rounded-xl border ${answerState === 'correct' ? 'bg-success-bg border-success/20' : 'bg-wrong-bg border-wrong/20'}`}
                >
                  <div className={`font-bold text-sm mb-1 ${answerState === 'correct' ? 'text-success' : 'text-wrong'}`}>
                    {answerState === 'correct' ? '✓ Corretto!' : '✗ Non esatto'}
                  </div>
                  <div className="text-ink text-sm">{q.explanation}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {answerState !== 'question' && (
          <motion.button
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleNext}
            className="mt-4 w-full bg-accent text-white font-bold py-4 rounded-2xl shadow-lg shadow-accent/25"
            whileTap={{ scale: 0.97 }}
          >
            {qIdx < questions.length - 1 ? 'Prossima domanda' : 'Vedi risultati'}
          </motion.button>
        )}
      </div>
    </div>
  )
}
