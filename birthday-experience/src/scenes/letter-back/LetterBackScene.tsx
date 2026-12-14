import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Flower2, PenLine } from 'lucide-react'
import { PixelButton } from '../../components/ui'
import { EASE_CINEMATIC } from '../../lib/motion'
import { PixelDecoration } from '../birthday/PixelDecorations'
import {
  LETTER_QUESTIONS,
  formatLetterDate,
  generateLetterPdf,
  type LetterAnswers,
} from './letterPdf'

type Step = 'intro' | 'writing' | 'preview'

const EMPTY_ANSWERS: LetterAnswers = {
  thoughts: '',
  favorite: '',
  feelings: '',
  anything: '',
}

const PARTICLES = [
  { left: '10%', top: '16%', size: 3, duration: 6.2, delay: 0.4, tone: 'bg-soft-pink' },
  { left: '20%', top: '62%', size: 2, duration: 7.4, delay: 1.6, tone: 'bg-cream' },
  { left: '82%', top: '24%', size: 3, duration: 5.6, delay: 0.9, tone: 'bg-dusty-pink' },
  { left: '68%', top: '72%', size: 2, duration: 6.8, delay: 2.2, tone: 'bg-cream' },
  { left: '90%', top: '48%', size: 2, duration: 5.9, delay: 1.2, tone: 'bg-soft-pink' },
] as const

/** Where Marusya is asked to send the downloaded PDF after downloading it. */
const INSTAGRAM_HANDLE = 'dlfthya._'
const INSTAGRAM_URL = 'https://www.instagram.com/dlfthya._/'
const WHATSAPP_DISPLAY_NUMBER = '085780617085'
const WHATSAPP_URL = `https://wa.me/6285780617085?text=${encodeURIComponent(
  "Hi Dilfu! I'm sending you the letter PDF I made in the birthday world. Here it is — I'd love for you to read it.",
)}`

/**
 * Epilogue — "A Letter Back to Me".
 *
 * Marusya writes a few answers about her visit (at least one answer
 * is required before she can continue), reviews the resulting letter
 * on cream stationery, then downloads the PDF to her own device.
 * After the download a notice asks her to send that PDF herself to
 * Dilfu on Instagram or WhatsApp. Nothing is uploaded or sent by the
 * site — no Google Sheets, no Apps Script.
 */
export function LetterBackScene() {
  const [step, setStep] = useState<Step>('intro')
  const [answers, setAnswers] = useState<LetterAnswers>(EMPTY_ANSWERS)
  const [generating, setGenerating] = useState(false)
  const [showSendNotice, setShowSendNotice] = useState(false)

  const today = useMemo(() => new Date(), [])
  const dateLabel = formatLetterDate(today)
  // Preview shows her words exactly as written; the PDF sanitizes
  // only the characters its built-in fonts cannot represent.
  const entries = useMemo(
    () =>
      LETTER_QUESTIONS.filter((q) => answers[q.key].trim().length > 0).map((q) => ({
        label: q.label,
        text: answers[q.key].trim(),
      })),
    [answers],
  )

  /** An all-empty letter cannot be continued/submitted. */
  const hasAnyAnswer = entries.length > 0

  const handleDownload = async () => {
    if (generating || !hasAnyAnswer) return
    setGenerating(true)
    try {
      await generateLetterPdf(answers, today)
      // Only after the PDF actually downloaded: ask her to send it.
      setShowSendNotice(true)
    } catch {
      // Generation is local and simple; if it ever fails, the preview
      // stays on screen so nothing is lost.
    } finally {
      setGenerating(false)
    }
  }

  return (
    <motion.main
      className="relative isolate flex min-h-dvh flex-col overflow-x-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
    >
      <h1 className="sr-only">A Letter Back to Me</h1>

      {/* Atmosphere: warm centre glow, drifting pixel particles, vignette. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgb(184_111_131/0.22),transparent_62%),linear-gradient(180deg,var(--color-dark-purple)_0%,var(--color-deep-burgundy)_75%,var(--color-dark-burgundy)_100%)]"
      />
      {PARTICLES.map((particle, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`animate-float absolute ${particle.tone}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animationDuration: `${particle.duration}s`,
            animationDelay: `-${particle.delay}s`,
          }}
        />
      ))}
      <div aria-hidden="true" className="vignette pointer-events-none absolute inset-0" />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <header className="container-page flex items-center justify-between gap-4 pt-5 sm:pt-8">
          <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
            a letter back to me
          </p>
        </header>

        {step === 'intro' ? (
          <div className="container-page flex flex-1 items-center justify-center px-[var(--spacing-gutter)] py-12 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
              className="flex w-full max-w-2xl flex-col items-center text-center"
            >
              <PixelDecoration kind="heart" className="h-5 w-5 text-primary" />
              <p className="type-display-sm mt-6 max-w-xl text-cream">
                Before you leave this little world, there&rsquo;s one last
                thing I&rsquo;d love to ask you.
              </p>
              <p className="type-body mt-4 max-w-md text-text-muted">
                It will only take a moment — just write at least one answer
                before continuing.
              </p>
              <PixelButton
                size="lg"
                onClick={() => setStep('writing')}
                className="mt-8 w-full sm:w-auto"
              >
                <PenLine aria-hidden="true" className="size-4 shrink-0" />
                Write Me a Letter
              </PixelButton>
            </motion.div>
          </div>
        ) : null}

        {step === 'writing' ? (
          <div className="container-page mx-auto w-full max-w-2xl px-[var(--spacing-gutter)] py-10 sm:py-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            >
              <h2 className="type-display-sm text-center text-cream">
                A letter, <em className="text-secondary italic">from you.</em>
              </h2>
              <p className="type-body mt-3 text-center text-text-muted">
                There are no wrong answers — write as much or as little as
                you like, but fill at least one answer to continue.
              </p>

              <div className="mt-8 border-2 border-dark-burgundy/40 bg-cream px-5 py-6 shadow-panel sm:px-8 sm:py-8">
                <div className="space-y-7">
                  {LETTER_QUESTIONS.map((question) => (
                    <div key={question.key}>
                      <label
                        htmlFor={`letter-${question.key}`}
                        className="type-body-lg font-display text-xl text-dark-burgundy"
                      >
                        {question.label}
                      </label>
                      <textarea
                        id={`letter-${question.key}`}
                        value={answers[question.key]}
                        onChange={(event) =>
                          setAnswers((current) => ({
                            ...current,
                            [question.key]: event.target.value,
                          }))
                        }
                        rows={3}
                        placeholder="Write here, if you'd like…"
                        className="mt-2 min-h-24 w-full resize-y border-2 border-dark-burgundy/30 bg-warm-white px-3 py-2.5 text-[1.05rem] leading-relaxed text-dark-burgundy placeholder:text-dark-burgundy/35 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                <PixelButton
                  size="md"
                  onClick={() => setStep('preview')}
                  disabled={!hasAnyAnswer}
                  aria-describedby={hasAnyAnswer ? undefined : 'letter-required-hint'}
                  className="min-h-12 w-full sm:w-auto"
                >
                  Continue to Letter Preview
                </PixelButton>
              </div>
              {!hasAnyAnswer ? (
                <p
                  id="letter-required-hint"
                  className="type-caption mt-3 text-center text-text-subtle italic"
                >
                  Write at least one answer to continue.
                </p>
              ) : null}
            </motion.div>
          </div>
        ) : null}

        {step === 'preview' ? (
          <div className="container-page mx-auto w-full max-w-2xl px-[var(--spacing-gutter)] py-10 sm:py-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
                  your letter, ready to keep
                </p>
                <PixelButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setStep('writing')
                    setShowSendNotice(false)
                  }}
                  className="min-h-11 shrink-0"
                >
                  <ArrowLeft aria-hidden="true" className="size-3.5 shrink-0" />
                  Edit my answers
                </PixelButton>
              </div>

              {/* The letter itself — cream stationery, double burgundy frame. */}
              <article className="relative mt-5 border-2 border-dark-burgundy/40 bg-cream px-6 py-8 shadow-panel sm:px-10 sm:py-10">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-primary/50"
                />
                <div className="relative text-dark-burgundy">
                  <div className="flex flex-col items-center">
                    <PixelDecoration kind="heart" className="h-4 w-5 text-primary" />
                  </div>
                  <p className="mt-3 text-right font-pixel text-pixel-2xs text-dark-burgundy/60 uppercase">
                    {dateLabel}
                  </p>
                  <p className="mt-2 font-display text-2xl text-[#6e344e] italic sm:text-3xl">
                    Dear Dilfu,
                  </p>
                  <p className="type-body-lg mt-3 text-dark-burgundy/80">
                    A few little answers from my visit to the little world
                    you made.
                  </p>

                  {entries.length > 0 ? (
                    <div className="mt-7 space-y-6">
                      {entries.map((entry) => (
                        <div key={entry.label}>
                          <p className="font-display text-xl text-[#8e4a63] italic">
                            {entry.label}
                          </p>
                          <p className="mt-1.5 text-[1.05rem] leading-relaxed break-words whitespace-pre-wrap text-[#3b1e2c]">
                            {entry.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <p className="mt-8 text-right font-display text-xl text-[#6e344e] italic">
                    &mdash; Marusya
                  </p>
                </div>
              </article>

              <p className="type-body mx-auto mt-8 max-w-xl text-center text-text-muted">
                Your letter is created right here on your device and
                downloaded as a PDF. It isn&rsquo;t sent to Google Sheets
                or anywhere else — it only reaches Dilfu if you choose to
                send it yourself.
              </p>

              <p className="type-lede mt-6 text-center font-display text-cream italic">
                Download your letter below, then send that PDF to Dilfu.
                He&rsquo;d love to read what you think.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3">
                <PixelButton
                  size="md"
                  onClick={handleDownload}
                  disabled={generating || !hasAnyAnswer}
                  className="min-h-12 w-full sm:w-auto"
                >
                  <Download aria-hidden="true" className="size-4 shrink-0" />
                  {generating ? 'Preparing your letter…' : 'Download PDF'}
                </PixelButton>
              </div>

              {showSendNotice ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mx-auto mt-6 w-full max-w-xl border-2 border-primary/60 bg-cream px-5 py-4 text-center shadow-panel"
                >
                  <p className="type-body-sm font-bold text-dark-burgundy">
                    Your letter has been downloaded!
                  </p>
                  <p className="type-body-sm mt-2 text-dark-burgundy/80">
                    Now please send that PDF to Dilfu — on Instagram{' '}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-pixel text-pixel-2xs text-primary uppercase underline decoration-primary/40 underline-offset-4 transition-colors duration-150 hover:text-dark-burgundy focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-accent focus-visible:outline-none"
                    >
                      @{INSTAGRAM_HANDLE}
                    </a>{' '}
                    or on WhatsApp{' '}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-pixel text-pixel-2xs text-primary uppercase underline decoration-primary/40 underline-offset-4 transition-colors duration-150 hover:text-dark-burgundy focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-accent focus-visible:outline-none"
                    >
                      {WHATSAPP_DISPLAY_NUMBER} (Dilfu A)
                    </a>
                    . Thank you!
                  </p>
                </div>
              ) : null}

              <p className="type-caption mt-6 flex items-center justify-center gap-2 text-center text-text-subtle">
                <Flower2 aria-hidden="true" className="size-3.5 shrink-0 text-primary/70" />
                Made to be kept — thank you for visiting this little world.
              </p>
            </motion.div>
          </div>
        ) : null}

        <footer className="container-page relative pb-6 sm:pb-8">
          <p className="type-caption text-text-subtle">with love, always</p>
        </footer>
      </div>
    </motion.main>
  )
}
