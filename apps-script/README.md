# Recording student scores in a Google Sheet (optional)

Without this, quizzes are self-check only. With it, each submission becomes a row in your sheet.

1. Create a new Google Sheet, e.g. **"S&S Quiz Scores 2026"**.
2. In the sheet: **Extensions → Apps Script**. Delete the sample code and paste in `Code.gs` from this folder. Save.
3. **Deploy → New deployment → Type: Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and authorise. Copy the **Web app URL** (ends in `/exec`).
5. Paste it into `quizzes/config.js`:
   ```js
   SHEET_URL: "https://script.google.com/macros/s/XXXX/exec"
   ```
6. Commit and push. Each quiz gets its own tab (`week01`, `week02`, …) with timestamp, roll no, name, score and answers.

**Changing Code.gs later:** use *Deploy → Manage deployments → Edit → New version*, so the URL stays the same.

## Things to know

- The answer key is in the public JSON file, so a determined student could find it. Use these quizzes for practice and low-stakes in-class checks. For marks that matter, use Google Forms with college sign-in.
- Students can retake a quiz, and every attempt is logged with a timestamp. Sort by roll number and keep the first attempt if you need to.
- Check the **Timestamp** column against the time you started the quiz in class.
