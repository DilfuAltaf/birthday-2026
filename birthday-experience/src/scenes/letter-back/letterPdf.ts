/**
 * "A Letter Back to Me" — shared question definitions and the local
 * PDF generator.
 *
 * The PDF is built entirely in the browser with jsPDF (lazy-loaded on
 * download): cream A4 stationery, burgundy/dusty-pink double frame,
 * a pixel heart, salutation, date, only the answers actually written,
 * and a sign-off. Nothing is uploaded anywhere — the file is saved
 * straight to Marusya's device.
 */

export type LetterAnswerKey = 'thoughts' | 'favorite' | 'feelings' | 'anything'

export type LetterAnswers = Record<LetterAnswerKey, string>

export const LETTER_QUESTIONS: readonly { key: LetterAnswerKey; label: string }[] = [
  { key: 'thoughts', label: 'What did you think of this little world?' },
  { key: 'favorite', label: 'Which part was your favorite?' },
  { key: 'feelings', label: 'How did this experience make you feel?' },
  { key: 'anything', label: "Is there anything you'd like to tell me?" },
]

export function formatLetterDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function buildLetterFilename(date: Date): string {
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`
  return `a-letter-for-dilfu-${iso}.pdf`
}

/**
 * jsPDF's built-in fonts cover Latin-1 only. Map common punctuation to
 * ASCII and drop anything outside that range (emoji etc.) so a stray
 * character can never break generation — the on-screen preview always
 * keeps the original text untouched.
 */
function sanitizeForPdf(text: string): string {
  return text
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .replace(/…/g, '...')
    .replace(/\u00a0/g, ' ')
    .replace(/[^\x20-\x7e\xa0-\xff\n\t]/g, '')
    .replace(/\t/g, '  ')
}

export type AnsweredEntry = { label: string; text: string }

export function answeredEntries(answers: LetterAnswers): AnsweredEntry[] {
  return LETTER_QUESTIONS.filter((q) => answers[q.key].trim().length > 0).map((q) => ({
    label: q.label,
    text: sanitizeForPdf(answers[q.key].trim()),
  }))
}

const HEART_GRID = [
  '..XX...XX..',
  '.XXXX.XXXX.',
  'XXXXXXXXXXX',
  'XXXXXXXXXXX',
  '.XXXXXXXXX.',
  '..XXXXXXX..',
  '...XXXXX...',
  '....XXX....',
  '.....X.....',
] as const

type PdfDoc = import('jspdf').jsPDF

function drawPixelHeart(doc: PdfDoc, x: number, y: number, cell: number) {
  HEART_GRID.forEach((row, ry) => {
    ;[...row].forEach((cellChar, rx) => {
      if (cellChar !== 'X') return
      if (ry >= 6) doc.setFillColor(168, 95, 115)
      else doc.setFillColor(201, 137, 158)
      doc.rect(x + rx * cell, y + ry * cell, cell, cell, 'F')
    })
  })
}

function drawPageStationery(doc: PdfDoc) {
  // Cream paper.
  doc.setFillColor(243, 229, 213)
  doc.rect(0, 0, 210, 297, 'F')
  // Double frame: dusty-pink outer, burgundy inner.
  doc.setDrawColor(184, 111, 131)
  doc.setLineWidth(0.7)
  doc.rect(10, 10, 190, 277)
  doc.setDrawColor(110, 52, 78)
  doc.setLineWidth(0.25)
  doc.rect(13, 13, 184, 271)
  // Pixel hearts: top centre and bottom centre.
  drawPixelHeart(doc, 99, 16.5, 1.1)
  drawPixelHeart(doc, 101, 274, 0.8)
}

/**
 * Generate and download the letter PDF. Layout: A4 portrait, 20mm side
 * margins inside the printed frame, serif (Times) typography, wrapped
 * text with clean page breaks (stationery redrawn on every page).
 */
export async function generateLetterPdf(answers: LetterAnswers, date: Date): Promise<void> {
  const { jsPDF } = await import('jspdf')
  // compress: false keeps text extractable and the file is tiny anyway
  // (a text letter is a few dozen KB uncompressed).
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: false })

  const MARGIN_X = 20
  const TEXT_W = 170
  const TOP = 36
  const BOTTOM = 278

  drawPageStationery(doc)
  let y = TOP

  const newPage = () => {
    doc.addPage()
    drawPageStationery(doc)
    doc.setFont('times', 'italic')
    doc.setFontSize(11)
    doc.setTextColor(142, 74, 99)
    doc.text('A Letter Back to Me', MARGIN_X, 24)
    y = TOP
  }
  const ensureSpace = (needed: number) => {
    if (y + needed > BOTTOM) newPage()
  }

  // Date (top right, inside the frame).
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(142, 74, 99)
  doc.text(formatLetterDate(date), 190, 24, { align: 'right' })

  // Salutation + framing line.
  doc.setFont('times', 'italic')
  doc.setFontSize(20)
  doc.setTextColor(110, 52, 78)
  doc.text('Dear Dilfu,', MARGIN_X, y)
  y += 10

  doc.setFont('times', 'normal')
  doc.setFontSize(12)
  doc.setTextColor(90, 46, 68)
  const introLines = doc.splitTextToSize(
    'A few little answers from my visit to the little world you made.',
    TEXT_W,
  ) as string[]
  introLines.forEach((line) => {
    doc.text(line, MARGIN_X, y)
    y += 5.6
  })
  y += 5

  // Answers (only the questions actually answered).
  for (const entry of answeredEntries(answers)) {
    ensureSpace(16)
    doc.setFont('times', 'bolditalic')
    doc.setFontSize(12.5)
    doc.setTextColor(142, 74, 99)
    doc.text(entry.label, MARGIN_X, y)
    y += 6.5

    doc.setFont('times', 'normal')
    doc.setFontSize(12)
    doc.setTextColor(59, 30, 44)
    const lines = doc.splitTextToSize(entry.text, TEXT_W) as string[]
    for (const line of lines) {
      ensureSpace(6)
      doc.text(line, MARGIN_X, y)
      y += 5.6
    }
    y += 3.5
  }

  // Sign-off.
  ensureSpace(14)
  y += 4
  doc.setFont('times', 'italic')
  doc.setFontSize(13)
  doc.setTextColor(110, 52, 78)
  doc.text('- Marusya', 190, y, { align: 'right' })

  doc.save(buildLetterFilename(date))
}
