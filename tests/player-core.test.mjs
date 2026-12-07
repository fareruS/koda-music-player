import assert from 'node:assert/strict'
import test from 'node:test'
import {
  formatTime,
  getNextTrackId,
  getPrevTrackId,
  removeQueueTrack,
  restoreQueueTrack,
  toggleFavoriteId,
} from '../src/lib/player-core.js'

test('formatTime handles zero, negative, NaN, and standard durations', () => {
  assert.equal(formatTime(0), '0:00')
  assert.equal(formatTime(-5), '0:00')
  assert.equal(formatTime(Number.NaN), '0:00')
  assert.equal(formatTime(65), '1:05')
  assert.equal(formatTime(198.9), '3:18')
})

test('getNextTrackId respects repeat modes and shuffle non-repetition', () => {
  const queue = ['a', 'b', 'c']

  assert.equal(getNextTrackId(queue, 'a'), 'b')
  assert.equal(getNextTrackId(queue, 'c', { repeat: 'off' }), null)
  assert.equal(getNextTrackId(queue, 'c', { repeat: 'all' }), 'a')
  assert.equal(getNextTrackId(queue, 'c', { repeat: 'off', manual: true }), 'a')
  assert.equal(getNextTrackId(queue, 'b', { repeat: 'one', manual: false }), 'b')
  assert.equal(getNextTrackId(queue, 'b', { repeat: 'one', manual: true }), 'c')

  const shuffled = getNextTrackId(queue, 'b', { shuffle: true, randomFn: () => 0.9 })
  assert.notEqual(shuffled, 'b')
  assert.ok(shuffled === 'a' || shuffled === 'c')
})

test('getPrevTrackId restarts after 3s and switches before or at 3s', () => {
  const queue = ['a', 'b', 'c']
  assert.deepEqual(getPrevTrackId(queue, 'b', 12), { action: 'restart', trackId: 'b' })
  assert.deepEqual(getPrevTrackId(queue, 'b', 2), { action: 'switch', trackId: 'a' })
  assert.deepEqual(getPrevTrackId(queue, 'a', 0), { action: 'switch', trackId: 'c' })
})

test('removeQueueTrack and restoreQueueTrack perform lossless Undo roundtrip', () => {
  const queue = ['a', 'b', 'c']
  const { nextQueue, removedIndex } = removeQueueTrack(queue, 'b')
  assert.deepEqual(nextQueue, ['a', 'c'])
  assert.equal(removedIndex, 1)

  const restored = restoreQueueTrack(nextQueue, 'b', removedIndex)
  assert.deepEqual(restored, ['a', 'b', 'c'])
})

test('toggleFavoriteId adds and removes cleanly', () => {
  assert.deepEqual(toggleFavoriteId(['a'], 'b'), ['b', 'a'])
  assert.deepEqual(toggleFavoriteId(['b', 'a'], 'b'), ['a'])
})
