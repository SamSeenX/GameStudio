---
id: setup-opencode-mobile
title: Set Up OpenCode on Mobile & Tablet with tmux
tagline: Run OpenCode inside Termux and tmux to build cozy 3D and 2D games on your phone or tablet.
description: Complete beginner guide to installing Termux, tmux, Node.js, and OpenCode CLI on Android mobile or tablet to build Vite and Three.js games with GameStudio by SamSeen.
category: Mobile Setup
publishedDate: 2026-12-24
---

Run **OpenCode** right from your phone or tablet inside **Termux** and **tmux** to build **GameStudio by SamSeen** games on the go.

## 1. Install Termux (Android)

Install **Termux** from F-Droid for up-to-date packages. On iPad or iOS, use an SSH client pointing to a remote Linux/macOS machine.

Update Termux packages first:

```bash
pkg update && pkg upgrade -y
```

## 2. Install tmux, Git, and Node.js

```bash
pkg install -y tmux git nodejs-lts curl
```

**Why tmux?** **tmux** keeps OpenCode and your local Vite game server running when you switch between the terminal and your mobile browser.

Start a session:

```bash
tmux new -s gamestudio
```

To re-attach after switching apps or restarting your terminal:

```bash
tmux attach -t gamestudio
```

## 3. Install & Sign In to OpenCode (`opencode`)

If you do not have OpenCode installed yet, run the official installer script:

```bash
curl -fsSL https://opencode.ai/install | bash
```

Reload your shell so your terminal finds the new `opencode` command:

```bash
source ~/.bashrc
```

Verify it installed cleanly:

```bash
opencode --version
```

Launch OpenCode and choose your AI provider or sign in when prompted:

```bash
opencode
```

If `opencode` still says `command not found`, close and reopen Termux to refresh your PATH.

### Resume Your Last Conversation

Instead of starting a brand-new chat every time you come back, continue right where you left off:

```bash
opencode -c
```

You can also use the full flag:

```bash
opencode --continue
```

## 4. Clone GameStudio & Start Building

```bash
git clone https://github.com/SamSeenX/GameStudio.git my-game
cd my-game
npm install
opencode
```

OpenCode picks up `AGENTS.md` and `docs/RULES.md` automatically. Paste the starter prompt from the home page or say **"run the game"** to start playing locally.

## Helpful tmux Shortcuts

- `Ctrl+b` then `c` — Open a new window for `npm run dev`
- `Ctrl+b` then `n` — Cycle between OpenCode and your game server
- `Ctrl+b` then `d` — Detach safely while everything stays running

## New to Terminal Commands?

Check the [Linux, Termux & tmux Cheat Sheet](/items/linux-tmux-cheatsheet/) for quick copy-paste references like `ls`, `cd`, `mkdir`, and `npm`.
