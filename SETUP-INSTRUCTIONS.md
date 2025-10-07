# Google Sheets Setup Instructions

## Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it something like "HBC Contact Form Responses"

## Step 2: Add Column Headers

In the first row of your sheet, add these column headers:

| A | B | C | D | E |
|---|---|---|---|---|
| **Timestamp** | **Nom Complet** | **Téléphone** | **Message** | **Source** |

> **Note:** The script will automatically create these headers if they don't exist, but it's better to add them manually for clarity.

## Step 3: Install the Google Apps Script

1. In your Google Sheet, click **Extensions** > **Apps Script**
2. Delete any existing code in the editor
3. Copy all the code from the file `google-apps-script.gs`
4. Paste it into the Apps Script editor
5. Click the **Save** icon (💾) or press `Ctrl+S`
6. Name your project (e.g., "Contact Form Handler")

## Step 4: Deploy the Script as a Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon ⚙️ next to "Select type"
3. Choose **Web app**
4. Fill in the deployment settings:
   - **Description:** "Contact Form Handler"
   - **Execute as:** "Me" (your Google account)
   - **Who has access:** "Anyone"
5. Click **Deploy**
6. **Authorize** the script when prompted:
   - Click "Authorize access"
   - Choose your Google account
   - Click "Advanced" if you see a warning
   - Click "Go to [project name] (unsafe)"
   - Click "Allow"
7. **Copy the Web app URL** (it will look like: `https://script.google.com/macros/s/XXXXX/exec`)

## Step 5: Update Your HTML Form

1. Open the file `index.html`
2. Find line 299 where it says: `action="YOUR_NEW_GOOGLE_SHEETS_URL_HERE"`
3. Replace `YOUR_NEW_GOOGLE_SHEETS_URL_HERE` with the Web app URL you copied
4. Save the file

Example:
```html
<form class="contact-form" action="https://script.google.com/macros/s/AKfycbxXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec" method="POST">
```

## Step 6: Test Your Form

1. Open your `index.html` file in a web browser
2. Fill out the contact form with test data
3. Click "Envoyer"
4. Check your Google Sheet - you should see a new row with the form data!

## Data Collected

Your form will collect the following information:

- **Timestamp:** Automatic date and time when form is submitted
- **Nom Complet:** Full name from the form
- **Téléphone:** Phone number from the form
- **Message:** Message/remarks from the form
- **Source:** Automatically set to "Contact Form"

## Troubleshooting

### Form not submitting?
- Make sure the Web app URL is correctly pasted in the form action
- Check browser console (F12) for error messages

### Data not appearing in sheet?
- Verify the script deployment settings (Execute as: Me, Who has access: Anyone)
- Re-deploy the script and get a new URL

### Permission errors?
- Make sure you authorized the script properly during deployment
- Try re-authorizing by deploying again

## Security Note

The script is set to "Anyone" access because it needs to receive data from your public website. The script only accepts POST requests and will only write data to your sheet - it cannot read or expose your data publicly.
