---
id: publish-cloudflare-pages
title: Publish Your Game Free on Cloudflare Pages
tagline: Step-by-step beginner guide to putting your GameStudio game online for free using GitHub and the deploy branch.
description: Detailed beginner-friendly tutorial showing how to publish a GameStudio by SamSeen game for free on Cloudflare Pages by importing the deploy branch from GitHub.
category: Deployment
publishedDate: 2026-12-24
---

Put your game on a real shareable website link for **$0/month** with **Cloudflare Pages** (free tier includes unlimited bandwidth and fast global hosting).

This guide uses the **dual-branch setup** built into **GameStudio by SamSeen**:

- **`main` branch** — Your safe everyday workspace. Saving here **never** triggers a website rebuild.
- **`deploy` branch** — Your live website branch. Cloudflare Pages only publishes when you update `deploy` (by saying **"save and deploy"**).

## Step 1: Make Sure Your Game Is on GitHub

1. Create a free account at **github.com** if you do not have one yet.
2. Push your game repository to GitHub (if you created it from the template on GitHub, it is already there).
3. Double-check that your repo has a **`main`** branch.

## Step 2: Create the `deploy` Branch (One Time Only)

In your terminal (or ask your AI agent **"create my deploy branch"**), run:

```bash
git checkout -b deploy main
```

Push that new `deploy` branch to GitHub:

```bash
git push -u origin deploy
```

Switch back to `main` so you keep working safely there:

```bash
git checkout main
```

Now GitHub has both **`main`** and **`deploy`**.

## Step 3: Create a Free Cloudflare Account

1. Open **dash.cloudflare.com** in your browser.
2. Sign up for a **free** account and verify your email.
3. No credit card is needed for Cloudflare Pages.

## Step 4: Connect Your GitHub Repo to Cloudflare Pages

1. In the left sidebar of the Cloudflare Dashboard, click **Workers & Pages**.
2. Click the blue **Create** button.
3. Switch to the **Pages** tab.
4. Click **Connect to Git** and choose **GitHub**.
5. Approve Cloudflare to see your game repository, select your repo, and click **Begin setup**.

## Step 5: Enter the Exact Build Settings

Fill in the form with these exact values:

- **Project name:** Any short name you like (for example `my-cool-game`)
- **Production branch:** `deploy` *(important — pick `deploy`, not `main`)*
- **Framework preset:** `None`
- **Build command:** `npm run build:web`
- **Build output directory:** `dist`
- **Root directory:** Leave blank

Click **Save and Deploy**.

Cloudflare will build your cozy landing page at `/` and your playable game at `/play/`. In about 1 to 2 minutes, you will get a free live link like `https://my-cool-game.pages.dev`!

> Want **only** the game at `/` with no landing page? Change the **Build command** to `npm run build`.

## Step 6: Optional — Turn Off Extra Preview Builds

By default, Cloudflare builds previews for every branch push. To keep things super clean and save build minutes:

1. Open your project in **Workers & Pages**.
2. Go to **Settings** → **Builds & deployments**.
3. Under **Preview deployments**, choose **None** (only `deploy` will build).

## Step 7: Updating Your Live Game Later

Whenever you finish a new feature and want players to see it online:

1. Tell your AI agent **"save and deploy"**, or run manually:

```bash
git checkout deploy && git merge --ff-only main && git push origin deploy && git checkout main
```

2. Cloudflare Pages automatically detects the push to `deploy` and updates your live link in under 2 minutes.

## Troubleshooting Quick Checks

- **Blank page on `/play/`?** Make sure **Build command** is `npm run build:web` (not `npm run build`).
- **Site did not update?** Check that you pushed to **`deploy`**, not just `main`.
- **Want your own `.com` or `.dev` domain?** Open your project in Cloudflare Pages → **Custom domains** → **Set up a custom domain**.
