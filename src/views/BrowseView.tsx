import { PlayIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassBadge, GlassButton, GlassTabs } from '@/components/liquid-glass'
import { CoverArt } from '@/components/CoverArt'
import { STATIONS, TRACKS, type Mood } from '@/data/tracks'
import { formatTime } from '@/lib/player-core'

export type BrowseFilter = 'All' | Mood

export type BrowseViewProps = {
  filter: BrowseFilter
  onFilterChange: (next: BrowseFilter) => void
  currentTrackId: string
  isPlaying: boolean
  onPlayTrack: (trackId: string, sourceLabel: string) => void
  onPlayStation: (stationId: string) => void
}

const FILTER_OPTIONS: readonly { value: BrowseFilter; label: string }[] = [
  { value: 'All', label: 'All' },
  { value: 'Focus', label: 'Focus' },
  { value: 'Warmth', label: 'Warmth' },
  { value: 'Night', label: 'Night' },
]

export function BrowseView({
  filter,
  onFilterChange,
  currentTrackId,
  isPlaying,
  onPlayTrack,
  onPlayStation,
}: BrowseViewProps) {
  const activeStation =
    STATIONS.find((s) => filter === 'All' || s.mood === filter) ?? STATIONS[0]

  const filteredTracks =
    filter === 'All' ? TRACKS : TRACKS.filter((track) => track.mood === filter)

  return (
    <div className="space-y-7 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-44">
      <header>
        <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)]">
          Browse
        </h1>
        <p className="mt-1 text-sm text-[var(--color-ink-2)]">
          Curated rooms and catalog sessions by mood.
        </p>
      </header>

      <div className="flex">
        <GlassTabs
          aria-label="Filter catalog by mood"
          value={filter}
          onValueChange={onFilterChange}
          size="md"
          highlightClassName="bg-[var(--color-surface)]"
          options={FILTER_OPTIONS}
        />
      </div>

      {/* Featured Station */}
      <section aria-labelledby="station-heading">
        <div className="rounded-[24px] border border-[var(--color-rule-soft)] bg-[var(--color-paper-2)] p-5">
          <div className="flex items-center gap-3.5">
            <CoverArt
              bg={activeStation.coverBg}
              primary={activeStation.coverAccent}
              secondary="var(--color-ink)"
              motif={activeStation.motif}
              size="md"
              className="h-16 w-16"
            />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[var(--color-muted)]">
                Koda Radio · {activeStation.mood}
              </p>
              <h2
                id="station-heading"
                className="mt-0.5 truncate text-[20px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
              >
                {activeStation.title}
              </h2>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-2)]">
            {activeStation.subtitle}
          </p>

          <div className="mt-4 flex items-center justify-between gap-3">
            <GlassButton
              size="md"
              material="tinted"
              icon={<HugeiconsIcon icon={PlayIcon} size={16} strokeWidth={2.2} />}
              iconPosition="start"
              onClick={() => onPlayStation(activeStation.id)}
              className="bg-[var(--color-accent)] text-[var(--color-accent-ink)]"
            >
              Tune In
            </GlassButton>
            <GlassBadge className="shrink-0 bg-[var(--color-accent)] text-[var(--color-accent-ink)]">
              Live
            </GlassBadge>
          </div>
        </div>
      </section>

      {/* Catalog List */}
      <section aria-labelledby="catalog-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2
            id="catalog-heading"
            className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
          >
            {filter === 'All' ? 'All Tracks' : `${filter} Sessions`}
          </h2>
          <span className="text-xs text-[var(--color-muted)] tabular-nums-mono">
            {filteredTracks.length} tracks
          </span>
        </div>

        <ul className="divide-y divide-[var(--color-rule-soft)] rounded-[20px] border border-[var(--color-rule-soft)] bg-[var(--color-surface)] px-3">
          {filteredTracks.map((track) => {
            const active = currentTrackId === track.id
            return (
              <li key={track.id}>
                <button
                  type="button"
                  onClick={() => onPlayTrack(track.id, `${filter} Catalog`)}
                  className="flex min-h-[64px] w-full cursor-pointer items-center gap-3 py-2.5 text-left outline-none"
                >
                  <CoverArt
                    bg={track.cover.bg}
                    primary={track.cover.primary}
                    secondary={track.cover.secondary}
                    motif={track.cover.motif}
                    size="sm"
                    className="h-12 w-12"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`truncate text-[15px] font-semibold leading-snug ${
                        active ? 'text-[var(--color-accent)]' : 'text-[var(--color-ink)]'
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="truncate text-xs leading-snug text-[var(--color-ink-2)]">
                      {track.artist} · {track.album}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="text-xs text-[var(--color-muted)] tabular-nums-mono">
                      {active && isPlaying ? 'Playing' : formatTime(track.duration)}
                    </span>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
