import { motion, type Variants } from 'framer-motion'
import { Camera } from 'lucide-react'
import type { Screen } from '../App'

interface Props { go: (s: Screen) => void }

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
}
const item: Variants = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }

export default function Welcome({ go }: Props) {
  return (
    <div className="flex flex-col min-h-screen bg-bg px-6 pt-20 pb-10">
      {/* Aperture decoration */}
      <motion.div
        className="absolute top-10 right-6 w-24 h-24 opacity-10"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          {[0,60,120,180,240,300].map((deg, i) => (
            <rect key={i} x="46" y="8" width="8" height="40" rx="4" fill="#3B5BDB"
              transform={`rotate(${deg} 50 50)`} />
          ))}
        </svg>
      </motion.div>

      <motion.div variants={container} initial="hidden" animate="show" className="flex-1 flex flex-col">
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 bg-accent-bg text-accent px-3 py-1.5 rounded-full text-xs font-semibold w-fit mb-8">
          <Camera size={12} />
          Photography Learning
        </motion.div>

        {/* Hero */}
        <motion.div variants={item} className="mb-4">
          <div className="text-8xl font-black text-accent leading-none tracking-tight">f/1.8</div>
        </motion.div>

        <motion.div variants={item}>
          <h1 className="text-3xl font-bold text-ink leading-tight mb-3">
            Impara la fotografia<br />
            <span className="text-ink-2">5 minuti alla volta.</span>
          </h1>
          <p className="text-ink-2 text-base leading-relaxed">
            Micro-lezioni pensate per il tuo Olympus. Teorie, missioni pratiche, feedback reale.
          </p>
        </motion.div>

        {/* Feature pills */}
        <motion.div variants={item} className="flex flex-wrap gap-2 mt-6">
          {['📸 Missioni pratiche', '🎯 Per principianti', '⚡ 5 min/giorno'].map(tag => (
            <span key={tag} className="bg-surface border border-rule text-ink-2 text-xs px-3 py-1.5 rounded-full font-medium">
              {tag}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 280, damping: 26 }}
        className="mt-8"
      >
        <motion.button
          onClick={() => go('onboarding-camera')}
          className="w-full bg-accent text-white font-bold text-base py-4 rounded-2xl shadow-lg shadow-accent/25"
          whileTap={{ scale: 0.97 }}
          whileHover={{ scale: 1.02 }}
        >
          Inizia ora →
        </motion.button>
        <p className="text-center text-ink-2 text-xs mt-3">Nessun account richiesto</p>
      </motion.div>
    </div>
  )
}
