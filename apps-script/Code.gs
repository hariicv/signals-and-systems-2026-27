/**
 * Google Apps Script – receives quiz scores and writes them to this spreadsheet.
 * Each quiz gets its own sheet tab (named after the quiz id, e.g. "week01").
 * Setup steps: see apps-script/README.md
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const name = String(d.quiz || 'quiz').slice(0, 50);
    let sh = ss.getSheetByName(name);
    if (!sh) {
      sh = ss.insertSheet(name);
      sh.appendRow(['Timestamp', 'Roll No', 'Name', 'Score', 'Total', 'Percent', 'Answers', 'Device']);
      sh.setFrozenRows(1);
    }
    sh.appendRow([new Date(), d.roll, d.name, d.score, d.total, d.percent, d.answers, d.userAgent]);
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Quiz score collector is running.');
}
