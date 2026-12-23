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

1. Download the version for your Mac. To see which one you have, open Apple menu > About This Mac.

   | Your Mac | Needs | Download |
   | --- | --- | --- |
   | **Apple silicon** (the chip is an Apple M1 or newer) | macOS 14 or later | [Dialhouse-0.1.0-arm64.dmg](https://github.com/hailq/dialhouse/releases/download/v0.1.0/Dialhouse-0.1.0-arm64.dmg) |
   | **Intel** (test version) | macOS 12 or later | [Dialhouse-0.1.0-x64.dmg](https://github.com/hailq/dialhouse/releases/download/v0.1.0/Dialhouse-0.1.0-x64.dmg) |

2. Open it and drag Dialhouse to Applications.
3. Open Dialhouse from Applications. If you use Claude Code, click **Connect** under "Get started".

Everything except the AI sessions is optional, and you can add it at any time. The app is signed and notarized by Apple.

### Help test the Intel version

It has not been tried on a real Intel Mac or on macOS 12 or 13 yet. If you use it, please [tell me how it went](https://github.com/hailq/dialhouse/issues/new?title=Intel%20test), even if everything worked. Helpful to include: your Mac model, your macOS version, and whether the dashboard, calendar and "Open at Login" work. Reports are public, so please hide project names, calendar events and serial numbers in screenshots.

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
