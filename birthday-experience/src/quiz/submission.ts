import { QUESTIONS } from './quizData'

/**
 * Secret Feelings Quiz submission service.
 *
 * Answers are POSTed as JSON to a Google Apps Script Web App
 * (see `google-apps-script/` in the repo root for the endpoint code
 * and deployment steps). The endpoint URL comes from the
 * `VITE_GOOGLE_SCRIPT_URL` environment variable when set, falling
 * back to the deployed endpoint below — production builds (e.g.
 * Vercel building from git) never see the gitignored `.env.local`,
 * so without the fallback they would submit nowhere. The macro URL
 * is a public endpoint identifier (it ships in the JS bundle
 * either way), not a credential; no spreadsheet details live here.
 *
 * The result is honest by construction: `sent` only when the endpoint
 * accepted the submission, `unconfigured` when no URL is set (nothing
 * was sent), and `failed` on any network/endpoint error (answers stay
 * in the visitor's hands for a retry).
 */

export type QuizAnswerPayload = {
  questionId: string
  question: string
  /** The exact option text chosen, or null when skipped. */
  answer: string | null
}

export type QuizSubmissionPayload = {
  submissionId: string
  submittedAt: string
  source: 'secret-feelings-quiz'
  answers: QuizAnswerPayload[]
}

export type QuizSubmissionResult =
  | { status: 'sent' }
  | { status: 'unconfigured' }
  | { status: 'failed'; message: string }

/** Deployed Apps Script endpoint; `VITE_GOOGLE_SCRIPT_URL` overrides it when set. */
const DEFAULT_GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycby1aQJO2F1_qSd_gRiZLD4e60oXYcgbUsz25RH4rpDM0OTlaiQhq7OxEIdGeYc6XFphlQ/exec'

function createSubmissionId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `quiz-${Date.now()}-${Math.floor(Math.random() * 1_000_000_000)}`
}

export function buildSubmissionPayload(
  answers: readonly (string | null)[],
): QuizSubmissionPayload {
  return {
    submissionId: createSubmissionId(),
    submittedAt: new Date().toISOString(),
    source: 'secret-feelings-quiz',
    answers: QUESTIONS.map((question, index) => ({
      questionId: question.id,
      question: question.text,
      answer: answers[index] ?? null,
    })),
  }
}

export async function submitQuizAnswers(
  answers: readonly (string | null)[],
): Promise<QuizSubmissionResult> {
  const url = import.meta.env.VITE_GOOGLE_SCRIPT_URL?.trim() || DEFAULT_GOOGLE_SCRIPT_URL
  if (!url) {
    return { status: 'unconfigured' }
  }

  const payload = buildSubmissionPayload(answers)

  try {
    // text/plain avoids a CORS preflight against the Apps Script
    // endpoint; the script reads the raw JSON body either way.
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      return {
        status: 'failed',
        message: 'The diary’s mailbox could not be reached just now.',
      }
    }

    const data: unknown = await response.json().catch(() => null)
    if (
      data !== null &&
      typeof data === 'object' &&
      'ok' in data &&
      (data as { ok: unknown }).ok === false
    ) {
      return {
        status: 'failed',
        message: 'The diary’s mailbox refused the letter. Please try again.',
      }
    }

    return { status: 'sent' }
  } catch {
    return {
      status: 'failed',
      message: 'Something interrupted the sending. Your answers are still here — please try again.',
    }
  }
}
