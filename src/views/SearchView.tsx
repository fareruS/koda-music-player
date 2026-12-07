import { DiscAlbumIcon, MusicNote01Icon, Radio01Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useMemo } from 'react'
import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'
import { STATIONS, TRACKS, type Mood } from '@/data/tracks'
import type { BrowseFilter } from './BrowseView'

export type SearchViewProps = {
  onPlayTrack: (trackId: string, sourceLabel: string) => void
  onPlayStation: (stationId: string) => void
  onOpenMood: (mood: BrowseFilter) => void
}

const MOOD_TILES: readonly {
  mood: Mood
  label: string
  subtitle: string
  bg: string
}[] = [
  {
    mood: 'Focus',
    label: 'Focus',
    subtitle: 'Dry Rhodes & clean tape',
    bg: 'var(--color-accent)',
  },
  {
    mood: 'Warmth',
    label: 'Warmth',
    subtitle: 'Acoustic felt & brass',
    bg: 'var(--color-terracotta)',
  },
  {
    mood: 'Night',
    label: 'Night',
    subtitle: 'After-hours ambient',
    bg: 'var(--color-ink)',
  },
  {
    mood: 'Focus',
    label: 'Studio',
    subtitle: 'Mastering desk cuts',
    bg: 'var(--color-complement)',
  },
]

export function SearchView({ onPlayTrack, onPlayStation, onOpenMood }: SearchViewProps) {
  const layers = useMemo<GlassSearchLayer[]>(() => {
    const artistMap = new Map<string, { trackId: string; album: string }>()
    for (const track of TRACKS) {
      if (!artistMap.has(track.artist)) {
        artistMap.set(track.artist, { trackId: track.id, album: track.album })
      }
    }

    return [
      {
        value: 'tracks',
        label: 'Tracks',
        icon: <HugeiconsIcon icon={MusicNote01Icon} size={15} />,
        items: TRACKS.map((t) => ({
          value: t.id,
          label: t.title,
          description: `${t.artist} · ${t.album}`,
          keywords: [t.artist, t.album, t.mood],
        })),
      },
      {
        value: 'artists',
        label: 'Artists',
        icon: <HugeiconsIcon icon={DiscAlbumIcon} size={15} />,
        items: Array.from(artistMap.entries()).map(([artist, info]) => ({
          value: info.trackId,
          label: artist,
          description: info.album,
        })),
      },
      {
        value: 'stations',
        label: 'Stations',
        icon: <HugeiconsIcon icon={Radio01Icon} size={15} />,
        items: STATIONS.map((s) => ({
          value: s.id,
          label: s.title,
          description: s.subtitle,
          keywords: [s.mood],
        })),
      },
    ]
  }, [])

  return (
    <div className="space-y-8 px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-44">
      <header>
        <h1 className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[var(--color-ink)]">
          Search
        </h1>
        <p className="mt-1 text-sm text-[var(--color-ink-2)]">
          Tracks, artists, and curated Koda stations.
        </p>
      </header>

      <div className="relative z-20">
        <GlassSearch
          label="Search music"
          placeholder="Songs, artists, moods…"
          className="w-full"
          layers={layers}
          onAction={(item, layer) => {
            if (layer.value === 'stations') {
              onPlayStation(item.value)
            } else {
              onPlayTrack(item.value, 'Search')
            }
          }}
        />
      </div>

      <section aria-labelledby="mood-tiles-heading" className="space-y-3.5">
        <h2
          id="mood-tiles-heading"
          className="text-[19px] font-bold leading-tight tracking-[-0.02em] text-[var(--color-ink)]"
        >
          Browse by Mood
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {MOOD_TILES.map((tile) => (
            <button
              key={tile.label}
              type="button"
              onClick={() => onOpenMood(tile.mood)}
              style={{ backgroundColor: tile.bg }}
              className="flex min-h-[104px] cursor-pointer flex-col justify-between rounded-[20px] p-4 text-left text-[var(--color-accent-ink)] transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.98]"
            >
              <span className="text-lg font-bold leading-tight tracking-[-0.02em]">
                {tile.label}
              </span>
              <span className="text-xs leading-snug opacity-90">{tile.subtitle}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
