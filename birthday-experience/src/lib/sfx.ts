/**
 * Tiny synthesized sound effects — no audio files needed.
 *
 * Everything is generated with the Web Audio API (short oscillator /
 * filtered-noise envelopes), so there are no assets to bundle or
 * license. The context is created lazily and only resumed from real
 * user gestures (browsers block sound before any interaction); the
 * app unlocks it on the first pointer/key press.
 *
 * Sounds: soft UI pops, per-object clicks in the garden game
 * (lantern switch, mailbox clank, bench thud, leaf rustle…), a
 * found-it chime, a paper-opening shimmer, the birthday popper
 * burst, and a looping music-box "Happy Birthday" (no lyrics).
 */

type ToneOptions = {
  /** Absolute start offset in seconds from now. */
  at?: number
  duration?: number
  peak?: number
  type?: OscillatorType
  /** Glide from freqStart to freqEnd over the duration. */
  freqStart: number
  freqEnd?: number
  destination?: AudioNode
}

type NoiseOptions = {
  at?: number
  duration?: number
  peak?: number
  filterType?: BiquadFilterType
  freqStart: number
  freqEnd?: number
  q?: number
  destination?: AudioNode
}

let context: AudioContext | null = null
let master: GainNode | null = null
let noiseBuffer: AudioBuffer | null = null
let birthdayPopPlayed = false

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!context) {
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return null
    context = new AudioCtor()
    master = context.createGain()
    master.gain.value = 0.55
    master.connect(context.destination)
  }
  if (context.state === 'suspended') void context.resume()
  return context
}

/** Create/resume the audio context from a user gesture. Safe to call often. */
export function unlockAudio(): void {
  ensureContext()
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
    const data = noiseBuffer.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  return noiseBuffer
}

function tone({ at = 0, duration = 0.15, peak = 0.2, type = 'sine', freqStart, freqEnd, destination }: ToneOptions): void {
  const ctx = ensureContext()
  if (!ctx || !master) return
  const start = ctx.currentTime + at
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freqStart, start)
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), start + duration)
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(peak, start + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain).connect(destination ?? master)
  osc.start(start)
  osc.stop(start + duration + 0.05)
}

function noise({ at = 0, duration = 0.2, peak = 0.15, filterType = 'bandpass', freqStart, freqEnd, q = 0.8, destination }: NoiseOptions): void {
  const ctx = ensureContext()
  if (!ctx || !master) return
  const start = ctx.currentTime + at
  const source = ctx.createBufferSource()
  source.buffer = getNoiseBuffer(ctx)
  source.loop = true
  const filter = ctx.createBiquadFilter()
  filter.type = filterType
  filter.Q.value = q
  filter.frequency.setValueAtTime(freqStart, start)
  if (freqEnd) filter.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 20), start + duration)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0, start)
  gain.gain.linearRampToValueAtTime(peak, start + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  source.connect(filter).connect(gain).connect(destination ?? master)
  source.start(start)
  source.stop(start + duration + 0.05)
}

/** A music-box note: bright fundamental plus a quiet sparkle partial. */
function musicBoxNote(freq: number, at: number, peak = 0.16, destination?: AudioNode): void {
  tone({ at, freqStart: freq, duration: 1.3, peak, destination })
  tone({ at, freqStart: freq * 3, duration: 0.5, peak: peak * 0.25, destination })
}

/** Short soft pop for buttons. `pitch` > 1 is brighter/playfuller. */
export function playPop(pitch = 1): void {
  tone({ freqStart: 560 * pitch, freqEnd: 190 * pitch, duration: 0.1, peak: 0.16 })
  noise({ duration: 0.035, peak: 0.045, filterType: 'highpass', freqStart: 2800 })
}

/** Distinct little sounds per garden object. */
export function playObjectClick(id: string): void {
  switch (id) {
    case 'lantern':
      // Lantern switch: two dry clicks.
      noise({ duration: 0.05, peak: 0.22, freqStart: 2400, q: 1.4 })
      tone({ at: 0.01, type: 'square', freqStart: 1500, freqEnd: 900, duration: 0.05, peak: 0.06 })
      noise({ at: 0.07, duration: 0.045, peak: 0.16, freqStart: 1800, q: 1.4 })
      break
    case 'mailbox':
      // Metallic clank.
      tone({ type: 'triangle', freqStart: 320, duration: 0.18, peak: 0.2 })
      tone({ freqStart: 1180, duration: 0.09, peak: 0.08 })
      noise({ duration: 0.04, peak: 0.08, freqStart: 1800, q: 2 })
      break
    case 'bench':
      // Wooden thud.
      tone({ freqStart: 150, freqEnd: 70, duration: 0.16, peak: 0.28 })
      noise({ duration: 0.08, peak: 0.1, filterType: 'lowpass', freqStart: 500 })
      break
    case 'bush':
      // Leaf rustle.
      noise({ duration: 0.22, peak: 0.13, freqStart: 600, freqEnd: 2200, q: 0.6 })
      noise({ at: 0.09, duration: 0.16, peak: 0.08, freqStart: 1200, freqEnd: 700, q: 0.6 })
      break
    case 'flower-pot':
      playPop(0.8)
      break
    case 'sign':
      // Wooden knock.
      tone({ freqStart: 340, freqEnd: 180, duration: 0.1, peak: 0.2 })
      noise({ duration: 0.03, peak: 0.07, freqStart: 900, q: 1.5 })
      break
    case 'stone':
      // Hard stone tick.
      tone({ type: 'square', freqStart: 820, freqEnd: 500, duration: 0.06, peak: 0.1 })
      noise({ duration: 0.03, peak: 0.09, filterType: 'highpass', freqStart: 3200 })
      break
    default:
      playPop()
  }
}

/** Little rising chime when the hidden envelope is revealed. */
export function playFoundChime(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5]
  notes.forEach((freq, index) => musicBoxNote(freq, 0.12 + index * 0.09, 0.14))
}

/** Soft paper shimmer for opening the envelope. */
export function playPaperOpen(): void {
  noise({ duration: 0.32, peak: 0.1, freqStart: 800, freqEnd: 2600, q: 0.7 })
  tone({ at: 0.08, freqStart: 659.25, duration: 0.5, peak: 0.07 })
}

/**
 * Birthday popper: one big burst, a few staggered mini-pops, then
 * sparkle notes. Plays once per session — the surprise should not
 * repeat on every remount.
 */
export function playBirthdayPop(): void {
  if (birthdayPopPlayed) return
  birthdayPopPlayed = true
  noise({ duration: 0.5, peak: 0.65, filterType: 'lowpass', freqStart: 3400, freqEnd: 280 })
  tone({ freqStart: 180, freqEnd: 48, duration: 0.38, peak: 0.45 })
  const pops: readonly { at: number; pitch: number }[] = [
    { at: 0.06, pitch: 1.5 },
    { at: 0.14, pitch: 1.15 },
    { at: 0.23, pitch: 1.7 },
    { at: 0.33, pitch: 1.3 },
  ]
  for (const { at, pitch } of pops) {
    tone({ at, freqStart: 560 * pitch, freqEnd: 190 * pitch, duration: 0.09, peak: 0.14 })
    noise({ at, duration: 0.03, peak: 0.05, filterType: 'highpass', freqStart: 2800 })
  }
  const sparkles = [1046.5, 1318.5, 1568, 2093]
  sparkles.forEach((freq, index) => musicBoxNote(freq, 0.2 + index * 0.08, 0.1))
}

// --- Calm instrumental loop: music-box Happy Birthday, no lyrics ---

const midiToFreq = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/** [midi note, beats] — Happy Birthday melody in G major, gentle 3/4. */
const MELODY: readonly (readonly [number, number])[] = [
  [67, 0.75], [67, 0.25], [69, 1], [67, 1], [72, 1], [71, 2],
  [67, 0.75], [67, 0.25], [69, 1], [67, 1], [74, 1], [72, 2],
  [67, 0.75], [67, 0.25], [79, 1], [76, 1], [72, 1], [71, 1],
  [69, 2],
  [77, 0.75], [77, 0.25], [76, 1], [72, 1], [74, 1], [72, 2],
] as const

const BEAT_SECONDS = 0.46
const LOOP_PAUSE_SECONDS = 2.4

let calmPlaying = false
let calmTimer: number | null = null
let calmGain: GainNode | null = null

function scheduleMelody(destination: AudioNode): number {
  let offset = 0.05
  for (const [midi, beats] of MELODY) {
    musicBoxNote(midiToFreq(midi), offset, 0.13, destination)
    offset += beats * BEAT_SECONDS
  }
  return offset
}

/** Start the looping music-box tune (idempotent). */
export function startBirthdayCalm(): void {
  const ctx = ensureContext()
  if (!ctx || !master || calmPlaying) return
  calmPlaying = true
  calmGain = ctx.createGain()
  calmGain.gain.value = 0.9
  calmGain.connect(master)

  const loop = () => {
    if (!calmPlaying || !calmGain) return
    const duration = scheduleMelody(calmGain)
    calmTimer = window.setTimeout(loop, (duration + LOOP_PAUSE_SECONDS) * 1000)
  }
  loop()
}

/** Stop the music-box loop with a quick fade. */
export function stopBirthdayCalm(): void {
  calmPlaying = false
  if (calmTimer !== null) {
    window.clearTimeout(calmTimer)
    calmTimer = null
  }
  const ctx = context
  const gain = calmGain
  calmGain = null
  if (ctx && gain) {
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3)
    window.setTimeout(() => gain.disconnect(), 400)
  }
}
