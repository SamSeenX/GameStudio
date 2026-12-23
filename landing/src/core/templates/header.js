/**
 * Header Sub-Template
 * Cozy pastel header with GameStudio logo and pastel palette swatches.
 */

import { getNavHtml } from './nav.js'

export function getHeaderHtml(currentPath = '/') {
  const navHtml = getNavHtml(currentPath)

  return `<header class="site-header">
  <div class="header-container">
    <a href="/" class="brand-logo" aria-label="GameStudio by SamSeen Home">
      <span aria-hidden="true" style="font-size: 20px;">🎮</span>
      <span class="logo-text">GameStudio</span>
    </a>
    ${navHtml}
    <div class="header-actions">
      <div class="theme-switcher-pill" role="group" aria-label="Pastel Theme Switcher">
        <button type="button" class="theme-swatch-btn" data-theme="paper" title="Peach Cream" aria-label="Switch to Peach Cream theme" aria-pressed="true" style="--swatch-bg: #ffd6ba; --swatch-accent: #e86387;"></button>
        <button type="button" class="theme-swatch-btn" data-theme="expressive" title="Mint Matcha" aria-label="Switch to Mint Matcha theme" aria-pressed="false" style="--swatch-bg: #c6f3df; --swatch-accent: #2ea87f;"></button>
        <button type="button" class="theme-swatch-btn" data-theme="graphite" title="Lavender Cloud" aria-label="Switch to Lavender Cloud theme" aria-pressed="false" style="--swatch-bg: #e8dfff; --swatch-accent: #7f63d8;"></button>
      </div>
      <button id="mobile-menu-btn" class="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>
  </div>
</header>`
}
