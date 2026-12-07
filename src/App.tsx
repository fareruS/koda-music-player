import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import type { AudioSettings } from '@/components/AudioSettingsPopover'
import { BottomNav, type NavTab } from '@/components/BottomNav'
import { MiniPlayer } from '@/components/MiniPlayer'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { STATIONS, TRACKS, TRACK_BY_ID } from '@/data/tracks'
import { MusicSynthEngine } from '@/lib/audio-engine'
import { playbackClock } from '@/lib/playback-clock'
import {
  getNextTrackId,
  getPrevTrackId,
  removeQueueTrack,
  restoreQueueTrack,
  toggleFavoriteId,
  type RepeatMode,
} from '@/lib/player-core'
import type { BrowseFilter } from '@/views/BrowseView'
import { ListenView } from '@/views/ListenView'

const BrowseView = lazy(() =>
  import('@/views/BrowseView').then((m) => ({ default: m.BrowseView })),
)
const SearchView = lazy(() =>
  import('@/views/SearchView').then((m) => ({ default: m.SearchView })),
)
const LibraryView = lazy(() =>
  import('@/views/LibraryView').then((m) => ({ default: m.LibraryView })),
)

const NowPlayingSheet = lazy(() =>
  import('@/components/NowPlayingSheet').then((m) => ({ default: m.NowPlayingSheet })),
)

const TAB_ORDER: readonly NavTab[] = ['listen', 'browse', 'search', 'library']

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('listen')
  const [slideDir, setSlideDir] = useState<'left' | 'right' | 'none'>('none')
  const [browseFilter, setBrowseFilter] = useState<BrowseFilter>('All')
  const [queue, setQueue] = useState<string[]>(() => TRACKS.map((t) => t.id))
  const [currentTrackId, setCurrentTrackId] = useState<string>(TRACKS[0].id)
  const [sourceLabel, setSourceLabel] = useState<string>('Featured Album')
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [isExpanded, setIsExpanded] = useState<boolean>(false)
  const [favorites, setFavorites] = useState<string[]>([
    'amber-overpass',
    'paper-lanterns',
    'late-tram-home',
  ])
  const [shuffle, setShuffle] = useState<boolean>(false)
  const [repeat, setRepeat] = useState<RepeatMode>('all')
  const [volume, setVolume] = useState<number>(72)
  const [audioSettings, setAudioSettings] = useState<AudioSettings>({
    lossless: true,
    crossfade: false,
    monoAudio: false,
  })

  const engineRef = useRef<MusicSynthEngine | null>(null)
  if (!engineRef.current) {
    engineRef.current = new MusicSynthEngine()
  }

  const currentTrack = TRACK_BY_ID[currentTrackId] ?? TRACKS[0]

  useEffect(() => {
    const engine = engineRef.current
    return () => {
      engine?.destroy()
    }
  }, [])

  useEffect(() => {
    const engine = engineRef.current
    if (!engine) return
    engine.setVolume(volume)
    engine.setLossless(audioSettings.lossless)
    engine.setMonoAudio(audioSettings.monoAudio)
  }, [volume, audioSettings])

  useEffect(() => {
    const engine = engineRef.current
    if (!engine) return
    if (isPlaying) {
      engine.play(currentTrack.synth)
    } else {
      engine.pause()
    }
  }, [isPlaying, currentTrack])

  const advanceTrack = useCallback(
    (manual: boolean) => {
      const nextId = getNextTrackId(queue, currentTrackId, { shuffle, repeat, manual })
      if (!nextId) {
        setIsPlaying(false)
        playbackClock.setTime(0)
        return
      }
      setCurrentTrackId(nextId)
      playbackClock.setTime(0)
      if (manual) setIsPlaying(true)
    },
    [queue, currentTrackId, shuffle, repeat],
  )

  useEffect(() => {
    if (!isPlaying) return
    const interval = window.setInterval(() => {
      const next = playbackClock.getTime() + 0.25
      if (next >= currentTrack.duration) {
        playbackClock.setTime(0)
        advanceTrack(false)
      } else {
        playbackClock.setTime(next)
      }
    }, 250)
    return () => window.clearInterval(interval)
  }, [isPlaying, currentTrack.duration, advanceTrack])

  const handlePlayTrack = useCallback(
    (trackId: string, label: string) => {
      if (!TRACK_BY_ID[trackId]) return
      setSourceLabel(label)
      setQueue((prev) => (prev.includes(trackId) ? prev : [...prev, trackId]))
      if (trackId === currentTrackId) {
        setIsPlaying((prev) => !prev)
        return
      }
      setCurrentTrackId(trackId)
      playbackClock.setTime(0)
      setIsPlaying(true)
    },
    [currentTrackId],
  )

  const handlePlayStation = useCallback((stationId: string) => {
    const station = STATIONS.find((s) => s.id === stationId)
    if (!station || station.trackIds.length === 0) return
    setQueue([...station.trackIds])
    setCurrentTrackId(station.trackIds[0])
    setSourceLabel(station.title)
    playbackClock.setTime(0)
    setIsPlaying(true)
  }, [])

  const handleQueueTrack = useCallback((trackId: string) => {
    const track = TRACK_BY_ID[trackId]
    if (!track) return
    setQueue((prev) => (prev.includes(trackId) ? prev : [...prev, trackId]))
    toast(`Queued “${track.title}”`, {
      description: `${track.artist} added to Up Next`,
    })
  }, [])

  const handlePlayNextInQueue = useCallback(() => {
    setQueue((prev) => {
      const withoutCurrent = prev.filter((id) => id !== currentTrackId)
      return [currentTrackId, ...withoutCurrent]
    })
    toast('Queue prioritized', {
      description: `${currentTrack.title} stays at top of Up Next`,
    })
  }, [currentTrackId, currentTrack.title])

  const handlePrev = useCallback(() => {
    const res = getPrevTrackId(queue, currentTrackId, playbackClock.getTime())
    if (res.action === 'restart' || !res.trackId) {
      playbackClock.setTime(0)
      engineRef.current?.seek()
      return
    }
    setCurrentTrackId(res.trackId)
    playbackClock.setTime(0)
    setIsPlaying(true)
  }, [queue, currentTrackId])

  const handleSeek = useCallback((nextTime: number) => {
    playbackClock.setTime(nextTime)
    engineRef.current?.seek()
  }, [])

  const handleToggleFavorite = useCallback((trackId: string) => {
    setFavorites((prev) => toggleFavoriteId(prev, trackId))
  }, [])

  const handleCycleRepeat = useCallback(() => {
    setRepeat((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'))
  }, [])

  const handleRemoveFromQueue = useCallback(
    (trackId: string) => {
      const track = TRACK_BY_ID[trackId]
      const { nextQueue, removedIndex } = removeQueueTrack(queue, trackId)
      if (removedIndex === -1 || nextQueue.length === 0) return
      setQueue(nextQueue)
      if (trackId === currentTrackId) {
        setCurrentTrackId(nextQueue[Math.min(removedIndex, nextQueue.length - 1)])
        playbackClock.setTime(0)
      }
      if (track) {
        toast(`Removed “${track.title}”`, {
          description: 'Taken out of Up Next',
          action: {
            label: 'Undo',
            onAction: () => {
              setQueue((prev) => restoreQueueTrack(prev, trackId, removedIndex))
            },
          },
        })
      }
    },
    [queue, currentTrackId],
  )

  const handleTabChange = useCallback(
    (nextTab: NavTab) => {
      if (nextTab === activeTab) return
      const prevIdx = TAB_ORDER.indexOf(activeTab)
      const nextIdx = TAB_ORDER.indexOf(nextTab)
      setSlideDir(nextIdx > prevIdx ? 'right' : 'left')
      setActiveTab(nextTab)
      window.scrollTo({ top: 0, behavior: 'instant' })
    },
    [activeTab],
  )

  const handleCopyTrackName = useCallback(() => {
    const text = `${currentTrack.title} — ${currentTrack.artist}`
    void navigator.clipboard?.writeText(text).catch(() => {})
    toast('Copied track title', { description: text })
  }, [currentTrack])

  const handleTogglePlay = useCallback(() => setIsPlaying((p) => !p), [])
  const handleNext = useCallback(() => advanceTrack(true), [advanceTrack])
  const handleExpand = useCallback(() => setIsExpanded(true), [])
  const handleCollapse = useCallback(() => setIsExpanded(false), [])
  const handleToggleCurrentFavorite = useCallback(
    () => handleToggleFavorite(currentTrack.id),
    [handleToggleFavorite, currentTrack.id],
  )
  const handleToggleShuffle = useCallback(() => setShuffle((s) => !s), [])
  const handleOpenMood = useCallback(
    (mood: BrowseFilter) => {
      setBrowseFilter(mood)
      handleTabChange('browse')
    },
    [handleTabChange],
  )

  return (
    <div className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] bg-[var(--color-paper)] sm:border-x sm:border-[var(--color-rule-soft)]">
      <GlassToaster side="top" align="center" maxVisible={2} gather={false} />

      <main className={isExpanded ? 'hidden' : 'overflow-x-clip'}>
        <div
          key={activeTab}
          className={
            slideDir === 'right'
              ? 'tab-slide-right'
              : slideDir === 'left'
                ? 'tab-slide-left'
                : undefined
          }
        >
          {activeTab === 'listen' && (
            <ListenView
              currentTrackId={currentTrackId}
              isPlaying={isPlaying}
              audioSettings={audioSettings}
              onAudioSettingsChange={setAudioSettings}
              onPlayTrack={handlePlayTrack}
              onQueueTrack={handleQueueTrack}
            />
          )}
          {activeTab !== 'listen' && (
            <Suspense fallback={null}>
              {activeTab === 'browse' && (
                <BrowseView
                  filter={browseFilter}
                  onFilterChange={setBrowseFilter}
                  currentTrackId={currentTrackId}
                  isPlaying={isPlaying}
                  onPlayTrack={handlePlayTrack}
                  onPlayStation={handlePlayStation}
                />
              )}
              {activeTab === 'search' && (
                <SearchView
                  onPlayTrack={handlePlayTrack}
                  onPlayStation={handlePlayStation}
                  onOpenMood={handleOpenMood}
                />
              )}
              {activeTab === 'library' && (
                <LibraryView
                  favorites={favorites}
                  queue={queue}
                  currentTrackId={currentTrackId}
                  audioSettings={audioSettings}
                  onAudioSettingsChange={setAudioSettings}
                  onPlayTrack={handlePlayTrack}
                  onToggleFavorite={handleToggleFavorite}
                  onRemoveFromQueue={handleRemoveFromQueue}
                />
              )}
            </Suspense>
          )}
        </div>
      </main>

      {!isExpanded && (
        <>
          <MiniPlayer
            track={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onNext={handleNext}
            onExpand={handleExpand}
          />
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </>
      )}

      {isExpanded && (
        <Suspense fallback={null}>
          <NowPlayingSheet
            track={currentTrack}
            sourceLabel={sourceLabel}
            isPlaying={isPlaying}
            isFavorite={favorites.includes(currentTrack.id)}
            shuffle={shuffle}
            repeat={repeat}
            volume={volume}
            audioSettings={audioSettings}
            onCollapse={handleCollapse}
            onTogglePlay={handleTogglePlay}
            onPrev={handlePrev}
            onNext={handleNext}
            onSeek={handleSeek}
            onToggleFavorite={handleToggleCurrentFavorite}
            onToggleShuffle={handleToggleShuffle}
            onCycleRepeat={handleCycleRepeat}
            onVolumeChange={setVolume}
            onAudioSettingsChange={setAudioSettings}
            onPlayNextInQueue={handlePlayNextInQueue}
            onCopyTrackName={handleCopyTrackName}
          />
        </Suspense>
      )}
    </div>
  )
}

export default App
