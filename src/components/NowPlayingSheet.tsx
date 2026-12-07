import {
  ChevronDownIcon,
  FavouriteIcon,
  MoreHorizontalIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon,
  RepeatIcon,
  RepeatOne01Icon,
  ShuffleIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
} from '@/components/liquid-glass'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu'
import type { Track } from '@/data/tracks'
import { usePlaybackSecond } from '@/lib/playback-clock'
import { formatTime } from '@/lib/player-core'
import { AudioSettingsPopover, type AudioSettings } from './AudioSettingsPopover'
import { CoverArt } from './CoverArt'

function TrackScrubber({
  duration,
  onSeek,
}: {
  duration: number
  onSeek: (time: number) => void
}) {
  const currentTime = usePlaybackSecond()
  return (
    <div>
      {/* shortcut: RangeSlider color prop forbids CSS vars; #C4430A matches --color-accent */}
      <RangeSlider
        label=""
        min={0}
        max={duration}
        step={1}
        value={currentTime}
        onChange={onSeek}
        showValue={false}
        color="#C4430A"
        size="md"
      />
      <div className="mt-1 flex items-center justify-between px-0.5 text-xs text-[var(--color-muted)] tabular-nums-mono">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  )
}

export type NowPlayingSheetProps = {
  track: Track
  sourceLabel: string
  isPlaying: boolean
  isFavorite: boolean
  shuffle: boolean
  repeat: 'off' | 'all' | 'one'
  volume: number
  audioSettings: AudioSettings
  onCollapse: () => void
  onTogglePlay: () => void
  onPrev: () => void
  onNext: () => void
  onSeek: (time: number) => void
  onToggleFavorite: () => void
  onToggleShuffle: () => void
  onCycleRepeat: () => void
  onVolumeChange: (volume: number) => void
  onAudioSettingsChange: (next: AudioSettings) => void
  onPlayNextInQueue: () => void
  onCopyTrackName: () => void
}

export function NowPlayingSheet({
  track,
  sourceLabel,
  isPlaying,
  isFavorite,
  shuffle,
  repeat,
  volume,
  audioSettings,
  onCollapse,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onToggleFavorite,
  onToggleShuffle,
  onCycleRepeat,
  onVolumeChange,
  onAudioSettingsChange,
  onPlayNextInQueue,
  onCopyTrackName,
}: NowPlayingSheetProps) {
  return (
    <section
      role="dialog"
      aria-modal="true"
      aria-label={`Now playing ${track.title}`}
      className="fixed inset-0 z-[var(--z-modal)] mx-auto flex max-w-[430px] flex-col bg-[var(--color-paper)]"
    >
      {/* Top Bar — 40px (md) height across every control */}
      <header className="flex items-center justify-between gap-2 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-2">
        <GlassButton
          size="md"
          aria-label="Collapse player"
          onClick={onCollapse}
          className="w-10 !px-0"
        >
          <HugeiconsIcon icon={ChevronDownIcon} size={18} strokeWidth={2} />
        </GlassButton>

        <span className="min-w-0 truncate text-xs font-medium text-[var(--color-muted)]">
          Playing from {sourceLabel}
        </span>

        <GlassDropdownMenu>
          <GlassDropdownMenuTrigger aria-label="Track options" className="w-10 !px-0">
            <HugeiconsIcon icon={MoreHorizontalIcon} size={18} strokeWidth={2} />
          </GlassDropdownMenuTrigger>
          <GlassDropdownMenuContent align="end">
            <GlassDropdownMenuItem onSelect={onPlayNextInQueue}>Play Next</GlassDropdownMenuItem>
            <GlassDropdownMenuItem onSelect={onToggleFavorite}>
              {isFavorite ? 'Remove Favorite' : 'Add to Favorites'}
            </GlassDropdownMenuItem>
            <GlassDropdownMenuSeparator />
            <GlassDropdownMenuItem onSelect={onCopyTrackName}>Copy Track Title</GlassDropdownMenuItem>
          </GlassDropdownMenuContent>
        </GlassDropdownMenu>
      </header>

      {/* Main Content */}
      <div className="flex min-h-0 flex-1 flex-col justify-between overflow-x-hidden overflow-y-auto px-4 sm:px-6 pt-2 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-col items-center">
          <CoverArt
            bg={track.cover.bg}
            primary={track.cover.primary}
            secondary={track.cover.secondary}
            motif={track.cover.motif}
            size="lg"
            className="aspect-square w-[min(66vw,272px)] max-h-[34dvh] shadow-[var(--shadow-cover)]"
          />
        </div>

        <div className="mt-4 sm:mt-6 flex flex-col gap-4 sm:gap-5">
          {/* Title, Artist & Favorite */}
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[24px] font-bold leading-tight tracking-[-0.025em] text-[var(--color-ink)]">
                {track.title}
              </h2>
              <p className="mt-1 truncate text-[15px] font-medium text-[var(--color-ink-2)]">
                {track.artist} — {track.album}
              </p>
            </div>
            <GlassButton
              size="md"
              material={isFavorite ? 'tinted' : 'clear'}
              aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              aria-pressed={isFavorite}
              onClick={onToggleFavorite}
              className={
                isFavorite
                  ? 'w-10 !px-0 bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                  : 'w-10 !px-0'
              }
            >
              <HugeiconsIcon icon={FavouriteIcon} size={18} strokeWidth={2} />
            </GlassButton>
          </div>

          {/* Scrubber */}
          <TrackScrubber duration={track.duration} onSeek={onSeek} />

          {/* Transport Row — uniform 48px (lg) height, >= 8px gap between glass bodies */}
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <GlassButton
              size="lg"
              material={shuffle ? 'tinted' : 'clear'}
              aria-label="Toggle shuffle"
              aria-pressed={shuffle}
              onClick={onToggleShuffle}
              className={
                shuffle
                  ? 'w-12 !px-0 bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                  : 'w-12 !px-0'
              }
            >
              <HugeiconsIcon icon={ShuffleIcon} size={18} strokeWidth={2} />
            </GlassButton>

            <GlassButtonGroup
              size="lg"
              aria-label="Playback controls"
              material="tinted"
              className="bg-[var(--color-surface)]"
            >
              <GlassButtonGroupItem aria-label="Previous track" onClick={onPrev}>
                <HugeiconsIcon icon={PreviousIcon} size={20} strokeWidth={2} />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                aria-label={isPlaying ? 'Pause' : 'Play'}
                onClick={onTogglePlay}
                className="text-[var(--color-accent)]"
              >
                <HugeiconsIcon icon={isPlaying ? PauseIcon : PlayIcon} size={22} strokeWidth={2.2} />
              </GlassButtonGroupItem>
              <GlassButtonGroupItem aria-label="Next track" onClick={onNext}>
                <HugeiconsIcon icon={NextIcon} size={20} strokeWidth={2} />
              </GlassButtonGroupItem>
            </GlassButtonGroup>

            <GlassButton
              size="lg"
              material={repeat !== 'off' ? 'tinted' : 'clear'}
              aria-label={`Repeat mode: ${repeat}`}
              aria-pressed={repeat !== 'off'}
              onClick={onCycleRepeat}
              className={
                repeat !== 'off'
                  ? 'w-12 !px-0 bg-[var(--color-accent)] text-[var(--color-accent-ink)]'
                  : 'w-12 !px-0'
              }
            >
              <HugeiconsIcon
                icon={repeat === 'one' ? RepeatOne01Icon : RepeatIcon}
                size={18}
                strokeWidth={2}
              />
            </GlassButton>
          </div>

          {/* Volume & Audio Settings */}
          <div className="flex items-center gap-3 pt-1">
            <div className="min-w-0 flex-1">
              <RangeSlider
                label=""
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={onVolumeChange}
                showValue={false}
                color="#C4430A"
                size="sm"
                startIcon="volume"
              />
            </div>
            <AudioSettingsPopover
              settings={audioSettings}
              onChange={onAudioSettingsChange}
              side="top"
              from="bottom"
              align="end"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
