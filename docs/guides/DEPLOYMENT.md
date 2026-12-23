# Deployment Guide (Cloudflare Pages Recommended)

GameStudio recommends **Cloudflare Pages** with a **dual-branch setup** (`main` + `deploy`) so daily saves never waste build minutes.

## Why Dual-Branch (`main` + `deploy`)?

- **`main` branch:** Holds every saved feature, milestone, and git tag. Routine commits and merges to `main` **never** trigger a live deploy.
- **`deploy` branch:** Connected to your host's production builds. Only updates when you explicitly say **"save and deploy"**.

## 1. Cloudflare Pages (Recommended)

Free tier includes unlimited bandwidth and fast global edge hosting.

### One-Time Setup
1. Push your repo to GitHub.
2. Create the `deploy` branch from `main` once:
   ```bash
   git checkout -b deploy main
   git push -u origin deploy
   git checkout main
   ```
3. In the Cloudflare Dashboard, go to **Workers & Pages -> Create -> Pages -> Connect to Git** and pick your repository.
4. Use these exact build settings:
   - **Production branch:** `deploy`
   - **Framework preset:** `None`
   - **Build command:** `npm run build:web`
   - **Build output directory:** `dist`
5. Turn off preview deployments for `main` (optional) in **Settings -> Builds & deployments** if you want zero extra builds on saves.
6. Click **Save and Deploy**. Your cozy landing page is now live at `/` and your game is live at `/play/`.

> Want only the game at `/` with no landing page? Change the build command to `npm run build`.

## 2. How **"save and deploy"** Works (AI Agent Flow)

When the user says **"save and deploy"**:
1. Finish the normal **"save"** check on `main` (folder hygiene, 200-line rule, merge active feature branch into `main`, tag milestone).
2. Run `npm run build:web` locally and confirm zero errors.
3. Sync `main` into `deploy` and push:
   ```bash
   git checkout deploy
   git merge --ff-only main
   git push origin deploy
   git checkout main
   ```
4. Cloudflare automatically detects the push to `deploy` and publishes the live site.
5. Remind the user to delete any old feature branch or keep it if they want to iterate more.

## 3. Alternative Hosts (Optional)

You can use the same `deploy` branch and build output with other hosts if preferred:

### Netlify
- **Production branch:** `deploy`
- **Build command:** `npm run build:web`
- **Publish directory:** `dist`

### Vercel
- **Production branch:** `deploy` (Settings -> Git -> Production Branch)
- **Framework preset:** `Other`
- **Build command:** `npm run build:web`
- **Output directory:** `dist`

Note: Both Netlify and Vercel have monthly bandwidth/build caps on free tiers, which is why **Cloudflare Pages** is our default recommendation for games with media and repeated updates.
