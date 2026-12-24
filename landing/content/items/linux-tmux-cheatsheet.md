---
id: linux-tmux-cheatsheet
title: Linux, Termux & tmux Cheat Sheet for Beginners
tagline: Quick copy-paste reference for ls, cd, mkdir, npm, and tmux commands when building games on mobile or tablet.
description: Beginner-friendly Linux, Unix, Termux, and tmux command cheat sheet with one-click Copy buttons for managing GameStudio projects on Android mobile, tablet, or SSH.
category: Mobile Setup
publishedDate: 2026-12-24
---

New to the terminal? Bookmark this page for quick copy-paste commands in **Termux**, **Linux**, **macOS**, or **SSH**.

## Moving Around Folders

See what files are inside the current folder:

```bash
ls -la
```

Move into a folder:

```bash
cd my-game
```

Go back up one folder:

```bash
cd ..
```

Print the full path of where you are right now:

```bash
pwd
```

## Creating & Managing Files

Create a new folder:

```bash
mkdir my-folder
```

Read a text file right in the terminal:

```bash
cat README.md
```

Copy a file:

```bash
cp old-file.txt new-file.txt
```

Rename or move a file:

```bash
mv old-name.txt new-name.txt
```

Delete a file (careful — there is no Trash bin in the terminal):

```bash
rm file-name.txt
```

## Running Your Game

Install project packages once:

```bash
npm install
```

Start the local Vite dev server:

```bash
npm run dev
```

Check folder hygiene and the 200-line per file rule:

```bash
npm run check
```

Build the landing page (`/`) and game (`/play/`):

```bash
npm run build:web
```

Stop a running server or stuck command: press **`Ctrl + c`**.

## tmux Essentials (Keep Sessions Alive)

Start a named session:

```bash
tmux new -s gamestudio
```

List running tmux sessions:

```bash
tmux ls
```

Re-open your session later:

```bash
tmux attach -t gamestudio
```

## Quick tmux Shortcuts

- **`Ctrl + b` then `c`** — Open a new window (one for AI, one for Vite)
- **`Ctrl + b` then `n`** — Switch to the next window
- **`Ctrl + b` then `p`** — Switch to the previous window
- **`Ctrl + b` then `d`** — Detach safely while everything keeps running
- **`clear`** — Clean up messy text on the terminal screen
