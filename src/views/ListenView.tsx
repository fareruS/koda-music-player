import { PlayIcon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassButton } from '@/components/liquid-glass'
import { AudioSettingsPopover, type AudioSettings } from '@/components/AudioSettingsPopover'
import { CoverArt } from '@/components/CoverArt'
import { TRACKS, type Track } from '@/data/tracks'
import { formatTime } from '@/lib/player-core'

export type ListenViewProps = {
  currentTrackId: string
  isPlaying: boolean
  audioSettings: AudioSettings
  onAudioSettingsChange: (next: AudioSettings) => void
  onPlayTrack: (trackId: string, sourceLabel: string) => void
  onQueueTrack: (trackId: string) => void
}

export function ListenView({
  currentTrackId,
  isPlaying,
  audioSettings,
  onAudioSettingsChange,
  onPlayTrack,
  onQueueTrack,
}: ListenViewProps) {
  const featured = TRACKS[0]
  const quickPicks: readonly Track[] = TRACKS.slice(1, 5)
  const recentTracks: readonly Track[] = TRACKS.slice(4, 10)

  return (
    <div className="space-y-8 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-44">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[var(--color-muted)]">Good evening</p>
          <h1 className="mt-0.5 text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)]">
            Listen Now
          </h1>
        </div>
        <AudioSettingsPopover
          settings={audioSettings}
          onChange={onAudioSettingsChange}
          side="bottom"
          from="top"
          align="end"
        />
      </header>

      {/* Featured Pick */}
      <section aria-labelledby="featured-heading">
        <div className="rounded-[24px] border border-[var(--color-rule-soft)] bg-[var(--color-paper-2)] p-5">
          <div className="flex items-center gap-4">
            <CoverArt
              bg={featured.cover.bg}
              primary={featured.cover.primary}
              secondary={featured.cover.secondary}
              motif={featured.cover.motif}
              size="md"
              className="h-24 w-24"
            />
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center rounded-full bg-[var(--color-complement-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-complement)]">
                {featured.mood} · {featured.year}
              </span>
              <h2
                id="featured-heading"
                className="mt-2 truncate text-[21px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {featured.album}
              </h2>
              <p className="mt-0.5 truncate text-sm text-[var(--color-ink-2)]">
                {featured.artist} ·{' '}
                <span className="tabular-nums-mono text-xs text-[var(--color-muted)]">
                  {formatTime(featured.duration)}
                </span>
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <GlassButton
              size="md"
              material="tinted"
              icon={<HugeiconsIcon icon={PlayIcon} size={16} strokeWidth={2.2} />}
              iconPosition="start"
              onClick={() => onPlayTrack(featured.id, 'Featured Album')}
              className="bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
            >
              {currentTrackId === featured.id && isPlaying ? 'Playing' : 'Play Album'}
            </GlassButton>
            <GlassButton
              size="md"
              material="clear"
              icon={<HugeiconsIcon icon={PlusSignIcon} size={16} strokeWidth={2} />}
              iconPosition="start"
              onClick={() => onQueueTrack(featured.id)}
            >
              Queue
            </GlassButton>
          </div>
        </div>
      </section>

      {/* Quick Picks */}
      <section aria-labelledby="quick-picks-heading" className="space-y-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="quick-picks-heading"
            className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
          >
            Quick Picks
          </h2>
          <span className="text-xs text-[var(--color-muted)] tabular-nums-mono">4 albums</span>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5">
          {quickPicks.map((track) => {
            const active = currentTrackId === track.id
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onPlayTrack(track.id, 'Quick Picks')}
                className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-[16px] border p-2.5 text-left transition-colors duration-150 ${
                  active
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent-soft)]'
                    : 'border-[var(--color-rule-soft)] bg-[var(--color-surface)] hover:bg-[var(--color-paper-2)]'
                }`}
              >
                <CoverArt
                  bg={track.cover.bg}
                  primary={track.cover.primary}
                  secondary={track.cover.secondary}
                  motif={track.cover.motif}
                  size="sm"
                  className="h-10 w-10"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`truncate text-[13px] font-semibold leading-snug ${
                      active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                    }`}
                  >
                    {track.title}
                  </p>
                  <p className="truncate text-xs leading-snug text-[var(--color-ink-2)]">
                    {track.artist}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* Recently Played */}
      <section aria-labelledby="recent-heading" className="space-y-3.5">
        <h2
          id="recent-heading"
          className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
        >
          Recently Played
        </h2>

        <div className="shelf-scroll -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-1">
          {recentTracks.map((track) => {
            const active = currentTrackId === track.id
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => onPlayTrack(track.id, 'Recently Played')}
                className="w-[136px] shrink-0 snap-start cursor-pointer text-left outline-none"
              >
                <CoverArt
                  bg={track.cover.bg}
                  primary={track.cover.primary}
                  secondary={track.cover.secondary}
                  motif={track.cover.motif}
                  size="md"
                  className={`h-[136px] w-[136px] transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                    active ? 'ring-2 ring-[var(--color-accent)] ring-offset-2 ring-offset-[var(--color-paper)]' : ''
                  }`}
                />
                <p
                  className={`mt-2.5 truncate text-sm font-semibold leading-tight ${
                    active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                  }`}
                >
                  {track.title}
                </p>
                <p className="mt-0.5 truncate text-xs text-[var(--color-ink-2)]">{track.artist}</p>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
