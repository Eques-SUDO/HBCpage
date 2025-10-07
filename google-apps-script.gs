// Google Apps Script for Contact Form to Google Sheets
// Instructions:
// 1. Open your Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Delete any existing code and paste this entire script
// 4. Click Save (disk icon)
// 5. Click Deploy > New deployment
// 6. Click "Select type" > Web app
// 7. Description: "Contact Form Handler"
// 8. Execute as: "Me"
// 9. Who has access: "Anyone"
// 10. Click Deploy
// 11. Copy the Web app URL and paste it in your HTML form's action attribute

function doPost(e) {
  try {
    // Open the specific spreadsheet by ID
    var spreadsheet = SpreadsheetApp.openById('15cdUYUPQe_So3UTI2Jd4GuDrEerTcb8CqhxwU9LT9EM');
    var sheet = spreadsheet.getActiveSheet();

    // Check if headers exist, if not create them
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Nom Complet', 'Téléphone', 'Message', 'Source']);
    }

    // Get form data
    var fullname = e.parameter.fullname || '';
    var phone = e.parameter.phone || '';
    var message = e.parameter.message || '';
    var timestamp = e.parameter.timestamp || new Date().toLocaleString('fr-FR');
    var source = e.parameter.source || 'Contact Form';

    // Add new row with form data
    sheet.appendRow([
      timestamp,
      fullname,
      phone,
      message,
      source
    ]);

    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function to verify the script works
function doGet(e) {
  return ContentService.createTextOutput('Contact Form Script is running!');
}
