# n8n: Slack Recipe Bot (CAIE Assignment 8)

Type a recipe name in a Slack channel, and the bot replies in the same channel with the ingredients and quantities.

![Recipe Bot reply](screenshots/recipe-reply.png)

## Workflow

Slack Trigger → Filter → Edit Fields → Basic LLM Chain (Groq) → Slack (Send Message)

![Workflow](screenshots/workflow.png)

Self-hosted n8n in Docker on Windows. A temporary Cloudflare tunnel lets Slack reach it.

## Decisions

- **Filter before the AI.** The bot's own reply is also a new message in the channel. The Filter node keeps only messages with no `bot_id` and no `subtype`, so the bot never answers itself.
- **Clean recipe name.** Edit Fields removes Slack mentions and extra spaces.
- **No guessing.** If the name is empty, unclear or not a food, the prompt tells the AI to ask the user to try again.
- **Same channel.** The reply uses the channel ID from the trigger.
- **Free AI model.** `openai/gpt-oss-120b` on Groq's free tier.

## Tests

| Typed in Slack | Result |
|---|---|
| `Paneer Butter Masala` | Ingredient list with quantities in about 4 seconds |
| `asdfgh` | Asks the user to type a dish name |
| The bot's own reply | Stopped at the Filter node |

![Unclear name](screenshots/unclear-name.png)

## How to run it

1. Create a Slack app with the bot scopes `chat:write`, `channels:read`, `channels:history` and `users:read`. Install it and invite the bot to a public channel.
2. In n8n, import `workflow.json`. Add your Slack credential (bot token and signing secret) and your Groq credential.
3. In the Slack Trigger node, replace `YOUR_SLACK_CHANNEL_ID` with your channel ID.
4. Publish the workflow.
5. In the Slack app, open **Event Subscriptions**, paste the trigger's production webhook URL and add the `message.channels` bot event. The URL must be public, so use a tunnel if n8n runs on your own computer.

No credentials, webhook URLs or channel IDs are stored in this repo.

## Demo video

[`video/Assignment8_Demo_Video.mp4`](video/Assignment8_Demo_Video.mp4): a captioned walkthrough made from screens captured after real runs (not a continuous screen recording).
