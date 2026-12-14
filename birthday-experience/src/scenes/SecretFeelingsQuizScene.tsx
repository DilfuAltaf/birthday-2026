import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { EASE_CINEMATIC } from '../lib/motion'
import { QUESTIONS, isRequiredQuestion } from '../quiz/quizData'
import { submitQuizAnswers } from '../quiz/submission'
import { DiaryBackground } from './secret-feelings-quiz/DiaryBackground'
import { QuizQuestion } from './secret-feelings-quiz/QuizQuestion'
import { useSecretFeelingsQuiz } from './secret-feelings-quiz/useSecretFeelingsQuiz'

export type SecretFeelingsQuizSceneProps = {
  /** Move on to the birthday surprise (after a verified send). */
  onContinue: () => void
}

/**
 * Secret Feelings Quiz — entered directly from the letter zoom.
 *
 * The diary opens straight onto Q1 (no cover page): seven questions,
 * one at a time (every question requires a choice — an unanswered
 * question cannot be advanced past) -> NEXT on
 * Q7 submits automatically, exactly once, and is only reported as
 * sent when the endpoint confirms it; failures stay on Q7 with every
 * answer preserved for a retry (leaving Q7 without sending after a
 * failed send remains as the only way not to share). All roads that
 * complete the diary lead straight to the birthday surprise — there
 * is no review page and no way to skip the diary itself.
 */
export function SecretFeelingsQuizScene({ onContinue }: SecretFeelingsQuizSceneProps) {
  const {
    questionIndex,
    answers,
    isLastQuestion,
    microcopy,
    selectAnswer,
    nextQuestion,
    previousQuestion,
  } = useSecretFeelingsQuiz()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  /** Q7's NEXT: submit the finished answers, then move on when the endpoint confirms. */
  const handleFinalNext = async () => {
    if (isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)
    const result = await submitQuizAnswers(answers)
    setIsSubmitting(false)

    if (result.status === 'sent') {
      onContinue()
    } else if (result.status === 'unconfigured') {
      setSubmitError(
        'The diary’s mailbox isn’t connected yet, so nothing can be sent right now.',
      )
    } else {
      setSubmitError(result.message)
    }
  }

  const handleNext = () => {
    if (isLastQuestion) {
      void handleFinalNext()
    } else {
      nextQuestion()
    }
  }

  const announcement = `Question ${questionIndex + 1} of ${QUESTIONS.length}. ${QUESTIONS[questionIndex].text} ${microcopy}`

  return (
    <motion.main
      className="relative isolate min-h-dvh overflow-x-hidden bg-background"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
    >
      <h1 className="sr-only">Secret Feelings Quiz</h1>

      <DiaryBackground />

      {/* Light atmosphere only — the diary panel carries the scene. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-x-0 top-0 h-28 bg-[linear-gradient(to_bottom,rgb(33_26_53/0.5),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(to_top,rgb(33_26_53/0.45),transparent)]" />
        <div className="scanlines absolute inset-0 opacity-20" />
        <div className="film-grain absolute inset-0" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative z-20 flex min-h-dvh flex-col">
        <header className="container-page flex items-center justify-between gap-4 pt-5 sm:pt-8">
          <p className="font-pixel text-pixel-2xs text-soft-pink/80 uppercase">
            the little diary
          </p>

        </header>

        <section
          aria-label="Secret feelings diary quiz"
          className="relative flex flex-1 flex-col overflow-y-auto px-[var(--spacing-gutter)] py-6"
        >
          <div className="m-auto flex w-full justify-center">
            <AnimatePresence mode="wait">
              <QuizQuestion
                key={`quiz-question-${questionIndex}`}
                questionIndex={questionIndex}
                answer={answers[questionIndex]}
                microcopy={microcopy}
                isLastQuestion={isLastQuestion}
                isRequired={isRequiredQuestion(questionIndex)}
                isSubmitting={isLastQuestion && isSubmitting}
                errorMessage={isLastQuestion ? submitError : null}
                onContinueWithoutSending={
                  isLastQuestion && submitError ? onContinue : undefined
                }
                onSelect={selectAnswer}
                onBack={previousQuestion}
                onNext={handleNext}
              />
            </AnimatePresence>
          </div>
        </section>

        <footer className="container-page flex items-center justify-between gap-3 pb-5 sm:pb-7">
          <p className="type-caption text-text-subtle/80">the garden at night</p>
          <p className="font-pixel text-pixel-2xs text-text-subtle/60 uppercase">
            the little diary
          </p>
        </footer>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </motion.main>
  )
}
