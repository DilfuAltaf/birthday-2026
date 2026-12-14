import { useCallback, useState } from 'react'
import { QUESTION_MICROCOPY, QUESTIONS, SELECT_MICROCOPY } from '../../quiz/quizData'

const EMPTY_ANSWERS: readonly (string | null)[] = QUESTIONS.map(() => null)

/**
 * All Secret Feelings Quiz state, presentation-free.
 *
 * Flow: the diary opens straight onto Q1 (there is no cover page —
 * the letter zoom hands over directly to the first question) ->
 * seven questions, one at a time (every question requires a choice
 * before moving on; to change an answer, pick another option —
 * answers are preserved when navigating back) -> the scene
 * submits automatically after Q7 and moves straight on. Continuing
 * without sending after a failed send is the only way not to share.
 * Nothing is sent from here;
 * the scene owns the submission call.
 */
export function useSecretFeelingsQuiz() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<readonly (string | null)[]>(EMPTY_ANSWERS)
  const [microcopy, setMicrocopy] = useState<string>(QUESTION_MICROCOPY[0])

  const answeredCount = answers.filter((answer) => answer !== null).length
  const isLastQuestion = questionIndex === QUESTIONS.length - 1

  const showQuestionLine = useCallback((index: number) => {
    setMicrocopy(QUESTION_MICROCOPY[index] ?? QUESTION_MICROCOPY[0])
  }, [])

  const selectAnswer = useCallback(
    (option: string) => {
      setAnswers((current) => {
        if (current[questionIndex] === option) return current
        const next = [...current]
        next[questionIndex] = option
        return next
      })
      const answered = answers.filter((answer) => answer !== null).length
      setMicrocopy(SELECT_MICROCOPY[answered % SELECT_MICROCOPY.length])
    },
    [questionIndex, answers],
  )

  /**
   * Advance within the questions. On the last question this is a
   * no-op — the scene owns NEXT there (automatic submission), since
   * what happens next depends on the submission result.
   */
  const nextQuestion = useCallback(() => {
    if (isLastQuestion) return
    setQuestionIndex(questionIndex + 1)
    showQuestionLine(questionIndex + 1)
  }, [isLastQuestion, questionIndex, showQuestionLine])

  const previousQuestion = useCallback(() => {
    if (questionIndex === 0) return
    setQuestionIndex(questionIndex - 1)
    showQuestionLine(questionIndex - 1)
  }, [questionIndex, showQuestionLine])

  return {
    questionIndex,
    answers,
    answeredCount,
    isLastQuestion,
    microcopy,
    selectAnswer,
    nextQuestion,
    previousQuestion,
  }
}
