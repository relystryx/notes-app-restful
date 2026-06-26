// Navigasi tab antara catatan aktif dan terarsip. Saat tab dipilih, komponen
// meng-emit event `tab-change` yang ditangani index.js untuk memuat ulang data.
const TABS = [
  { value: 'active', label: 'Catatan Aktif' },
  { value: 'archived', label: 'Catatan Arsip' },
];

class NoteTabs extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._activeTab = 'active';
  }

  connectedCallback() {
    this.render();
  }

  get activeTab() {
    return this._activeTab;
  }

  selectTab(value) {
    if (value === this._activeTab) return;
    this._activeTab = value;
    this.render();

    this.dispatchEvent(
      new CustomEvent('tab-change', {
        detail: { tab: value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }

        .tabs {
          display: inline-flex;
          gap: var(--space-1);
          padding: var(--space-1);
          margin-bottom: var(--space-5);
          background: var(--color-surface-muted);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
        }

        button {
          font-family: var(--font-base);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--color-text-muted);
          background: transparent;
          border: none;
          border-radius: var(--radius-full);
          padding: var(--space-2) var(--space-5);
          cursor: pointer;
          transition: background 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
        }

        button:hover { color: var(--color-heading); }

        button[aria-selected='true'] {
          color: #ffffff;
          background: var(--gradient-brand);
          box-shadow: var(--shadow-sm);
        }
      </style>

      <div class="tabs" role="tablist">
        ${TABS.map(
          (tab) => `
          <button
            type="button"
            role="tab"
            data-value="${tab.value}"
            aria-selected="${tab.value === this._activeTab}"
          >${tab.label}</button>
        `,
        ).join('')}
      </div>
    `;

    this.shadowRoot.querySelectorAll('button').forEach((button) => {
      button.addEventListener('click', () =>
        this.selectTab(button.dataset.value),
      );
    });
  }
}

customElements.define('note-tabs', NoteTabs);
