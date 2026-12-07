export type Mood = 'Focus' | 'Warmth' | 'Night'

export type CoverMotif =
  | 'arcs'
  | 'blocks'
  | 'vinyl'
  | 'stripes'
  | 'grid'
  | 'orbit'
  | 'steps'
  | 'split'
  | 'frame'
  | 'dots'

export type SynthSpec = {
  bpm: number
  chord: readonly number[]
  cutoff: number
  waveform: 'triangle' | 'sine'
}

export type Track = {
  id: string
  title: string
  artist: string
  album: string
  mood: Mood
  duration: number
  year: number
  cover: {
    bg: string
    primary: string
    secondary: string
    motif: CoverMotif
  }
  synth: SynthSpec
}

export type Station = {
  id: string
  title: string
  subtitle: string
  mood: Mood
  trackIds: readonly string[]
  coverBg: string
  coverAccent: string
  motif: CoverMotif
}

export const TRACKS: readonly Track[] = [
  {
    id: 'amber-overpass',
    title: 'Amber Overpass',
    artist: 'Sora Takahashi',
    album: 'Kōenji Morning',
    mood: 'Focus',
    duration: 198,
    year: 2025,
    cover: {
      bg: 'var(--color-accent)',
      primary: 'var(--color-surface)',
      secondary: 'var(--color-ink)',
      motif: 'arcs',
    },
    synth: { bpm: 96, chord: [220, 277.18, 329.63, 415.3], cutoff: 950, waveform: 'triangle' },
  },
  {
    id: 'paper-lanterns',
    title: 'Paper Lanterns',
    artist: 'Maren Lind',
    album: 'Kiln & Clay',
    mood: 'Warmth',
    duration: 224,
    year: 2025,
    cover: {
      bg: 'var(--color-paper-2)',
      primary: 'var(--color-accent)',
      secondary: 'var(--color-ink)',
      motif: 'blocks',
    },
    synth: { bpm: 84, chord: [196, 246.94, 293.66, 369.99], cutoff: 820, waveform: 'sine' },
  },
  {
    id: 'quiet-frequency',
    title: 'Quiet Frequency',
    artist: 'Tomasz Kowalski',
    album: 'Drafts in C',
    mood: 'Focus',
    duration: 182,
    year: 2024,
    cover: {
      bg: 'var(--color-complement)',
      primary: 'var(--color-surface)',
      secondary: 'var(--color-accent)',
      motif: 'vinyl',
    },
    synth: { bpm: 108, chord: [261.63, 329.63, 392.0, 493.88], cutoff: 1100, waveform: 'triangle' },
  },
  {
    id: 'saltwater-bench',
    title: 'Saltwater Bench',
    artist: 'Nadia Okafor',
    album: 'Harbour Line',
    mood: 'Warmth',
    duration: 211,
    year: 2025,
    cover: {
      bg: 'var(--color-terracotta)',
      primary: 'var(--color-surface)',
      secondary: 'var(--color-paper-2)',
      motif: 'stripes',
    },
    synth: { bpm: 92, chord: [174.61, 220.0, 261.63, 329.63], cutoff: 880, waveform: 'sine' },
  },
  {
    id: 'late-tram-home',
    title: 'Late Tram Home',
    artist: 'Kaito Mori',
    album: 'Night Service',
    mood: 'Night',
    duration: 246,
    year: 2024,
    cover: {
      bg: 'var(--color-ink)',
      primary: 'var(--color-accent)',
      secondary: 'var(--color-surface)',
      motif: 'orbit',
    },
    synth: { bpm: 78, chord: [146.83, 174.61, 220.0, 261.63], cutoff: 640, waveform: 'sine' },
  },
  {
    id: 'cedar-and-brass',
    title: 'Cedar & Brass',
    artist: 'Clara Bento',
    album: 'Atelier Sessions',
    mood: 'Warmth',
    duration: 194,
    year: 2026,
    cover: {
      bg: 'var(--color-paper-3)',
      primary: 'var(--color-terracotta)',
      secondary: 'var(--color-ink)',
      motif: 'grid',
    },
    synth: { bpm: 88, chord: [233.08, 293.66, 349.23, 440.0], cutoff: 920, waveform: 'triangle' },
  },
  {
    id: 'subway-rain',
    title: 'Subway Rain',
    artist: 'Henrik Solberg',
    album: 'Nordic Tape',
    mood: 'Night',
    duration: 230,
    year: 2025,
    cover: {
      bg: 'var(--color-ink-2)',
      primary: 'var(--color-surface)',
      secondary: 'var(--color-accent)',
      motif: 'steps',
    },
    synth: { bpm: 80, chord: [164.81, 196.0, 246.94, 293.66], cutoff: 700, waveform: 'sine' },
  },
  {
    id: 'glass-conservatory',
    title: 'Glass Conservatory',
    artist: 'Linnea Holm',
    album: 'Still Hours',
    mood: 'Focus',
    duration: 176,
    year: 2026,
    cover: {
      bg: 'var(--color-sage)',
      primary: 'var(--color-surface)',
      secondary: 'var(--color-accent)',
      motif: 'frame',
    },
    synth: { bpm: 102, chord: [246.94, 293.66, 369.99, 440.0], cutoff: 1040, waveform: 'triangle' },
  },
  {
    id: 'terracotta-noon',
    title: 'Terracotta Noon',
    artist: 'Mateo Silva',
    album: 'Patio Studies',
    mood: 'Warmth',
    duration: 205,
    year: 2025,
    cover: {
      bg: 'var(--color-accent-soft)',
      primary: 'var(--color-accent)',
      secondary: 'var(--color-ink)',
      motif: 'split',
    },
    synth: { bpm: 94, chord: [207.65, 261.63, 311.13, 392.0], cutoff: 960, waveform: 'triangle' },
  },
  {
    id: 'midnight-signal',
    title: 'Midnight Signal',
    artist: 'Amina Diallo',
    album: 'Low Orbit',
    mood: 'Night',
    duration: 258,
    year: 2026,
    cover: {
      bg: 'var(--color-complement)',
      primary: 'var(--color-accent)',
      secondary: 'var(--color-surface)',
      motif: 'dots',
    },
    synth: { bpm: 74, chord: [130.81, 164.81, 196.0, 246.94], cutoff: 600, waveform: 'sine' },
  },
]

export const STATIONS: readonly Station[] = [
  {
    id: 'morning-focus',
    title: 'Morning Focus',
    subtitle: 'Dry Rhodes tones and clean tape loops for deep reading.',
    mood: 'Focus',
    trackIds: ['amber-overpass', 'quiet-frequency', 'glass-conservatory'],
    coverBg: 'var(--color-accent)',
    coverAccent: 'var(--color-surface)',
    motif: 'arcs',
  },
  {
    id: 'warm-tape',
    title: 'Warm Tape',
    subtitle: 'Acoustic felt piano and sun-baked brass sketches.',
    mood: 'Warmth',
    trackIds: ['paper-lanterns', 'saltwater-bench', 'cedar-and-brass', 'terracotta-noon'],
    coverBg: 'var(--color-terracotta)',
    coverAccent: 'var(--color-surface)',
    motif: 'blocks',
  },
  {
    id: 'after-midnight',
    title: 'After Midnight',
    subtitle: 'Sub-heavy ambient drifts recorded after last train.',
    mood: 'Night',
    trackIds: ['late-tram-home', 'subway-rain', 'midnight-signal'],
    coverBg: 'var(--color-ink)',
    coverAccent: 'var(--color-accent)',
    motif: 'orbit',
  },
  {
    id: 'studio-cuts',
    title: 'Studio Cuts',
    subtitle: 'Uncompressed desk mixes straight from the mastering board.',
    mood: 'Focus',
    trackIds: ['cedar-and-brass', 'amber-overpass', 'terracotta-noon', 'midnight-signal'],
    coverBg: 'var(--color-complement)',
    coverAccent: 'var(--color-surface)',
    motif: 'grid',
  },
]

export const TRACK_BY_ID: Record<string, Track> = Object.fromEntries(
  TRACKS.map((track) => [track.id, track]),
)
