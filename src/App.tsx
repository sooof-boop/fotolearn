import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Welcome from './screens/Welcome'
import OnboardingCamera from './screens/OnboardingCamera'
import OnboardingConfirm from './screens/OnboardingConfirm'
import Home from './screens/Home'
import Lesson from './screens/Lesson'
import Quiz from './screens/Quiz'
import Mission from './screens/Mission'
import Glossary from './screens/Glossary'
import { useAppState } from './hooks/useAppState'

export type Screen = 'welcome' | 'onboarding-camera' | 'onboarding-confirm' | 'home' | 'lesson' | 'quiz' | 'mission' | 'glossary'

export interface AppState {
  camera: string
  streak: number
  completedLessons: number[]
  lastStudied: string | null
  xp: number
  notificationsEnabled: boolean
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
}

export default function App() {
  const [screen, setScreen] = React.useState<Screen>(() => {
    // Se ha già fatto l'onboarding (ha una cam salvata), vai alla home
    try {
      const saved = localStorage.getItem('fotolearn_state')
      if (saved) {
        const s = JSON.parse(saved)
        if (s.camera) return 'home'
      }
    } catch { /* ignora */ }
    return 'welcome'
  })
  const [direction, setDirection] = React.useState(1)
  const { appState, setCamera, completeLesson, enableNotifications } = useAppState()

  const go = (next: Screen, dir = 1) => {
    setDirection(dir)
    setScreen(next)
  }

  const screens: Record<Screen, React.ReactElement> = {
    'welcome': <Welcome go={go} />,
    'onboarding-camera': <OnboardingCamera go={go} setCamera={setCamera} />,
    'onboarding-confirm': <OnboardingConfirm go={go} camera={appState.camera} />,
    'home': <Home go={go} appState={appState} enableNotifications={enableNotifications} />,
    'lesson': <Lesson go={go} />,
    'quiz': <Quiz go={go} onComplete={() => completeLesson(1)} />,
    'mission': <Mission go={go} />,
    'glossary': <Glossary go={go} />,
  }

  return (
    <div className="relative overflow-hidden min-h-screen">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={screen}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ type: 'spring', stiffness: 380, damping: 36, mass: 0.9 }}
          className="min-h-screen flex flex-col"
        >
          {screens[screen]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
