import { toggleTheme, getCurrentTheme } from '../utils/theme';

class AppBar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['brand'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue) {
      this.render();
    }
  }

  get brand() {
    return this.getAttribute('brand') || 'Notes';
  }

  // Ikon mencerminkan tema tujuan: bulan saat terang (klik untuk gelap), dan
  // matahari saat gelap (klik untuk terang).
  themeIcon() {
    return getCurrentTheme() === 'dark' ? '☀️' : '🌙';
  }

  handleThemeToggle() {
    toggleTheme();
    const button = this.shadowRoot.querySelector('.theme-toggle');
    button.textContent = this.themeIcon();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: sticky;
          top: 0;
          z-index: 20;
          background: var(--gradient-brand);
          color: #ffffff;
          box-shadow: var(--shadow-md);
        }

        .bar {
          max-width: var(--content-max);
          margin: 0 auto;
          padding: var(--space-5) var(--space-4);
          display: flex;
          align-items: center;
          gap: var(--space-4);
        }

        .logo {
          flex-shrink: 0;
          width: 46px;
          height: 46px;
          display: grid;
          place-items: center;
          font-size: 1.5rem;
          background: rgba(255, 255, 255, 0.18);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: var(--radius-md);
          backdrop-filter: blur(4px);
        }

        .titles {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .brand {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .tagline {
          margin: 0;
          font-size: 0.85rem;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.82);
        }

        .theme-toggle {
          margin-left: auto;
          flex-shrink: 0;
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          font-size: 1.2rem;
          color: #ffffff;
          background: rgba(255, 255, 255, 0.16);
          border: 1px solid rgba(255, 255, 255, 0.28);
          border-radius: var(--radius-full);
          cursor: pointer;
          transition: transform 0.15s ease, background 0.15s ease;
        }

        .theme-toggle:hover {
          transform: translateY(-2px) scale(1.05);
          background: rgba(255, 255, 255, 0.26);
        }

        @media (max-width: 600px) {
          .bar { padding: var(--space-4) var(--space-3); }
          .brand { font-size: 1.25rem; }
          .tagline { font-size: 0.78rem; }
          .logo { width: 40px; height: 40px; font-size: 1.3rem; }
        }
      </style>

      <header class="bar">
        <span class="logo" aria-hidden="true">📝</span>
        <div class="titles">
          <h1 class="brand">${this.brand}</h1>
          <p class="tagline">Simpan ide, tugas, dan rencana Anda dalam satu tempat.</p>
        </div>
        <button
          type="button"
          class="theme-toggle"
          aria-label="Ubah tema terang atau gelap"
        >${this.themeIcon()}</button>
      </header>
    `;

    this.shadowRoot
      .querySelector('.theme-toggle')
      .addEventListener('click', () => this.handleThemeToggle());
  }
}

customElements.define('app-bar', AppBar);
