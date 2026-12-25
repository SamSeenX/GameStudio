---
id: setup-claude-code-mobile
title: Set Up Claude Code on Mobile & Tablet with tmux
tagline: Run Claude Code inside Termux and tmux to build Vite and Three.js games from your phone or tablet.
description: Beginner-friendly guide to installing Termux, tmux, Node.js, and Claude Code CLI on Android mobile or tablet to build games with GameStudio by SamSeen.
category: Mobile Setup
publishedDate: 2026-12-24
---

Use **Claude Code** on your phone or tablet with **Termux** and **tmux** to build and test **GameStudio by SamSeen** games anywhere.

## 1. Install Termux (Android)

Download **Termux** from F-Droid so you get current packages. On iPad or iOS, connect over SSH to a Linux/macOS computer.

Update packages first:

```bash
pkg update && pkg upgrade -y
```

## 2. Install tmux, Git, and Node.js

```bash
pkg install -y tmux git nodejs-lts curl
```

**Why tmux?** **tmux** keeps Claude Code and your Vite dev server alive even when you switch to your mobile browser to playtest your game.

Start a session:

```bash
tmux new -s gamestudio
```

To jump back in later:

```bash
tmux attach -t gamestudio
```

## 3. Install & Sign In to Claude Code (`claude`)

If you do not have Claude Code installed yet, install it globally with `npm` (included with Node.js from Step 2):

```bash
npm install -g @anthropic-ai/claude-code
```

Verify it installed cleanly:

```bash
claude --version
```

Launch Claude Code and follow the one-time sign-in prompt (you will need a Claude account or Anthropic API key):

```bash
claude
```

If `claude` says `command not found`, close and reopen Termux (or run `source ~/.bashrc`) so your PATH updates.

### Resume Your Last Conversation

Instead of starting a brand-new chat every time you come back, continue right where you left off:

```bash
claude -c
```

Or pick from your past sessions with:

```bash
claude --resume
```

## 4. Clone GameStudio & Start Building

```bash
git clone https://github.com/SamSeenX/GameStudio.git my-game
cd my-game
npm install
claude
```

Claude Code automatically reads `CLAUDE.md`, `AGENTS.md`, and `docs/RULES.md`. Say **"run the game"** to start Vite, or paste the one-click starter prompt from the home page.

## Helpful tmux Shortcuts

- `Ctrl+b` then `c` — Create a second window for `npm run dev`
- `Ctrl+b` then `n` — Switch between Claude Code and your dev server
- `Ctrl+b` then `d` — Detach without stopping your running game

## New to Terminal Commands?

Check the [Linux, Termux & tmux Cheat Sheet](/items/linux-tmux-cheatsheet/) for quick copy-paste references like `ls`, `cd`, `mkdir`, and `npm`.
