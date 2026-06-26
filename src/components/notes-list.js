class NotesList extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._notes = [];
    this._tab = 'active';
  }

  set notes(value) {
    this._notes = Array.isArray(value) ? value : [];
    this.render();
  }

  get notes() {
    return this._notes;
  }

  set tab(value) {
    this._tab = value;
  }

  renderEmptyState() {
    const isArchived = this._tab === 'archived';
    const empty = document.createElement('div');
    empty.className = 'empty';
    empty.innerHTML = `
      <div class="empty__icon" aria-hidden="true">${isArchived ? '📦' : '🗒️'}</div>
      <p class="empty__title">${
        isArchived ? 'Belum ada catatan terarsip' : 'Belum ada catatan'
      }</p>
      <p class="empty__text">${
        isArchived
          ? 'Catatan yang Anda arsipkan akan muncul di sini.'
          : 'Tambahkan catatan pertama Anda melalui formulir di atas.'
      }</p>
    `;
    this.shadowRoot.appendChild(empty);
  }

  renderGrid() {
    const count = document.createElement('p');
    count.className = 'count';
    count.textContent = `${this._notes.length} catatan`;
    this.shadowRoot.appendChild(count);

    const grid = document.createElement('div');
    grid.className = 'grid';

    const items = this._notes.map((note) => {
      const item = document.createElement('note-item');
      item.note = note;
      grid.appendChild(item);
      return item;
    });

    this.shadowRoot.appendChild(grid);

    // Bawa referensi elemen kartu agar index.js dapat menganimasikannya
    // (logika animasi tetap terisolasi di orkestrator).
    this.dispatchEvent(
      new CustomEvent('notes-rendered', {
        detail: { items },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }

        .count {
          margin: 0 0 var(--space-4);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--color-text-muted);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: var(--space-4);
        }

        .empty {
          text-align: center;
          padding: var(--space-8) var(--space-5);
          color: var(--color-text-muted);
          background: var(--color-surface);
          border: 1px dashed var(--color-border);
          border-radius: var(--radius-lg);
        }

        .empty__icon { font-size: 2.4rem; }

        .empty__title {
          margin: var(--space-3) 0 var(--space-1);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--color-heading);
        }

        .empty__text { margin: 0; font-size: 0.9rem; }
      </style>
    `;

    if (this._notes.length === 0) {
      this.renderEmptyState();
      return;
    }

    this.renderGrid();
  }
}

customElements.define('notes-list', NotesList);
