import { memo } from 'react'
import { NextIcon, PauseIcon, PlayIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { GlassCard } from '@/components/liquid-glass'
import type { Track } from '@/data/tracks'
import { usePlaybackTime } from '@/lib/playback-clock'
import { CoverArt } from './CoverArt'

function MiniPlayerProgress({ duration }: { duration: number }) {
  const currentTime = usePlaybackTime()
  const progress = duration > 0 ? Math.max(0, Math.min(1, currentTime / duration)) : 0
  return (
    <div
      aria-hidden="true"
      className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-rule-soft)]"
    >
      <div
        className="h-full w-full origin-left bg-[var(--color-accent)] transition-transform duration-200 ease-[var(--ease-out)]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}

export type MiniPlayerProps = {
  track: Track
  isPlaying: boolean
  onTogglePlay: () => void
  onNext: () => void
  onExpand: () => void
}

export const MiniPlayer = memo(function MiniPlayer({
  track,
  isPlaying,
  onTogglePlay,
  onNext,
  onExpand,
}: MiniPlayerProps) {

  return (
    <div
      className="fixed inset-x-0 z-[var(--z-raised)] mx-auto max-w-[430px] px-3 pointer-events-none"
      style={{ bottom: 'calc(max(0.75rem, env(safe-area-inset-bottom)) + 70px)' }}
    >
      <div className="pointer-events-auto">
        <GlassCard
          blur={4}
          tint={0.84}
          className="w-full rounded-[22px] border border-[var(--color-rule)] px-3 pt-2.5 pb-2 shadow-[var(--shadow-dock)]"
        >
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Open player for ${track.title} by ${track.artist}`}
              className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 rounded-[12px] text-left outline-none"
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
                <p className="truncate text-sm font-semibold leading-tight text-[var(--color-ink)]">
                  {track.title}
                </p>
                <p className="truncate text-xs leading-tight text-[var(--color-ink-2)] mt-0.5">
                  {track.artist}
                </p>
              </div>
            </button>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--color-accent)] transition-colors duration-150 hover:bg-[var(--color-paper-2)] active:scale-95"
              >
                <HugeiconsIcon icon={isPlaying ? PauseIcon : PlayIcon} size={20} strokeWidth={2.2} />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next track"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-paper-2)] active:scale-95"
              >
                <HugeiconsIcon icon={NextIcon} size={19} strokeWidth={2} />
              </button>
            </div>
          </div>

          <MiniPlayerProgress duration={track.duration} />
        </GlassCard>
      </div>
    </div>
  )
})
