# n8n: Google Sheets to Gmail (CAIE Assignment 9)

One n8n workflow that reads student rows from a Google Sheet, turns them into one readable email with a table, and sends it through Gmail.

## Workflow

Manual Trigger → Google Sheets (Get Rows) → IF (is there data?) → Code (build subject and body) → Gmail (Send)

Self-hosted n8n in Docker on Windows. Google Sheets and Gmail are connected with my own Google Cloud OAuth client.

## Decisions

- **One email, not 33.** Gmail sends one message per item, so the Code node joins all rows into a single email.
- **Readable body.** The email has a greeting, the total count and a table with Name, Course and Status. Status comes from the `Fee_Paid` column.
- **No phone numbers or student email addresses in the message.** Only the columns needed are used.
- **Empty sheet.** `Always Output Data` is on for the Google Sheets node, and the IF node checks that `Name` is not empty. If the sheet has only headings, the flow takes the false branch and no email is sent.

## Tests

| Test | Result |
|---|---|
| Sheet with 33 students | 33 rows → 1 email, subject `Student Data Summary - 33 students` |
| Sheet with headings only | IF → false branch, Gmail node does not run |

![Empty sheet test](screenshots/empty-sheet-test.png)

## How to run it

1. In n8n, import `workflow.json`.
2. Open the Google Sheets node, connect your account and choose your sheet. It needs `Name`, `Course` and `Fee_Paid` columns.
3. Open the Gmail node, connect your account and set **To** to your own address.
4. Click **Execute**.

The sheet ID and email address in `workflow.json` are placeholders. No credentials are stored in this repo.

## Files

- `workflow.json`: the n8n workflow
- `email-code.js`: the Code node JavaScript
- `screenshots/`: test screenshot
- `video/`: demo video

## Demo video

[`video/Assignment9_Demo_Video.mp4`](video/Assignment9_Demo_Video.mp4): a 76-second captioned walkthrough made from screens captured during real runs (not a continuous screen recording). It shows the 33-row run, the email in Gmail and the empty sheet test.

The input data comes from my earlier [Student ETL Pipeline](https://github.com/sindhuhariprasad1988-blip/n8n-student-etl) assignment.
