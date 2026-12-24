import { themeManager } from './core/theme-manager.js';
import { initPlaybookDemo } from './core/playbook-demo.js';

function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('site-nav');
  if (!menuBtn || !nav) return;

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.classList.toggle('is-active', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) {
      nav.classList.remove('is-open');
      menuBtn.classList.remove('is-active');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });
}

function initCopyButtons() {
  const copyBtn = document.getElementById('copy-cmd-btn');
  const codeEl = document.getElementById('copy-cmd-text');
  if (!copyBtn || !codeEl) return;

  copyBtn.addEventListener('click', async () => {
    const text = codeEl.innerText.trim();
    const labelEl = copyBtn.querySelector('.copy-label') || copyBtn;
    const originalText = labelEl.textContent;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback visual confirmation even if clipboard permission is restricted
    }

    labelEl.textContent = 'Copied';
    copyBtn.classList.add('is-copied');
    setTimeout(() => {
      labelEl.textContent = originalText;
      copyBtn.classList.remove('is-copied');
    }, 1800);
  });
}

const STARTER_PROMPT = [
  'As a professional, experienced game developer, use the GameStudio by SamSeen template',
  '(https://gamestudio.samseen.dev / https://github.com/SamSeenX/GameStudio) to start a new game.',
  'Follow the template rules and guides, then before writing game features, ask me:',
  '1. What my game is about,',
  '2. The vibe or art style I am going for, and',
  '3. Whether I want 3D (Three.js, default) or 2D (HTML5 Canvas).'
].join(' ');

async function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  ta.remove();
}

function initCopyTemplatePrompt() {
  const btn = document.getElementById('copy-template-btn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const labelEl = btn.querySelector('.copy-label') || btn;
    const originalText = labelEl.textContent;
    try {
      await copyText(STARTER_PROMPT);
    } catch {
      // Visual confirmation fallback if clipboard access is blocked
    }
    labelEl.textContent = 'Copied! Paste in AI';
    btn.classList.add('is-copied');
    setTimeout(() => {
      labelEl.textContent = originalText;
      btn.classList.remove('is-copied');
    }, 2200);
  });
}

function initCodeCopyButtons() {
  const blocks = document.querySelectorAll('.prose pre');
  blocks.forEach((pre) => {
    const code = pre.querySelector('code');
    if (!code || pre.querySelector('.code-copy-btn')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy command');

    btn.addEventListener('click', async () => {
      try {
        await copyText(code.textContent.trim());
      } catch {
        // Ignore clipboard errors in restricted browsers
      }
      btn.textContent = 'Copied!';
      btn.classList.add('is-copied');
      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('is-copied');
      }, 1600);
    });

    pre.appendChild(btn);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  themeManager.init();
  initMobileMenu();
  initCopyButtons();
  initCopyTemplatePrompt();
  initCodeCopyButtons();
  initPlaybookDemo();
});
