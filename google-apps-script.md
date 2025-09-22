function doPost(e) {
  try {
    const SPREADSHEET_ID = '1DKJLiY98dknKCG4zqEdtF8UDlIyp3jZCL5rEkIIyjKY';

    let email = '';

    if (e && e.postData && e.postData.contents) {
      const data = JSON.parse(e.postData.contents);
      email = data.email;
    } else if (e && e.parameter && e.parameter.email) {
      email = e.parameter.email;
    }

    if (!email) {
      return ContentService
        .createTextOutput(JSON.stringify({success: false, error: '이메일 필요'}))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
    const timestamp = new Date().toLocaleString('ko-KR');

    sheet.appendRow([timestamp, email, '신청완료']);

    return ContentService
      .createTextOutput(JSON.stringify({success: true, message: '완료'}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('API 작동 중')
    .setMimeType(ContentService.MimeType.TEXT);
}

