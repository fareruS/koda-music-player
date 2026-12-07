import type { SynthSpec } from '@/data/tracks'

/**
 * Lightweight Web Audio synthesizer for live ambient playback without external audio URLs.
 * Lazily initializes AudioContext on explicit user interaction and cleans up cleanly.
 */
export class MusicSynthEngine {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private filter: BiquadFilterNode | null = null
  private stepTimer: number | null = null
  private stepIndex = 0
  private playing = false
  private volume = 0.72
  private monoAudio = false
  private lossless = true
  private activeSpec: SynthSpec | null = null

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return false

    if (!this.ctx) {
      this.ctx = new AudioCtor()
      this.filter = this.ctx.createBiquadFilter()
      this.filter.type = 'lowpass'
      this.filter.frequency.value = 900
      this.filter.Q.value = 0.7

      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = this.volume * 0.16
      this.masterGain.channelCount = this.monoAudio ? 1 : 2
      this.masterGain.channelCountMode = 'explicit'

      this.filter.connect(this.masterGain)
      this.masterGain.connect(this.ctx.destination)
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {})
    }
    return true
  }

  public setVolume(percent: number) {
    this.volume = Math.max(0, Math.min(1, percent / 100))
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.16, this.ctx.currentTime, 0.04)
    }
  }

  public setMonoAudio(mono: boolean) {
    this.monoAudio = mono
    if (this.masterGain) {
      this.masterGain.channelCount = mono ? 1 : 2
    }
  }

  public setLossless(lossless: boolean) {
    this.lossless = lossless
    if (this.filter && this.ctx && this.activeSpec) {
      const targetCutoff = lossless ? this.activeSpec.cutoff : Math.round(this.activeSpec.cutoff * 0.65)
      this.filter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.08)
    }
  }

  public play(spec: SynthSpec) {
    this.activeSpec = spec
    this.playing = true
    if (!this.ensureContext() || !this.ctx || !this.filter) return

    const targetCutoff = this.lossless ? spec.cutoff : Math.round(spec.cutoff * 0.65)
    this.filter.frequency.setTargetAtTime(targetCutoff, this.ctx.currentTime, 0.08)

    this.stopScheduler()
    this.triggerNote()

    const beatMs = Math.round((60 / spec.bpm) * 1000)
    this.stepTimer = window.setInterval(() => {
      if (this.playing) this.triggerNote()
    }, beatMs)
  }

  public pause() {
    this.playing = false
    this.stopScheduler()
  }

  public seek() {
    if (this.playing && this.activeSpec) {
      this.triggerNote()
    }
  }

  public destroy() {
    this.pause()
    if (this.ctx) {
      void this.ctx.close().catch(() => {})
      this.ctx = null
      this.masterGain = null
      this.filter = null
    }
  }

  private stopScheduler() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer)
      this.stepTimer = null
    }
  }

  private triggerNote() {
    if (!this.ctx || !this.filter || !this.activeSpec) return
    const now = this.ctx.currentTime
    const { chord, waveform, bpm } = this.activeSpec
    const noteFreq = chord[this.stepIndex % chord.length]
    const rootFreq = chord[0] * 0.5
    const durationSec = Math.min(1.6, (60 / bpm) * 1.4)

    this.playTone(noteFreq, waveform, now, durationSec, 0.55)
    if (this.stepIndex % 2 === 0) {
      this.playTone(rootFreq, 'sine', now, durationSec * 1.15, 0.4)
    }
    this.stepIndex = (this.stepIndex + 1) % 16
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    startTime: number,
    duration: number,
    peakGain: number,
  ) {
    if (!this.ctx || !this.filter) return
    const osc = this.ctx.createOscillator()
    const env = this.ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, startTime)

    env.gain.setValueAtTime(0.0001, startTime)
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.04)
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

    osc.connect(env)
    env.connect(this.filter)

    osc.start(startTime)
    osc.stop(startTime + duration + 0.05)
  }
}
