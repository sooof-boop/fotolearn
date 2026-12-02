import { motion } from 'framer-motion'
import { Camera, Zap, Target, BookOpen } from 'lucide-react'
import type { Screen } from '../App'

interface Props { go: (s: Screen) => void; camera: string }

const features = [
  { icon: BookOpen, label: 'Lezioni da 5 minuti', color: 'bg-accent-bg text-accent' },
  { icon: Target, label: 'Missioni pratiche', color: 'bg-mission-bg text-mission' },
  { icon: Zap, label: 'Feedback immediato', color: 'bg-success-bg text-success' },
]

export default function OnboardingConfirm({ go, camera }: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-bg px-6 pt-16 pb-10">
      {/* Success animation */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
        className="w-20 h-20 bg-accent rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-accent/30"
      >
        <Camera size={32} className="text-white" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, type: 'spring', stiffness: 300, damping: 26 }}
      >
        <h1 className="text-2xl font-bold text-ink mb-2">Perfetto! 🎉</h1>
        <p className="text-ink-2 text-sm leading-relaxed mb-6">
          Il tuo percorso è pronto. Inizieremo con i fondamentali del tuo <span className="font-semibold text-ink">{camera}</span>.
        </p>
      </motion.div>

      {/* Camera card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.35, type: 'spring', stiffness: 260, damping: 24 }}
        className="bg-surface border border-rule rounded-2xl p-5 mb-6"
      >
        <div className="text-xs text-ink-2 font-medium mb-3 uppercase tracking-wide">La tua fotocamera</div>
        <div className="text-ink font-bold text-lg mb-4">{camera}</div>
        <div className="grid grid-cols-2 gap-3 text-xs">
          {[
            ['Sensore', 'Micro 4/3'],
            ['Crop factor', '2×'],
            ['Stabilizzazione', 'IBIS 3-assi'],
            ['Formato RAW', '.ORF'],
          ].map(([label, value]) => (
            <div key={label} className="bg-bg rounded-xl p-3">
              <div className="text-ink-2 mb-0.5">{label}</div>
              <div className="font-semibold text-ink">{value}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Features */}
      <motion.div className="flex flex-col gap-3 mb-8">
        {features.map(({ icon: Icon, label, color }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45 + i * 0.08, type: 'spring', stiffness: 300, damping: 26 }}
            className="flex items-center gap-3"
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${color}`}>
              <Icon size={16} />
            </div>
            <span className="text-ink text-sm font-medium">{label}</span>
          </motion.div>
        ))}
      </motion.div>

      <div className="flex-1" />

      <motion.button
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        onClick={() => go('home')}
        className="w-full bg-accent text-white font-bold text-base py-4 rounded-2xl shadow-lg shadow-accent/25"
        whileTap={{ scale: 0.97 }}
        whileHover={{ scale: 1.02 }}
      >
        Vai al percorso →
      </motion.button>
    </div>
  )
}
