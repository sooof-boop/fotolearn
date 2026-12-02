import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload } from 'lucide-react'
import type { Screen } from '../App'
import { getLessonById } from '../data/lessons'

interface Props { go: (s: Screen) => void; lessonId?: number }

type State = 'prompt' | 'uploading' | 'developing' | 'done'

function PolaroidCard({ imageUrl, developing }: { imageUrl: string; developing: boolean }) {
  return (
    <motion.div
      initial={{ scale: 0.85, rotate: -4, opacity: 0 }}
      animate={{ scale: 1, rotate: -2, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      className="bg-white p-3 pb-8 w-56 mx-auto"
      style={{ boxShadow: '0 12px 48px rgba(0,0,0,0.22)' }}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '1' }}>
        <img src={imageUrl} alt="Missione" className="w-full h-full object-cover" />
        <AnimatePresence>
          {developing && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: 'easeOut' }}
              className="absolute inset-0 bg-white"
            />
          )}
        </AnimatePresence>
      </div>
      <div className="mt-3 text-center text-xs text-gray-400 font-mono tracking-wider">FotoLearn</div>
    </motion.div>
  )
}

export default function Mission({ go, lessonId = 1 }: Props) {
  const lesson = getLessonById(lessonId)!
  const mission = lesson.mission

  const [state, setState] = useState<State>('prompt')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    setState('uploading')
    setTimeout(() => {
      setState('developing')
      setTimeout(() => setState('done'), 2800)
    }, 900)
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <div className="px-5 pt-14 pb-4 flex items-center gap-3">
        <button onClick={() => go('home')} className="w-8 h-8 flex items-center justify-center rounded-full bg-surface border border-rule">
          <X size={14} className="text-ink-2" />
        </button>
        <div>
          <div className="text-mission text-xs font-semibold uppercase tracking-wide">🎯 Missione</div>
          <div className="text-ink font-bold text-sm">{mission.title}</div>
        </div>
      </div>

      <div className="flex-1 px-5 pb-8 flex flex-col">
        <AnimatePresence mode="wait">

          {/* ── Prompt ── */}
          {state === 'prompt' && (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col"
            >
              <div className="bg-mission-bg border border-mission/20 rounded-2xl p-5 mb-5">
                <div className="text-3xl mb-3">{mission.emoji}</div>
                <h2 className="text-ink font-bold text-lg mb-2">{mission.title}</h2>
                <p className="text-ink-2 text-sm leading-relaxed">{mission.description}</p>
              </div>

              <div className="bg-surface border border-rule rounded-2xl p-5 mb-6">
                <div className="text-ink font-semibold text-sm mb-3">Come si fa:</div>
                {mission.steps.map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    className="flex gap-3 mb-3 last:mb-0"
                  >
                    <div className="w-5 h-5 rounded-full bg-accent-bg text-accent text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <div className="text-ink-2 text-sm leading-relaxed">{step}</div>
                  </motion.div>
                ))}
              </div>

              <div className="flex-1" />

              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              <motion.button
                onClick={() => fileRef.current?.click()}
                className="w-full bg-mission text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-mission/25"
                whileTap={{ scale: 0.97 }}
              >
                <Upload size={18} />
                Carica la tua foto
              </motion.button>
              <button onClick={() => go('home')} className="mt-3 w-full text-ink-2 text-sm py-2">
                Faccio dopo
              </button>
            </motion.div>
          )}

          {/* ── Processing ── */}
          {(state === 'uploading' || state === 'developing') && imageUrl && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center gap-8"
            >
              <PolaroidCard imageUrl={imageUrl} developing={state === 'developing'} />
              <motion.div
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="text-ink-2 text-sm font-medium"
              >
                {state === 'uploading' ? 'Caricamento...' : '📷 Sviluppo in corso...'}
              </motion.div>
            </motion.div>
          )}

          {/* ── Done ── */}
          {state === 'done' && imageUrl && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 flex flex-col"
            >
              <PolaroidCard imageUrl={imageUrl} developing={false} />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 bg-success-bg border border-success/20 rounded-2xl p-5"
              >
                <div className="text-success font-bold text-base mb-1">✓ Missione completata!</div>
                <p className="text-ink-2 text-sm leading-relaxed">{mission.successMessage}</p>
              </motion.div>

              <div className="flex-1" />

              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                onClick={() => go('home')}
                className="mt-6 w-full bg-accent text-white font-bold py-4 rounded-2xl shadow-lg shadow-accent/25"
                whileTap={{ scale: 0.97 }}
              >
                Torna al percorso 🏠
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
  )
}
