import { useState, useEffect, useCallback } from 'react'
import type { AppState } from '../App'

const STORAGE_KEY = 'fotolearn_state'

const DEFAULT_STATE: AppState = {
  camera: '',
  streak: 0,
  completedLessons: [],
  lastStudied: null,
  xp: 0,
  notificationsEnabled: false,
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    return { ...DEFAULT_STATE, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_STATE
  }
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // storage pieno o non disponibile — continua senza salvare
  }
}

export function useAppState() {
  const [appState, setAppStateRaw] = useState<AppState>(loadState)

  // Salva ogni volta che cambia
  useEffect(() => {
    saveState(appState)
  }, [appState])

  const setAppState = useCallback((updater: AppState | ((prev: AppState) => AppState)) => {
    setAppStateRaw(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      return next
    })
  }, [])

  const setCamera = useCallback((cam: string) => {
    setAppState(s => ({ ...s, camera: cam }))
  }, [setAppState])

  const completeLesson = useCallback((lessonId: number) => {
    setAppState(s => {
      const alreadyDone = s.completedLessons.includes(lessonId)
      return {
        ...s,
        completedLessons: alreadyDone ? s.completedLessons : [...s.completedLessons, lessonId],
        streak: alreadyDone ? s.streak : s.streak + 1,
        xp: s.xp + (alreadyDone ? 0 : 10),
        lastStudied: new Date().toISOString(),
      }
    })
  }, [setAppState])

  const enableNotifications = useCallback(async (): Promise<boolean> => {
    if (!('Notification' in window)) return false
    if (Notification.permission === 'granted') {
      setAppState(s => ({ ...s, notificationsEnabled: true }))
      scheduleStreakReminder()
      return true
    }
    const perm = await Notification.requestPermission()
    if (perm === 'granted') {
      setAppState(s => ({ ...s, notificationsEnabled: true }))
      scheduleStreakReminder()
      return true
    }
    return false
  }, [setAppState])

  return { appState, setAppState, setCamera, completeLesson, enableNotifications }
}

// ── Notifiche ────────────────────────────────────────────────────────────────

function scheduleStreakReminder() {
  if (!('serviceWorker' in navigator) || Notification.permission !== 'granted') return

  // Programma una notifica per il giorno dopo se non ha studiato
  // (In un'app reale useresti un service worker con push API o una cron serverless)
  // Per ora usiamo una notifica locale ritardata come fallback
  const now = new Date()
  const tomorrow = new Date(now)
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(19, 0, 0, 0) // ore 19 del giorno dopo
  const delay = tomorrow.getTime() - now.getTime()

  setTimeout(() => {
    const lastStudied = localStorage.getItem('fotolearn_state')
    if (!lastStudied) return
    try {
      const state: AppState = JSON.parse(lastStudied)
      const last = state.lastStudied ? new Date(state.lastStudied) : null
      const today = new Date()
      // Manda la notifica solo se non ha studiato oggi
      if (!last || last.toDateString() !== today.toDateString()) {
        new Notification('📸 FotoLearn', {
          body: `Hai una serie di ${state.streak} giorni consecutivi! Non spezzarla 🔥`,
          icon: '/favicon.svg',
          tag: 'streak-reminder',
        })
      }
    } catch {
      // stato corrotto, ignora
    }
  }, Math.min(delay, 24 * 60 * 60 * 1000)) // max 24h
}

export function sendWelcomeNotification() {
  if (Notification.permission !== 'granted') return
  new Notification('🎉 FotoLearn attivato!', {
    body: 'Riceverai un promemoria ogni giorno per mantenere la tua serie 🔥',
    icon: '/favicon.svg',
    tag: 'welcome',
  })
}
