# n8n Automations: CAIE Assignments 8 and 9

Two n8n workflows, each in its own folder with the workflow JSON, a README, screenshots and a demo video.

| Assignment | What it does | Workflow | Demo |
|---|---|---|---|
| [8: Slack Recipe Bot](assignment-8-slack-recipe-bot) | Type a recipe name in Slack and the bot replies in the same channel with the ingredients | [workflow.json](assignment-8-slack-recipe-bot/workflow.json) | [Video](assignment-8-slack-recipe-bot/video/Assignment8_Demo_Video.mp4) |
| [9: Google Sheets to Gmail](assignment-9-sheets-to-gmail) | Reads rows from a Google Sheet and sends one formatted email through Gmail | [workflow.json](assignment-9-sheets-to-gmail/workflow.json) | [Video](assignment-9-sheets-to-gmail/video/Assignment9_Demo_Video.mp4) |

Both were built on self-hosted n8n in Docker. To run one, import its `workflow.json` into n8n and add your own credentials. No credentials are stored in this repo.
