/**
 * Secret Feelings Quiz — question data.
 *
 * Seven questions, asked one at a time. Every question requires a
 * choice before moving on — Next stays disabled on an unanswered
 * question. To change an answer, simply pick a different option;
 * there is no clear-answer/unpick step. Nothing here is scored and
 * no feedback is judgemental.
 */

export type QuizQuestion = {
  id: string
  text: string
  options: readonly string[]
}

export const QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'first-impression',
    text: 'What was your first impression of me?',
    options: [
      'Just an ordinary person',
      'Someone interesting',
      'Someone I wanted to know better',
      "I didn't expect us to get this close",
    ],
  },
  {
    id: 'look-forward',
    text: 'Do you ever look forward to talking with me?',
    options: ['Sometimes', 'Pretty often', 'Almost every time', 'More than you think'],
  },
  {
    id: 'same-country',
    text: 'If we lived in the same country, would you want to spend time together?',
    options: [
      'Sure, as friends',
      'Definitely, sounds fun',
      "I'd really like that",
      'Maybe something more',
    ],
  },
  {
    id: 'more-than-friends',
    text: 'Have you ever wondered what it would be like if we were more than friends?',
    options: [
      'Never really thought about it',
      'Maybe once or twice',
      'Yeah, I have',
      'I actually have',
    ],
  },
  {
    id: 'chance-of-more',
    text: "Do you think there's a chance we could become something more?",
    options: ['Probably not', 'Maybe, who knows?', 'I think there is', "I'd like that"],
  },
  {
    id: 'little-crush',
    text: 'Be honest... do you have a little crush on me?',
    options: ['No, just friends', "I'm not sure yet", 'Maybe a little', 'Yes, I do'],
  },
  {
    id: 'planned-for-you',
    text: 'Last one... if everything tonight was planned just for you, would you want to know why?',
    options: ['Maybe...', 'Tell me everything', "I'd rather stay curious", 'Wait — was it?'],
  },
] as const

/**
 * Questions from this index on must be answered before continuing.
 * Every question (Q1–Q7) is required, so an unanswered question can
 * never be advanced past. The plot-twist reveal fires right after
 * the final question is answered.
 */
export const FIRST_REQUIRED_INDEX = 0

export function isRequiredQuestion(index: number): boolean {
  return index >= FIRST_REQUIRED_INDEX
}

/** Playful, pressure-free line shown as each question appears. */
export const QUESTION_MICROCOPY: readonly string[] = [
  'No pressure — just be honest.',
  'Hmm, interesting choice...',
  'Okay, noted!',
  "There's no wrong answer here.",
  'Almost there — two more to go.',
  'One more little question...',
  'Last one — promise.',
] as const

/** Nudges rotated through as answers are picked. Never judgemental. */
export const SELECT_MICROCOPY: readonly string[] = [
  'Hmm, interesting choice...',
  'Okay, noted!',
  'Got it — thank you for being honest.',
  'Noted, with a little smile.',
] as const
