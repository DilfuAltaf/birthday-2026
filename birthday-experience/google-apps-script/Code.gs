/**
 * Secret Feelings Quiz — Google Apps Script endpoint.
 *
 * Deploy this as a Web App (see README.md in this folder) and store
 * its URL in the frontend's VITE_GOOGLE_SCRIPT_URL environment
 * variable. Each accepted submission appends one row to the sheet:
 *
 *   submitted_at | submission_id | q1_... | q7_...
 *
 * The spreadsheet is chosen by the SPREADSHEET_ID script property
 * (Project settings > Script properties) — never hardcode credentials
 * or IDs and commit them. If the property is missing, doPost returns
 * { ok: false } and the frontend honestly reports a failed send.
 */

var SHEET_NAME = 'Quiz Responses';
var EXPECTED_ANSWER_COUNT = 7;
var MAX_ANSWER_LENGTH = 500;
var MAX_ID_LENGTH = 128;

var HEADERS = [
  'submitted_at',
  'submission_id',
  'q1_first_impression',
  'q2_look_forward',
  'q3_same_country',
  'q4_more_than_friends',
  'q5_chance_of_more',
  'q6_little_crush',
  'q7_planned_for_you',
];

function doGet() {
  return ContentService.createTextOutput(
    'Secret Feelings Quiz endpoint is running. POST a JSON submission to store one row per quiz.',
  ).setMimeType(ContentService.MimeType.TEXT);
}

function doPost(e) {
  try {
    var payload = parsePayload_(e);
    validatePayload_(payload);

    var spreadsheet = openSpreadsheet_();
    var sheet = getOrCreateSheet_(spreadsheet);

    var answers = payload.answers.map(function (entry) {
      return entry.answer === null ? '' : entry.answer;
    });

    sheet.appendRow(
      [new Date(), payload.submissionId].concat(answers),
    );

    return jsonResponse_({ ok: true, submissionId: payload.submissionId });
  } catch (error) {
    return jsonResponse_({ ok: false, error: String(error && error.message ? error.message : error) });
  }
}

function parsePayload_(e) {
  if (!e || !e.postData || !e.postData.contents) {
    throw new Error('Missing request body.');
  }
  return JSON.parse(e.postData.contents);
}

function validatePayload_(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Submission must be a JSON object.');
  }
  if (payload.source !== 'secret-feelings-quiz') {
    throw new Error('Unexpected submission source.');
  }
  if (
    typeof payload.submissionId !== 'string' ||
    payload.submissionId.length === 0 ||
    payload.submissionId.length > MAX_ID_LENGTH
  ) {
    throw new Error('Invalid submissionId.');
  }
  if (!Array.isArray(payload.answers) || payload.answers.length !== EXPECTED_ANSWER_COUNT) {
    throw new Error('Expected exactly ' + EXPECTED_ANSWER_COUNT + ' answers.');
  }
  payload.answers.forEach(function (entry, index) {
    if (!entry || typeof entry.questionId !== 'string' || typeof entry.question !== 'string') {
      throw new Error('Answer ' + (index + 1) + ' is malformed.');
    }
    if (
      entry.answer !== null &&
      (typeof entry.answer !== 'string' || entry.answer.length > MAX_ANSWER_LENGTH)
    ) {
      throw new Error('Answer ' + (index + 1) + ' is invalid.');
    }
  });
}

function openSpreadsheet_() {
  var spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId) {
    throw new Error('SPREADSHEET_ID script property is not configured.');
  }
  return SpreadsheetApp.openById(spreadsheetId);
}

function getOrCreateSheet_(spreadsheet) {
  var sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    return sheet;
  }
  // Schema migration: a sheet created under an older question count
  // keeps every existing header and row untouched; only header cells
  // that are still blank (e.g. the Q7 column added later) get filled.
  var headerRow = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  HEADERS.forEach(function (name, index) {
    if (!headerRow[index]) {
      sheet.getRange(1, index + 1).setValue(name);
    }
  });
  return sheet;
}

function jsonResponse_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
