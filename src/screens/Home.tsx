import { useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { Flame, ChevronRight, Lock, BookOpen, Bell, BellOff } from 'lucide-react'
import type { Screen, AppState } from '../App'
import { lessons } from '../data/lessons'

interface Props {
  go: (s: Screen) => void
  appState: AppState
  enableNotifications: () => Promise<boolean>
}

const FILM_FRAMES = 8

function FilmStrip({ completed }: { completed: number }) {
  const progress = useSpring(completed / FILM_FRAMES, { stiffness: 120, damping: 20 })
  const width = useTransform(progress, v => `${(v * 100).toFixed(1)}%`)

  return (
    <div className="bg-ink rounded-2xl p-4 mb-6">
      {/* sprocket holes */}
      <div className="flex justify-between mb-2">
        {Array.from({ length: FILM_FRAMES + 1 }).map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-sm bg-white/20" />
        ))}
      </div>

      {/* frames */}
      <div className="flex gap-1.5 mb-2">
        {Array.from({ length: FILM_FRAMES }).map((_, i) => (
          <motion.div
            key={i}
            className="flex-1 h-10 rounded-sm relative overflow-hidden"
            style={{ background: i < completed ? '#3B5BDB' : '#ffffff14' }}
            initial={false}
            animate={{ opacity: 1 }}
          >
            {i < completed && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 400, damping: 20 }}
                className="absolute inset-0 flex items-center justify-center text-white/80 text-xs font-bold"
              >
                ✓
              </motion.div>
            )}
            {i === completed && (
              <motion.div
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-2 h-2 bg-white rounded-full" />
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* lower sprocket */}
      <div className="flex justify-between">
        {Array.from({ length: FILM_FRAMES + 1 }).map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-sm bg-white/20" />
        ))}
      </div>

      {/* progress bar */}
      <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
        <motion.div className="h-full bg-accent rounded-full" style={{ width }} />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-white/50 text-xs">Lezione {completed + 1} di {FILM_FRAMES}</span>
        <span className="text-white/50 text-xs">{Math.round((completed / FILM_FRAMES) * 100)}%</span>
      </div>
    </div>
  )
}


export default function Home({ go, appState, enableNotifications }: Props) {
  const [notifStatus, setNotifStatus] = useState<'idle' | 'asking' | 'granted' | 'denied'>(
    appState.notificationsEnabled ? 'granted' : 'idle'
  )

  const handleNotifClick = async () => {
    if (notifStatus === 'granted') return
    setNotifStatus('asking')
    const ok = await enableNotifications()
    setNotifStatus(ok ? 'granted' : 'denied')
  }

  return (
    <div className="min-h-screen bg-bg pb-8">
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="text-ink-2 text-sm">Ciao Sof 👋</div>
            <h1 className="text-xl font-bold text-ink">Il tuo percorso</h1>
          </div>
          <motion.div
            className="flex items-center gap-1.5 bg-mission-bg border border-mission/20 px-3 py-2 rounded-xl"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          >
            <Flame size={14} className="text-mission" />
            <span className="text-mission font-bold text-sm">{appState.streak}</span>
          </motion.div>
        </div>
      </div>

      <div className="px-5">
        {/* Filmstrip */}
        <FilmStrip completed={appState.completedLessons.length} />

        {/* Next lesson CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-accent rounded-2xl p-5 mb-4 shadow-lg shadow-accent/25"
          onClick={() => go('lesson')}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-white/70 text-xs font-semibold mb-1 uppercase tracking-wide">Prossima lezione</div>
          <div className="text-white font-bold text-lg mb-3">Il sensore Micro 4/3</div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">5 min</span>
              <span className="bg-white/20 text-white text-xs px-2.5 py-1 rounded-full">Lezione 1</span>
            </div>
            <ChevronRight size={18} className="text-white" />
          </div>
        </motion.div>

        {/* Mission card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-mission-bg border border-mission/20 rounded-2xl p-5 mb-6"
          onClick={() => go('mission')}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-mission text-xs font-semibold mb-1 uppercase tracking-wide">🎯 Missione attiva</div>
              <div className="text-ink font-bold text-base mb-1">Fai una foto con l'EVF</div>
              <div className="text-ink-2 text-sm">Usa il mirino elettronico, non lo schermo</div>
            </div>
            <ChevronRight size={16} className="text-mission mt-1" />
          </div>
        </motion.div>

        {/* Notification banner */}
        {notifStatus === 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-surface border border-rule rounded-2xl p-4 mb-4 flex items-center gap-3"
            onClick={handleNotifClick}
          >
            <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <Bell size={16} className="text-accent" />
            </div>
            <div className="flex-1">
              <div className="text-ink font-semibold text-sm">Attiva i promemoria</div>
              <div className="text-ink-2 text-xs">Ti ricordiamo di studiare ogni giorno 🔥</div>
            </div>
            <ChevronRight size={16} className="text-ink-2" />
          </motion.div>
        )}
        {notifStatus === 'granted' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-success/10 border border-success/20 rounded-2xl p-3 mb-4 flex items-center gap-2"
          >
            <Bell size={14} className="text-success" />
            <span className="text-success text-xs font-medium">Promemoria attivi — ti avvisiamo ogni sera</span>
          </motion.div>
        )}
        {notifStatus === 'denied' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-rule/50 rounded-2xl p-3 mb-4 flex items-center gap-2"
          >
            <BellOff size={14} className="text-ink-2" />
            <span className="text-ink-2 text-xs">Notifiche non disponibili — puoi attivarle dalle impostazioni del browser</span>
          </motion.div>
        )}

        {/* Glossario rapido */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface border border-rule rounded-2xl p-4 mb-6 flex items-center gap-3"
          onClick={() => go('glossary')}
          whileTap={{ scale: 0.98 }}
        >
          <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <BookOpen size={16} className="text-accent" />
          </div>
          <div className="flex-1">
            <div className="text-ink font-semibold text-sm">Glossario fotografico</div>
            <div className="text-ink-2 text-xs">Tutti i termini che incontri nelle lezioni</div>
          </div>
          <ChevronRight size={16} className="text-ink-2" />
        </motion.div>

        {/* Lesson list */}
        <div className="mb-4">
          <h2 className="text-ink font-bold text-base mb-3">Tutte le lezioni</h2>
          <div className="flex flex-col gap-3">
            {lessons.map((l, i) => {
              const isCompleted = appState.completedLessons.includes(l.id)
              const isAvailable = l.id === 1 || appState.completedLessons.includes(l.id - 1)
              return (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + i * 0.06 }}
                  onClick={() => isAvailable && go('lesson')}
                  className={`bg-surface border border-rule rounded-xl p-4 flex items-center gap-4 ${isAvailable ? 'cursor-pointer' : 'opacity-50'}`}
                >
                  <div className="relative">
                    <div className="text-2xl">{l.emoji}</div>
                    {isCompleted && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full flex items-center justify-center">
                        <span className="text-white text-[8px] font-bold">✓</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="text-ink font-semibold text-sm">{l.title}</div>
                    <div className="text-ink-2 text-xs">{l.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-ink-2 text-xs">{l.durationMin}min</span>
                    {isAvailable ? <ChevronRight size={16} className="text-ink-2" /> : <Lock size={14} className="text-ink-2" />}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
