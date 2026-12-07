import { Cancel01Icon, FavouriteIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import type { AudioSettings } from '@/components/AudioSettingsPopover'
import { CoverArt } from '@/components/CoverArt'
import { TRACK_BY_ID } from '@/data/tracks'
import { formatTime } from '@/lib/player-core'

export type LibraryViewProps = {
  favorites: readonly string[]
  queue: readonly string[]
  currentTrackId: string
  audioSettings: AudioSettings
  onAudioSettingsChange: (next: AudioSettings) => void
  onPlayTrack: (trackId: string, sourceLabel: string) => void
  onToggleFavorite: (trackId: string) => void
  onRemoveFromQueue: (trackId: string) => void
}

export function LibraryView({
  favorites,
  queue,
  currentTrackId,
  audioSettings,
  onAudioSettingsChange,
  onPlayTrack,
  onToggleFavorite,
  onRemoveFromQueue,
}: LibraryViewProps) {
  const favoriteTracks = favorites.map((id) => TRACK_BY_ID[id]).filter(Boolean)
  const queueTracks = queue.map((id) => TRACK_BY_ID[id]).filter(Boolean)

  return (
    <div className="space-y-8 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-44">
      <header>
        <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)]">
          Library
        </h1>
        <p className="mt-1 text-sm text-[var(--color-ink-2)]">
          Saved tracks, active queue, and playback preferences.
        </p>
      </header>

      {/* Favorites */}
      <section aria-labelledby="favorites-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="favorites-heading"
            className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
          >
            Favorites
          </h2>
          <span className="text-xs text-[var(--color-muted)] tabular-nums-mono">
            {favoriteTracks.length} saved
          </span>
        </div>

        {favoriteTracks.length === 0 ? (
          <div className="rounded-[20px] border border-[var(--color-rule-soft)] bg-[var(--color-surface)] px-4 py-6 text-center">
            <p className="text-sm font-medium text-[var(--color-ink-2)]">
              No saved tracks yet. Tap the heart on any track to keep it here.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[var(--color-rule-soft)] rounded-[20px] border border-[var(--color-rule-soft)] bg-[var(--color-surface)] px-3">
            {favoriteTracks.map((track) => {
              const active = track.id === currentTrackId
              return (
                <li key={track.id} className="flex min-h-[60px] items-center gap-3 py-2">
                  <button
                    type="button"
                    onClick={() => onPlayTrack(track.id, 'Favorites')}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left outline-none"
                  >
                    <CoverArt
                      bg={track.cover.bg}
                      primary={track.cover.primary}
                      secondary={track.cover.secondary}
                      motif={track.cover.motif}
                      size="sm"
                      className="h-11 w-11"
                    />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-semibold ${
                          active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                        }`}
                      >
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-[var(--color-ink-2)]">{track.artist}</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${track.title} from favorites`}
                    onClick={() => onToggleFavorite(track.id)}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-accent)] hover:bg-[var(--color-paper-2)]"
                  >
                    <HugeiconsIcon icon={FavouriteIcon} size={18} strokeWidth={2.1} />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* Up Next Queue */}
      <section aria-labelledby="queue-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="queue-heading"
            className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
          >
            Up Next
          </h2>
          <span className="text-xs text-[var(--color-muted)] tabular-nums-mono">
            {queueTracks.length} in queue
          </span>
        </div>

        <ul className="divide-y divide-[var(--color-rule-soft)] rounded-[20px] border border-[var(--color-rule-soft)] bg-[var(--color-surface)] px-3">
          {queueTracks.map((track) => {
            const active = track.id === currentTrackId
            return (
              <li key={track.id} className="flex min-h-[60px] items-center gap-3 py-2">
                <button
                  type="button"
                  onClick={() => onPlayTrack(track.id, 'Up Next')}
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left outline-none"
                >
                  <CoverArt
                    bg={track.cover.bg}
                    primary={track.cover.primary}
                    secondary={track.cover.secondary}
                    motif={track.cover.motif}
                    size="sm"
                    className="h-11 w-11"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-sm font-semibold ${
                        active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="truncate text-xs text-[var(--color-ink-2)]">
                      {track.artist} ·{' '}
                      <span className="tabular-nums-mono text-[var(--color-muted)]">
                        {formatTime(track.duration)}
                      </span>
                    </p>
                  </div>
                </button>
                {queueTracks.length > 1 && (
                  <button
                    type="button"
                    aria-label={`Remove ${track.title} from queue`}
                    onClick={() => onRemoveFromQueue(track.id)}
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-muted)] hover:bg-[var(--color-paper-2)] hover:text-[var(--color-ink)]"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={17} strokeWidth={2} />
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      {/* Playback Preferences */}
      <section aria-labelledby="prefs-heading" className="space-y-3">
        <h2
          id="prefs-heading"
          className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
        >
          Audio Preferences
        </h2>

        <div className="divide-y divide-[var(--color-rule-soft)] rounded-[20px] border border-[var(--color-rule-soft)] bg-[var(--color-surface)] px-4">
          {/* shortcut: Switch color prop forbids CSS vars; #C4430A matches --color-accent */}
          <div className="py-3.5 [&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="md"
              label="Lossless Audio"
              description="Full harmonic filter bandwidth"
              labelSide="left"
              color="#C4430A"
              checked={audioSettings.lossless}
              onChange={(lossless) => onAudioSettingsChange({ ...audioSettings, lossless })}
            />
          </div>
          <div className="py-3.5 [&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="md"
              label="Crossfade 4s"
              description="Smooth track transitions"
              labelSide="left"
              color="#C4430A"
              checked={audioSettings.crossfade}
              onChange={(crossfade) => onAudioSettingsChange({ ...audioSettings, crossfade })}
            />
          </div>
          <div className="py-3.5 [&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="md"
              label="Mono Output"
              description="Combine stereo channels"
              labelSide="left"
              color="#C4430A"
              checked={audioSettings.monoAudio}
              onChange={(monoAudio) => onAudioSettingsChange({ ...audioSettings, monoAudio })}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
