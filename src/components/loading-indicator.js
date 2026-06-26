class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['active'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  get active() {
    return this.hasAttribute('active');
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: ${this.active ? 'grid' : 'none'};
          position: fixed;
          inset: 0;
          z-index: 50;
          place-items: center;
          background: var(--color-overlay);
          backdrop-filter: blur(2px);
        }

        .box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-6);
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .spinner {
          width: 44px;
          height: 44px;
          border: 4px solid var(--color-primary-soft);
          border-top-color: var(--color-primary);
          border-radius: var(--radius-full);
          animation: spin 0.7s linear infinite;
        }

        .label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--color-heading);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>

      <div class="box" role="status" aria-live="polite">
        <div class="spinner" aria-hidden="true"></div>
        <span class="label">Memuat…</span>
      </div>
    `;
  }
}

customElements.define('loading-indicator', LoadingIndicator);
