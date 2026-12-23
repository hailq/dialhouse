<img src="logo.svg" width="128" alt="Dialhouse logo">

# Dialhouse

A Mac dashboard for people who work with AI coding tools. One window shows:

- **Claude Code and Codex:** which sessions are working, which need you, how much of your limits is left and how many tokens you have used
- **Your day:** calendar, weather and air quality
- **Your websites:** whether they are up, how fast they answer, and a picture of each
- **Markets:** stocks, currencies and crypto you follow
- **Telegram alerts**, if you want them

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="screenshot-dark.png">
  <img src="screenshot-light.png" alt="Dialhouse overview: Claude and Codex limits, sessions that need you, calendar and weather">
</picture>

*Sample data. It follows your Mac's light or dark look.*

## Install

You need a Mac with Apple silicon and macOS 14 or later.

1. Download the `.dmg` file from the [latest release](https://github.com/hailq/dialhouse/releases/latest).
2. Open it and drag Dialhouse to Applications.
3. Open Dialhouse from Applications. If you use Claude Code, click **Connect** under "Get started".

Everything except the AI sessions is optional, and you can add it at any time. The app is signed and notarized by Apple.

## Privacy

There is no account and no Dialhouse server. Your data stays in `~/Library/Application Support/Dialhouse` on your Mac. Dialhouse notes project names, session states, limits and token counts, but never keeps your prompts, replies, code or commands.

It goes online only for what you add, such as weather, website checks, market prices, calendar links and Telegram alerts.

Connecting Claude Code adds hooks and a status line to its settings. The settings file is backed up first, and your own hooks and status line keep working.

## Good to know

- Alerts and website checks run only while your Mac is awake and Dialhouse is open. "Open at Login" is in the Dialhouse menu.
- There are no automatic updates yet. New versions appear on the [releases page](https://github.com/hailq/dialhouse/releases).

## Remove it

In the Dialhouse menu, choose **Claude Code… > Disconnect**, then quit. Delete the app and the folder `~/Library/Application Support/Dialhouse`.

---

Dialhouse is an independent project. It is not made or endorsed by Anthropic, OpenAI or Apple.
