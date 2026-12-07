/**
 * Pure playback and queue state helpers shared between the UI and unit tests.
 */

/**
 * Format seconds as M:SS, clamping negative or non-finite values to 0:00.
 * @param {number} seconds
 * @returns {string}
 */
export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0:00'
  const total = Math.floor(seconds)
  const mins = Math.floor(total / 60)
  const secs = total % 60
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`
}

/**
 * Compute the next track ID given queue order, shuffle, and repeat mode.
 * @param {readonly string[]} queue
 * @param {string} currentId
 * @param {{ shuffle?: boolean, repeat?: 'off' | 'all' | 'one', randomFn?: () => number, manual?: boolean }} [options]
 * @returns {string | null}
 */
export function getNextTrackId(queue, currentId, options = {}) {
  const { shuffle = false, repeat = 'off', randomFn = Math.random, manual = false } = options
  if (!Array.isArray(queue) || queue.length === 0) return null

  if (repeat === 'one' && !manual) {
    return currentId
  }

  if (shuffle && queue.length > 1) {
    const candidates = queue.filter((id) => id !== currentId)
    const idx = Math.floor(Math.max(0, Math.min(0.999999, randomFn())) * candidates.length)
    return candidates[idx] ?? queue[0]
  }

  const currentIdx = queue.indexOf(currentId)
  if (currentIdx === -1) return queue[0]

  const nextIdx = currentIdx + 1
  if (nextIdx < queue.length) return queue[nextIdx]
  return repeat === 'all' || manual ? queue[0] : null
}

/**
 * Compute previous track ID or signal a restart if currentTime > 3s.
 * @param {readonly string[]} queue
 * @param {string} currentId
 * @param {number} currentTime
 * @returns {{ action: 'restart' | 'switch', trackId: string | null }}
 */
export function getPrevTrackId(queue, currentId, currentTime) {
  if (currentTime > 3) {
    return { action: 'restart', trackId: currentId }
  }
  if (!Array.isArray(queue) || queue.length === 0) {
    return { action: 'restart', trackId: null }
  }
  const currentIdx = queue.indexOf(currentId)
  if (currentIdx <= 0) {
    return { action: 'switch', trackId: queue[queue.length - 1] }
  }
  return { action: 'switch', trackId: queue[currentIdx - 1] }
}

/**
 * Optimistically remove a track from the queue, returning the updated queue and previous index.
 * @param {readonly string[]} queue
 * @param {string} trackId
 * @returns {{ nextQueue: string[], removedIndex: number }}
 */
export function removeQueueTrack(queue, trackId) {
  const removedIndex = queue.indexOf(trackId)
  if (removedIndex === -1) {
    return { nextQueue: [...queue], removedIndex: -1 }
  }
  const nextQueue = [...queue.slice(0, removedIndex), ...queue.slice(removedIndex + 1)]
  return { nextQueue, removedIndex }
}

/**
 * Restore a removed track back into the queue at its original index (Undo action).
 * @param {readonly string[]} queue
 * @param {string} trackId
 * @param {number} index
 * @returns {string[]}
 */
export function restoreQueueTrack(queue, trackId, index) {
  if (queue.includes(trackId)) return [...queue]
  const clamped = Math.max(0, Math.min(queue.length, index))
  return [...queue.slice(0, clamped), trackId, ...queue.slice(clamped)]
}

/**
 * Toggle a track ID inside the favorites list.
 * @param {readonly string[]} favorites
 * @param {string} trackId
 * @returns {string[]}
 */
export function toggleFavoriteId(favorites, trackId) {
  return favorites.includes(trackId)
    ? favorites.filter((id) => id !== trackId)
    : [trackId, ...favorites]
}
