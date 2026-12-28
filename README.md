<img src="logo.svg" width="128" alt="Dialhouse logo">

# Dialhouse

**Website: [dialhouse.hailq.space](https://dialhouse.hailq.space)**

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

1. Download the version for your Mac. To see which one you have, open Apple menu > About This Mac.

   | Your Mac | Needs | Download |
   | --- | --- | --- |
   | **Apple silicon** (the chip is an Apple M1 or newer) | macOS 14 or later | [Dialhouse-0.4.0-arm64.dmg](https://github.com/hailq/dialhouse/releases/download/v0.4.0/Dialhouse-0.4.0-arm64.dmg) |
   | **Intel** | macOS 12 or later | [Dialhouse-0.4.0-x64.dmg](https://github.com/hailq/dialhouse/releases/download/v0.4.0/Dialhouse-0.4.0-x64.dmg) |

2. Open it and drag Dialhouse to Applications.
3. Open Dialhouse from Applications. If you use Claude Code, click **Connect** under "Get started".

Everything except the AI sessions is optional, and you can add it at any time. The app is signed and notarized by Apple.

## Privacy

There is no account and no Dialhouse server. Your data stays in `~/Library/Application Support/Dialhouse` on your Mac. Dialhouse notes project names, session states, limits and token counts, but never keeps your prompts, replies, code or commands.

It goes online for what you add, such as weather, website checks, market prices, calendar links and Telegram alerts. Once a day it also asks GitHub whether there is a new version. You can turn that off with "Update Automatically" in the Dialhouse menu.

For your limits, it runs the `claude` and `codex` commands every 5 minutes, if you have them. Each asks its own company with its own sign-in. Codex also gives the token totals of your account. Dialhouse never reads your keys, and no tokens are used.

Connecting Claude Code adds hooks and a status line to its settings. The settings file is backed up first, and your own hooks and status line keep working.

## Good to know

- Real limits need the `claude` and `codex` commands; the desktop apps alone are not enough. Without them, limits come from the sessions on your Mac. Codex calls the feature behind this experimental, so it can change.
- Alerts and website checks run only while your Mac is awake and Dialhouse is open. "Open at Login" is in the Dialhouse menu.
- Dialhouse updates itself. New versions are downloaded quietly and installed when you quit, or when you click "Restart to update". Only updates signed by the developer are accepted. What changed is on the [releases page](https://github.com/hailq/dialhouse/releases).
- If you have version 0.1.0, download the new version once yourself. After that, updates are automatic.
- Something wrong? [Report a problem](https://github.com/hailq/dialhouse/issues/new) with your Mac model and macOS version. Reports are public, so please hide private details in screenshots.

## Remove it

In the Dialhouse menu, choose **Claude Code… > Disconnect**, then quit. Delete the app and the folder `~/Library/Application Support/Dialhouse`.

---

Dialhouse is an independent project. It is not made or endorsed by Anthropic, OpenAI or Apple.
