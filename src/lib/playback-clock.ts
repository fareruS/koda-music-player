import { useSyncExternalStore } from 'react'

let currentTime = 0
const listeners = new Set<() => void>()

export const playbackClock = {
  getTime: () => currentTime,
  getWholeSecond: () => Math.floor(currentTime),
  setTime: (next: number) => {
    if (next === currentTime) return
    currentTime = next
    listeners.forEach((listener) => listener())
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}

export function usePlaybackTime(): number {
  return useSyncExternalStore(playbackClock.subscribe, playbackClock.getTime, playbackClock.getTime)
}

export function usePlaybackSecond(): number {
  return useSyncExternalStore(
    playbackClock.subscribe,
    playbackClock.getWholeSecond,
    playbackClock.getWholeSecond,
  )
}
