class NoteFooter extends HTMLElement {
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

  render() {
    const year = new Date().getFullYear();

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: var(--color-surface);
          border-top: 1px solid var(--color-border);
        }

        .footer {
          max-width: var(--content-max);
          margin: 0 auto;
          padding: var(--space-6) var(--space-4);
          text-align: center;
          color: var(--color-text-muted);
          font-size: 0.85rem;
        }

        .brand {
          font-weight: 600;
          color: var(--color-heading);
        }

        .meta {
          margin-top: var(--space-1);
          font-size: 0.78rem;
          color: var(--color-text-subtle);
        }
      </style>

      <footer class="footer">
        <div>&copy; ${year} <span class="brand">${this.brand}</span></div>
        <p class="meta">Dibuat dengan vanilla JavaScript &amp; Web Component.</p>
      </footer>
    `;
  }
}

customElements.define('note-footer', NoteFooter);
