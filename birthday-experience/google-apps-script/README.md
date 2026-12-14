# Secret Feelings Quiz — Google Sheets endpoint setup

The quiz frontend POSTs one JSON submission per completed quiz to a
Google Apps Script Web App, which appends one row to a Google Sheet.
**No endpoint is deployed yet** — follow these steps once, then paste
the Web App URL into the frontend environment. Until then the quiz
shows a clear “mailbox isn’t connected yet” state and sends nothing.

## 1. Create the spreadsheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new
   blank spreadsheet (these will be the private quiz answers — keep it
   unshared).
2. Copy its ID from the URL:
   `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`.

## 2. Add the Apps Script

1. In the spreadsheet, open **Extensions → Apps Script**.
2. Delete any boilerplate in `Code.gs` and paste the contents of
   `Code.gs` from this folder.
3. In the Apps Script editor, open **Project settings** (gear icon) →
   **Script properties** → add:
   - Property: `SPREADSHEET_ID`
   - Value: the ID from step 1.

## 3. Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Type: **Web app**.
3. Description: e.g. `Secret Feelings Quiz endpoint`.
4. **Execute as:** `Me`.
5. **Who has access:** `Anyone`.
6. Click **Deploy**, authorize access when prompted, then copy the
   **Web app URL** (`https://script.google.com/macros/s/.../exec`).

> Every later change to `Code.gs` needs a **new deployment version**
> (Deploy → Manage deployments → edit → New version) or the live
> endpoint keeps running the old code.

## 4. Configure the frontend

In the project root, create `.env.local` (see `.env.example`):

```ini
VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
```

Restart the dev server / rebuild — Vite reads env vars at startup.
Never commit a real URL with private spreadsheet details beyond this
public-by-design Web App URL, and never commit credentials.

## 5. Verify

1. Open the deployed Web App URL in a browser — it should respond with
   “Secret Feelings Quiz endpoint is running…”
2. Play the quiz through Question 7 and press Next — the submission
   sends automatically at that point (there is no separate consent
   page; the cover carries a one-line notice that finished answers
   are shared).
3. Confirm a new row appears in the `Quiz Responses` sheet with a
   timestamp, submission ID and one column per question (blank when a
   question was skipped). If the sheet predates the Q7 revision, the
   first new submission also appends the missing `q7_planned_for_you`
   header — existing rows keep their Q7 cell blank and are never
   overwritten.
4. Skip-path check: restart the quiz and choose **Skip the quiz** on
   the cover — no new row should appear (skipping the quiz before
   starting is the only no-share path; a started quiz sends its
   answers when finished).
5. Response read-back check: the frontend only reports success when
   it can **read** the endpoint's JSON reply (`{ "ok": true }`). If a
   row appears in the sheet but the quiz still shows a sending error,
   the browser blocked reading the response (Apps Script redirect /
   CORS behaviour can vary) — keep the visitor's retry in mind: each
   retry sends a **new** submission ID, so a retry after a
   server-side success would create a duplicate row. Verify in a
   real browser on the deployed site before sharing the link.

## Payload contract

`POST` JSON body:

```json
{
  "submissionId": "uuid",
  "submittedAt": "2026-12-10T12:00:00.000Z",
  "source": "secret-feelings-quiz",
  "answers": [
    { "questionId": "first-impression", "question": "What was your first impression of me?", "answer": "Someone interesting" },
    { "questionId": "look-forward", "question": "Do you ever look forward to talking with me?", "answer": null }
  ]
}
```

`answers` always has exactly 7 entries, in question order; `answer`
is the exact option text chosen, or `null` when skipped (only Q1–Q2
can still be skipped — Q3–Q7 require a choice in the frontend). The endpoint
validates shape/lengths and returns `{ "ok": true }` on success or
`{ "ok": false, "error": "..." }` on failure — the frontend treats
anything else as a failed send and lets the visitor retry.
