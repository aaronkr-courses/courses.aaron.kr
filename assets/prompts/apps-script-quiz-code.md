/**
 * 문항 표로 구글 폼 퀴즈 만들기 (11일차 실습)
 *
 * 쓰는 방법: 구글 시트 > 확장 프로그램 > Apps Script에 모두 붙여 넣고
 * 저장한 뒤 prepareSheet를 실행하세요.
 * 코드를 모두 이해하지 않아도 됩니다. 회색 설명만 읽어 보세요.
 */

// ── 1. 바꿔도 되는 값 ─────────────────────────────
const SHEET_NAME = '문항';        // 문항을 쓰는 시트의 이름
const POINTS = 10;                // 한 문항의 점수
const SHUFFLE = true;             // 문항 순서를 섞을까? (true = 예, false = 아니요)

// ── 2. 문항 표 준비하기 ───────────────────────────
function prepareSheet() {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  if (!file) throw new Error('구글 시트에서 확장 프로그램 > Apps Script를 눌러 다시 열어 주세요.');

  let sheet = file.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = file.insertSheet(SHEET_NAME);
    const rows = [
      ['문제', '보기1', '보기2', '보기3', '보기4', '정답 번호', '해설'],
      ['식물이 물을 빨아들이는 부분은 어디인가요?', '뿌리', '꽃', '열매', '씨', '1', '뿌리는 흙 속의 물을 빨아들입니다.'],
      ['식물이 햇빛을 받아 양분을 만드는 부분은 주로 어디인가요?', '뿌리', '잎', '꽃', '씨', '2', '양분은 주로 잎에서 만들어집니다.']
    ];
    // 1/2 같은 분수가 날짜로 바뀌지 않도록 글자 형식으로 정합니다.
    sheet.getRange(1, 1, sheet.getMaxRows(), 7).setNumberFormat('@');
    sheet.getRange(1, 1, rows.length, 7).setValues(rows);
    sheet.getRange(1, 1, 1, 7).setFontWeight('bold').setBackground('#e4d7ff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 320);
    sheet.setColumnWidth(7, 280);
  }
  sheet.activate();
  onOpen();
  file.toast('준비가 끝났습니다. 시트 위쪽의 [우리 반 도구] 메뉴를 보세요.');
}

// ── 3. 시트에 메뉴 만들기 ─────────────────────────
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('우리 반 도구')
    .addItem('① 문항 표 준비하기', 'prepareSheet')
    .addItem('② 문항 검사하기', 'checkQuestions')
    .addItem('③ 퀴즈 만들기', 'makeQuiz')
    .addToUi();
}

// ── 4. 표에서 문항 읽고 검사하기 ──────────────────
function readQuestions() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  if (!sheet) return { questions: [], problems: ['먼저 [① 문항 표 준비하기]를 눌러 주세요.'] };

  const questions = [];
  const problems = [];
  const rows = sheet.getDataRange().getDisplayValues();

  for (let i = 1; i < rows.length; i++) {              // 첫 줄은 제목이므로 건너뜁니다.
    const row = rows[i].map(cell => cell.trim());
    if (row.join('') === '') continue;                 // 빈 줄은 건너뜁니다.

    const line = (i + 1) + '번째 줄: ';
    const all = [1, 2, 3, 4].map(n => row[n] || '');   // 보기 네 칸
    const choices = all.filter(text => text !== '');
    const answer = all[Number(row[5]) - 1] || '';      // 정답 번호가 가리키는 보기

    if (!row[0]) problems.push(line + '문제가 비어 있습니다.');
    if (choices.length < 2) problems.push(line + '보기가 두 개보다 적습니다.');
    if (new Set(choices).size < choices.length) problems.push(line + '똑같은 보기가 있습니다.');
    if (!answer) problems.push(line + '정답 번호를 확인해 주세요. (1, 2, 3, 4 중 하나)');

    questions.push({ text: row[0], choices: choices, answer: answer, note: row[6] || '' });
  }
  if (questions.length === 0) problems.push('문항이 없습니다.');
  return { questions: questions, problems: problems };
}

function checkQuestions() {
  const result = readQuestions();
  const message = result.problems.length
    ? result.problems.join('\n')
    : '문항 ' + result.questions.length + '개의 형식이 맞습니다.\n내용이 맞는지는 선생님이 직접 확인해 주세요.';
  SpreadsheetApp.getUi().alert('문항 검사', message, SpreadsheetApp.getUi().ButtonSet.OK);
}

// ── 5. 구글 폼 퀴즈 만들기 ────────────────────────
function makeQuiz() {
  const ui = SpreadsheetApp.getUi();
  const result = readQuestions();
  if (result.problems.length) {
    ui.alert('먼저 고쳐 주세요', result.problems.join('\n'), ui.ButtonSet.OK);
    return;
  }

  const reply = ui.prompt('퀴즈 만들기', '퀴즈의 제목을 써 주세요.', ui.ButtonSet.OK_CANCEL);
  if (reply.getSelectedButton() !== ui.Button.OK) return;
  const title = reply.getResponseText().trim() || '우리 반 퀴즈';

  const form = FormApp.create(title);
  form.setTitle(title);
  form.setIsQuiz(true);
  form.setShuffleQuestions(SHUFFLE);

  result.questions.forEach(q => {
    const item = form.addMultipleChoiceItem();
    item.setTitle(q.text);
    item.setPoints(POINTS);
    item.setRequired(true);
    item.setChoices(q.choices.map(text => item.createChoice(text, text === q.answer)));
    if (q.note) {
      const feedback = FormApp.createFeedback().setText(q.note).build();
      item.setFeedbackForCorrect(feedback);
      item.setFeedbackForIncorrect(feedback);
    }
  });

  saveLinks(title, form);
  ui.alert('완성!', '[퀴즈 링크] 시트에서 링크를 여세요.\n학생에게 보내기 전에 직접 한 번 풀어 보세요.', ui.ButtonSet.OK);
}

// 만든 퀴즈의 링크를 시트에 남깁니다.
function saveLinks(title, form) {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName('퀴즈 링크');
  if (!sheet) {
    sheet = file.insertSheet('퀴즈 링크');
    sheet.appendRow(['제목', '학생에게 보낼 링크', '선생님이 고치는 링크']);
  }
  sheet.appendRow([title, form.getPublishedUrl(), form.getEditUrl()]);
  sheet.activate();
}
