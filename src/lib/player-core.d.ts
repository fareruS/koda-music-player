export type RepeatMode = 'off' | 'all' | 'one'

export function formatTime(seconds: number): string

export function getNextTrackId(
  queue: readonly string[],
  currentId: string,
  options?: {
    shuffle?: boolean
    repeat?: RepeatMode
    randomFn?: () => number
    manual?: boolean
  },
): string | null

export function getPrevTrackId(
  queue: readonly string[],
  currentId: string,
  currentTime: number,
): { action: 'restart' | 'switch'; trackId: string | null }

export function removeQueueTrack(
  queue: readonly string[],
  trackId: string,
): { nextQueue: string[]; removedIndex: number }

export function restoreQueueTrack(
  queue: readonly string[],
  trackId: string,
  index: number,
): string[]

export function toggleFavoriteId(
  favorites: readonly string[],
  trackId: string,
): string[]
