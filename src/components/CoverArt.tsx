import type { CoverMotif } from '@/data/tracks'

export type CoverArtProps = {
  bg: string
  primary: string
  secondary: string
  motif: CoverMotif
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Geometric Swiss/Braun-inspired flat-color HTML album cover.
 * Uses plain positioned divs (no inline SVG) so dom-snapshot paints synchronously without stalls.
 */
export function CoverArt({
  bg,
  primary,
  secondary,
  motif,
  className = '',
  size = 'md',
}: CoverArtProps) {
  const radiusClass =
    size === 'sm' ? 'rounded-[10px]' : size === 'lg' ? 'rounded-[24px]' : 'rounded-[16px]'

  return (
    <div
      aria-hidden="true"
      className={`relative shrink-0 overflow-hidden select-none border border-[var(--color-rule-soft)] ${radiusClass} ${className}`}
      style={{ backgroundColor: bg }}
    >
      {motif === 'arcs' && (
        <>
          <div
            className="absolute rounded-full"
            style={{ left: '23.33%', top: '23.33%', width: '113.33%', height: '113.33%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '48.33%', top: '48.33%', width: '63.33%', height: '63.33%', backgroundColor: bg }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '16.67%', top: '16.67%', width: '16.67%', height: '16.67%', backgroundColor: secondary }}
          />
        </>
      )}
      {motif === 'blocks' && (
        <>
          <div
            className="absolute rounded-[18%]"
            style={{ left: '11.67%', top: '11.67%', width: '45%', height: '45%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-[18%]"
            style={{ left: '43.33%', top: '43.33%', width: '45%', height: '45%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '65%', top: '18.33%', width: '16.67%', height: '16.67%', backgroundColor: primary }}
          />
        </>
      )}
      {motif === 'vinyl' && (
        <>
          <div
            className="absolute rounded-full"
            style={{ left: '13.33%', top: '13.33%', width: '73.33%', height: '73.33%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '30%', top: '30%', width: '40%', height: '40%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '43.33%', top: '43.33%', width: '13.33%', height: '13.33%', backgroundColor: bg }}
          />
        </>
      )}
      {motif === 'stripes' && (
        <>
          <div
            className="absolute rounded-full"
            style={{ left: '13.33%', top: '15%', width: '73.33%', height: '13.33%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '13.33%', top: '38.33%', width: '53.33%', height: '13.33%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '73.33%', top: '38.33%', width: '13.33%', height: '13.33%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '13.33%', top: '61.67%', width: '73.33%', height: '13.33%', backgroundColor: primary }}
          />
        </>
      )}
      {motif === 'grid' && (
        <>
          <div
            className="absolute rounded-[22%]"
            style={{ left: '15%', top: '15%', width: '31.67%', height: '31.67%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '53.33%', top: '15%', width: '31.67%', height: '31.67%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '15%', top: '53.33%', width: '31.67%', height: '31.67%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-[22%]"
            style={{ left: '53.33%', top: '53.33%', width: '31.67%', height: '31.67%', backgroundColor: primary }}
          />
        </>
      )}
      {motif === 'orbit' && (
        <>
          <div
            className="absolute rounded-full"
            style={{ left: '14.17%', top: '14.17%', width: '71.67%', height: '71.67%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '19.17%', top: '19.17%', width: '61.67%', height: '61.67%', backgroundColor: bg }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '35%', top: '35%', width: '30%', height: '30%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '71.67%', top: '25%', width: '13.33%', height: '13.33%', backgroundColor: primary }}
          />
        </>
      )}
      {motif === 'steps' && (
        <>
          <div
            className="absolute rounded-[22%]"
            style={{ left: '13.33%', top: '61.67%', width: '20%', height: '25%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-[22%]"
            style={{ left: '40%', top: '40%', width: '20%', height: '46.67%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-[22%]"
            style={{ left: '66.67%', top: '16.67%', width: '20%', height: '70%', backgroundColor: primary }}
          />
        </>
      )}
      {motif === 'split' && (
        <>
          <div
            className="absolute"
            style={{ left: '0%', top: '0%', width: '50%', height: '100%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '26.67%', top: '26.67%', width: '46.67%', height: '46.67%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '41.67%', top: '41.67%', width: '16.67%', height: '16.67%', backgroundColor: bg }}
          />
        </>
      )}
      {motif === 'frame' && (
        <>
          <div
            className="absolute rounded-[22%]"
            style={{ left: '15%', top: '15%', width: '70%', height: '70%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-[16%]"
            style={{ left: '23.33%', top: '23.33%', width: '53.33%', height: '53.33%', backgroundColor: bg }}
          />
          <div
            className="absolute rounded-[24%]"
            style={{ left: '36.67%', top: '36.67%', width: '26.67%', height: '26.67%', backgroundColor: secondary }}
          />
        </>
      )}
      {motif === 'dots' && (
        <>
          <div
            className="absolute rounded-full"
            style={{ left: '15%', top: '16.67%', width: '23.33%', height: '23.33%', backgroundColor: primary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '58.33%', top: '16.67%', width: '23.33%', height: '23.33%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '15%', top: '60%', width: '23.33%', height: '23.33%', backgroundColor: secondary }}
          />
          <div
            className="absolute rounded-full"
            style={{ left: '51.67%', top: '53.33%', width: '36.67%', height: '36.67%', backgroundColor: primary }}
          />
        </>
      )}
    </div>
  )
}
