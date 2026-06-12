/**
 * Google Apps Script 範例：
 * 1. 建立 Google Spreadsheet。
 * 2. 到「擴充功能」->「Apps Script」貼上此檔案內容。
 * 3. 將 SHEET_NAME 改成你的工作表名稱。
 * 4. 部署為 Web App，執行身分選「我」，存取權限依需求設定。
 */
const SHEET_NAME = "表單資料";

function doPost(event) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);

  if (!sheet) {
    return createJsonResponse({
      ok: false,
      message: "找不到指定工作表",
    });
  }

  // 前端以 text/plain 傳送 JSON，可避免部分 CORS 預檢問題。
  const data = JSON.parse(event.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name || "",
    data.phone || "",
    data.email || "",
    data.age || "",
    data.region || "",
    data.occupation || "",
    data.experience || "",
    data.course || "",
    data.note || "",
  ]);

  return createJsonResponse({
    ok: true,
    message: "資料已儲存",
  });
}

function createJsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
