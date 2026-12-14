import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { PixelButton, PixelPanel } from '../../components/ui'
import { cn } from '../../lib/cn'
import { transitions } from '../../lib/motion'
import { QUESTIONS } from '../../quiz/quizData'

export type QuizQuestionProps = {
  questionIndex: number
  answer: string | null
  microcopy: string
  isLastQuestion: boolean
  /** Every question: Next stays disabled until an answer is picked. */
  isRequired: boolean
  /** True while the automatic submission after Q7 is in flight. */
  isSubmitting?: boolean
  /** Small failure note shown on Q7 after a rejected/interrupted send. */
  errorMessage?: string | null
  /** Escape hatch shown with the error: proceed without sending. */
  onContinueWithoutSending?: () => void
  onSelect: (option: string) => void
  onBack: () => void
  onNext: () => void
}

/**
 * One diary question at a time. Options are native radio inputs styled
 * as pixel rows, so arrow-key navigation, tap targets and the selected
 * state (dot + check + tint, never colour alone) all come from real
 * form semantics.
 */
export function QuizQuestion({
  questionIndex,
  answer,
  microcopy,
  isLastQuestion,
  isRequired,
  isSubmitting = false,
  errorMessage = null,
  onContinueWithoutSending,
  onSelect,
  onBack,
  onNext,
}: QuizQuestionProps) {
  const question = QUESTIONS[questionIndex]
  const headingRef = useRef<HTMLHeadingElement>(null)
  const total = QUESTIONS.length
  const canProceed = (!isRequired || answer !== null) && !isSubmitting
  const nextLabel = isSubmitting
    ? 'Sending…'
    : isLastQuestion
      ? 'Next'
      : 'Next question'

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [questionIndex])

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={transitions.enter}
      className="w-full max-w-xl"
    >
      <PixelPanel tone="cream">
        <div className="flex items-center justify-between gap-3">
          <p className="font-pixel text-pixel-2xs text-dark-burgundy/60 uppercase">
            question {questionIndex + 1} of {total}
          </p>
          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={questionIndex + 1}
            aria-label={`Question ${questionIndex + 1} of ${total}`}
            className="flex items-center gap-1.5"
          >
            {QUESTIONS.map((candidate, index) => (
              <span
                key={candidate.id}
                aria-hidden="true"
                className={cn(
                  'size-2.5 border transition-colors duration-300',
                  index <= questionIndex
                    ? 'border-dark-burgundy bg-primary'
                    : 'border-dark-burgundy/40 bg-transparent',
                )}
              />
            ))}
          </div>
        </div>

        <h2
          ref={headingRef}
          tabIndex={-1}
          className="type-display-sm mt-4 text-dark-burgundy focus:outline-none"
          style={{ fontSize: 'clamp(1.4rem, 4.5vw, 2rem)' }}
        >
          {question.text}
        </h2>

        <p aria-live="polite" className="type-body-sm mt-2 text-dark-burgundy/65 italic">
          {microcopy}
        </p>

        <fieldset className="mt-5">
          <legend className="sr-only">{question.text}</legend>
          <div className="flex flex-col gap-2.5">
            {question.options.map((option) => {
              const selected = answer === option
              return (
                <label key={option} className="block cursor-pointer">
                  <input
                    type="radio"
                    name={`quiz-${question.id}`}
                    value={option}
                    checked={selected}
                    onChange={() => onSelect(option)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'flex min-h-12 items-center gap-3 border-2 px-3.5 py-3 transition-colors duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-focus peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-accent peer-focus-visible:outline-none',
                      selected
                        ? 'border-dark-burgundy bg-primary/25 text-dark-burgundy shadow-pixel-sm'
                        : 'border-dark-burgundy/35 bg-warm-white/60 text-dark-burgundy/85 hover:border-dark-burgundy/60 hover:bg-primary/10',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'flex size-4 shrink-0 items-center justify-center border-2 transition-colors duration-150',
                        selected
                          ? 'border-dark-burgundy bg-dark-burgundy text-cream'
                          : 'border-dark-burgundy/50 bg-transparent text-transparent',
                      )}
                    >
                      <Check className="size-3" strokeWidth={3.5} />
                    </span>
                    <span className="type-body-sm font-medium">{option}</span>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        {errorMessage ? (
          <div
            role="alert"
            className="mt-5 border-2 border-dark-burgundy/40 bg-primary/15 px-3.5 py-3"
          >
            <p className="type-body-sm text-dark-burgundy">
              {errorMessage} Your answers are still right here — press Next to try again.
            </p>
            {onContinueWithoutSending ? (
              <button
                type="button"
                onClick={onContinueWithoutSending}
                className="type-body-sm mt-1.5 font-pixel text-pixel-2xs text-primary uppercase underline decoration-primary/40 underline-offset-4 transition-colors duration-150 hover:text-dark-burgundy focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-accent focus-visible:outline-none"
              >
                Continue without sending
              </button>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          {questionIndex > 0 ? (
            <button
              type="button"
              onClick={onBack}
              disabled={isSubmitting}
              className="inline-flex min-h-12 items-center justify-center gap-2 px-4 py-3 font-pixel text-pixel-xs text-primary uppercase underline decoration-primary/40 underline-offset-4 transition-colors duration-150 hover:text-dark-burgundy focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-accent focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 sm:order-1"
            >
              <ArrowLeft aria-hidden="true" className="size-4 shrink-0" />
              Back
            </button>
          ) : null}

          <PixelButton
            size="md"
            onClick={onNext}
            disabled={!canProceed}
            aria-busy={isSubmitting}
            aria-describedby={canProceed ? undefined : 'quiz-required-hint'}
            className="min-h-12 w-full sm:order-3 sm:ml-auto sm:w-auto"
          >
            {nextLabel}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </PixelButton>
          {isRequired && answer === null ? (
            <p id="quiz-required-hint" className="type-caption text-dark-burgundy/60 italic sm:order-4 sm:w-full">
              Pick an answer to turn the page.
            </p>
          ) : null}
        </div>
      </PixelPanel>
    </motion.div>
  )
}
