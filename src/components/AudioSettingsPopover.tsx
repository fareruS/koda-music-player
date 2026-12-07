import { SlidersHorizontalIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from '@/components/liquid-glass/glass-popover'

export type AudioSettings = {
  lossless: boolean
  crossfade: boolean
  monoAudio: boolean
}

export type AudioSettingsPopoverProps = {
  settings: AudioSettings
  onChange: (next: AudioSettings) => void
  side?: 'top' | 'bottom'
  from?: 'top' | 'bottom'
  align?: 'start' | 'center' | 'end'
}

export function AudioSettingsPopover({
  settings,
  onChange,
  side = 'bottom',
  from = 'top',
  align = 'end',
}: AudioSettingsPopoverProps) {
  return (
    <GlassPopover from={from}>
      <GlassPopoverTrigger aria-label="Audio settings" className="w-12 !px-0">
        <HugeiconsIcon icon={SlidersHorizontalIcon} size={18} strokeWidth={2} />
      </GlassPopoverTrigger>
      <GlassPopoverContent over="edge" side={side} align={align} className="w-[272px] p-4">
        <GlassPopoverTitle className="text-[15px] font-semibold text-[var(--color-ink)]">
          Audio Output
        </GlassPopoverTitle>
        <GlassPopoverDescription className="mt-0.5 text-xs text-[var(--color-muted)]">
          Tune local synth fidelity and stage.
        </GlassPopoverDescription>

        <div className="mt-4 flex flex-col gap-3">
          {/* shortcut: Switch color prop forbids CSS vars; #C4430A matches --color-accent */}
          <div className="[&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="sm"
              label="Lossless Filter"
              labelSide="left"
              color="#C4430A"
              checked={settings.lossless}
              onChange={(lossless) => onChange({ ...settings, lossless })}
            />
          </div>
          <div className="[&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="sm"
              label="Crossfade 4s"
              labelSide="left"
              color="#C4430A"
              checked={settings.crossfade}
              onChange={(crossfade) => onChange({ ...settings, crossfade })}
            />
          </div>
          <div className="[&>div]:flex [&>div]:w-full [&>div]:justify-between">
            <Switch
              size="sm"
              label="Mono Output"
              labelSide="left"
              color="#C4430A"
              checked={settings.monoAudio}
              onChange={(monoAudio) => onChange({ ...settings, monoAudio })}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <GlassPopoverClose variant="solid">Done</GlassPopoverClose>
        </div>
      </GlassPopoverContent>
    </GlassPopover>
  )
}
