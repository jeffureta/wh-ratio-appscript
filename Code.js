function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById("13fj6n-EhRgTdQrP7HNGRq9Lm_oXEH8ANjXcsRHeob9g");
    const sheet = ss.getSheetByName("Sheet1");
    
    // Parse the incoming JSON
    const payload = JSON.parse(e.postData.contents);
    const rows = payload.rows; // This is your [[4, "2026...", 71, 85, 170, 0.5]] array
    
    const results = [];

    // Loop through each row sent from IndexedDB
    rows.forEach(function(rowData) {
      const key = rowData[0];
      const dateObj = new Date(rowData[1]); // Parse the ISO string
      const weight = rowData[2];
      const waist = rowData[3];
      const height = rowData[4];
      const ratio = rowData[5];
      
      // Format the date to "dd/MMM/yyyy" (e.g., 07/Jan/2026)
      // Note: Use your spreadsheet's timezone (e.g., "GMT", "EST", etc.)
      const formattedDate = Utilities.formatDate(dateObj, ss.getSpreadsheetTimeZone(), "dd/MMM/yyyy");
      
      // Format the data for the sheet row
      // Order: Keys, Date, Weight, Waist, Height, Ratio
      const formattedRow = [
        key,
        formattedDate, // Now sends as a formatted string
        weight,
        waist,
        height,
        ratio
      ];
      
      sheet.appendRow(formattedRow);
      results.push(key);
    });

    return ContentService.createTextOutput(JSON.stringify({
      "status": "success",
      "processedKeys": results
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      "status": "error",
      "message": error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}