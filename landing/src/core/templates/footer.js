/**
 * Footer Sub-Template
 */

export function getFooterHtml() {
  const currentYear = new Date().getFullYear()
  return `<footer class="site-footer">
  <div class="footer-container">
    <div class="footer-brand">
      <div class="footer-logo">
        <span aria-hidden="true">🎮</span>
        <span>GameStudio by SamSeen</span>
      </div>
      <p class="footer-tagline">A cozy starter kit for making fast, fun games.</p>
    </div>
    <nav class="footer-links" aria-label="Footer Navigation">
      <a href="/">Home</a>
      <a href="/about.html">About</a>
      <a href="/changelog.html">Changelog</a>
      <a href="https://ssg.samseen.dev" target="_blank" rel="noopener noreferrer">VanillaSSG ↗</a>
      <a href="https://github.com/SamSeenX/GameStudio" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </nav>
  </div>
  <div class="footer-bottom">
    <p class="footer-credit">
      <span>&copy; ${currentYear} GameStudio by SamSeen. Made with care for young builders.</span>
    </p>
    <div class="footer-legal">
      <a href="https://github.com/SamSeenX/ZenIMG" target="_blank" rel="noopener noreferrer">ZenIMG ↗</a>
      <a href="https://github.com/SamSeenX/GameStudio/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MIT License ↗</a>
    </div>
  </div>
</footer>`
}
