---
id: setup-antigravity-mobile
title: Set Up Antigravity on Mobile & Tablet with tmux
tagline: Run Google Antigravity CLI inside Termux and tmux to build GameStudio games from your phone or tablet.
description: Step-by-step beginner guide to installing Termux, tmux, Node.js, and Antigravity CLI on Android mobile or tablet to build Vite and Three.js games with GameStudio by SamSeen.
category: Mobile Setup
publishedDate: 2026-12-24
---

Build and test **GameStudio by SamSeen** games right from your phone or tablet using **Termux**, **tmux**, and **Antigravity CLI**.

## 1. Install Termux (Android)

Install **Termux** from F-Droid (avoid outdated Play Store builds). On iPad or iOS, use an SSH client connected to a remote Linux/macOS machine.

Update your packages first:

```bash
pkg update && pkg upgrade -y
```

## 2. Install tmux, Git, and Node.js

```bash
pkg install -y tmux git nodejs-lts curl
```

**Why tmux?** If you switch apps to preview your game in the browser, Android may pause your terminal. Running inside **tmux** keeps your AI agent and Vite server alive.

Start a named session:

```bash
tmux new -s gamestudio
```

To re-open your session anytime later:

```bash
tmux attach -t gamestudio
```

## 3. Install & Sign In to Antigravity (`agy`)

Antigravity is Google's AI coding agent for your terminal. If you do not have `agy` installed yet:

1. Check if it is already installed:

```bash
agy --version
```

2. If you see `command not found`, install it using Google Antigravity's official CLI installer for your platform (Linux/macOS/Termux) from your Antigravity account/docs page, then restart your terminal.

3. Launch Antigravity and follow the one-time browser sign-in prompt:

```bash
agy
```

Once signed in, `agy` is ready inside your `gamestudio` tmux session.

### Resume Your Last Conversation

Instead of starting a brand-new chat every time you come back, continue right where you left off:

```bash
agy -c
```

Or, while inside Antigravity, type **`/resume`** to pick from your past sessions.

If you are connecting over SSH from a tablet or phone to your computer, run `tmux new -s gamestudio` on the host machine first so your Antigravity session persists if your screen locks.

## 4. Clone GameStudio & Start Building

```bash
git clone https://github.com/SamSeenX/GameStudio.git my-game
cd my-game
npm install
```

Open a second tmux window (`Ctrl+b` then `c`) to run your game:

```bash
npm run dev
```

Or simply ask Antigravity **"run the game"** and open the local link in your mobile browser.

## Helpful tmux Shortcuts

- `Ctrl+b` then `c` — Open a new terminal window (one for AI, one for Vite)
- `Ctrl+b` then `n` — Switch to the next window
- `Ctrl+b` then `d` — Detach safely while everything keeps running

## New to Terminal Commands?

Check the [Linux, Termux & tmux Cheat Sheet](/items/linux-tmux-cheatsheet/) for quick copy-paste references like `ls`, `cd`, `mkdir`, and `npm`.
