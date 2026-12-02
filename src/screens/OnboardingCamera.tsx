import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check } from 'lucide-react'
import type { Screen } from '../App'

interface Props { go: (s: Screen) => void; setCamera: (c: string) => void }

const cameras = [
  'Olympus OM-D E-M10 Mark II',
  'Olympus OM-D E-M5 Mark III',
  'OM System OM-5',
  'Canon EOS R50',
  'Sony ZV-E10',
  'Fujifilm X-T30 II',
  'Nikon Z30',
  'Altra fotocamera',
]

const TYPED_TEXT = 'Olympus OM-D E-M10 Mark II'

export default function OnboardingCamera({ go, setCamera }: Props) {
  const [selected, setSelected] = useState('')
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [typingDone, setTypingDone] = useState(false)
  const idx = useRef(0)

  // Terminal typing effect
  useEffect(() => {
    const timer = setInterval(() => {
      if (idx.current < TYPED_TEXT.length) {
        setTyped(TYPED_TEXT.slice(0, idx.current + 1))
        idx.current++
      } else {
        clearInterval(timer)
        setTimeout(() => setTypingDone(true), 400)
      }
    }, 48)
    return () => clearInterval(timer)
  }, [])

  const handleSelect = (cam: string) => {
    setSelected(cam)
    setOpen(false)
  }

  const handleNext = () => {
    const cam = selected || 'Olympus OM-D E-M10 Mark II'
    setCamera(cam)
    go('onboarding-confirm')
  }

  return (
    <div className="flex flex-col min-h-screen bg-bg px-6 pt-16 pb-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 28 }}>
        <div className="text-accent font-bold text-sm mb-2 tracking-wide uppercase">Setup iniziale</div>
        <h1 className="text-2xl font-bold text-ink mb-2">Qual è la tua fotocamera?</h1>
        <p className="text-ink-2 text-sm">Ti proponiamo lezioni e missioni su misura.</p>
      </motion.div>

      {/* Terminal card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 24 }}
        className="mt-8 bg-ink rounded-2xl p-5 font-mono text-sm"
      >
        <div className="flex gap-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green-500/70" />
        </div>
        <div className="text-green-400 text-xs mb-1">$ fotolearn --detect-camera</div>
        <div className="text-white/50 text-xs mb-2">Scanning...</div>
        <div className="text-white text-xs">
          Fotocamera rilevata: <span className="text-accent">{typed}</span>
          {!typingDone && <span className="animate-pulse text-accent">▊</span>}
        </div>
        <AnimatePresence>
          {typingDone && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 text-xs mt-2"
            >
              ✓ Fotocamera supportata
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Dropdown */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6"
      >
        <label className="text-ink text-sm font-semibold mb-2 block">Conferma o cambia modello</label>
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="w-full bg-surface border border-rule rounded-xl px-4 py-3.5 text-left flex items-center justify-between"
          >
            <span className={selected ? 'text-ink font-medium' : 'text-ink-2'}>
              {selected || 'Olympus OM-D E-M10 Mark II'}
            </span>
            <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown size={16} className="text-ink-2" />
            </motion.div>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                className="absolute top-full mt-2 w-full bg-surface border border-rule rounded-xl shadow-xl overflow-hidden z-10"
              >
                {cameras.map((cam, i) => (
                  <motion.button
                    key={cam}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => handleSelect(cam)}
                    className="w-full px-4 py-3 text-left text-sm text-ink hover:bg-accent-bg flex items-center justify-between"
                  >
                    {cam}
                    {selected === cam && <Check size={14} className="text-accent" />}
                  </motion.button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="flex-1" />

      <motion.button
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        onClick={handleNext}
        className="w-full bg-accent text-white font-bold text-base py-4 rounded-2xl shadow-lg shadow-accent/25"
        whileTap={{ scale: 0.97 }}
      >
        Continua →
      </motion.button>
    </div>
  )
}
