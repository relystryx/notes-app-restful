const ACCENT_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#f59e0b',
  '#10b981',
  '#0ea5e9',
];

// Warna aksen dipilih deterministik dari id agar setiap catatan punya identitas
// warna yang konsisten di setiap render.
function pickAccent(id = '') {
  const hash = [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return ACCENT_COLORS[hash % ACCENT_COLORS.length];
}

class NoteItem extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._note = null;
  }

  set note(value) {
    this._note = value;
    this.render();
  }

  get note() {
    return this._note;
  }

  formatDate(isoString) {
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long' }).format(date);
  }

  // composed: true agar event menembus shadow boundary menuju orkestrator di
  // index.js, yang memutuskan pemanggilan API (hapus/arsip/unarsip).
  emit(eventName) {
    this.dispatchEvent(
      new CustomEvent(eventName, {
        detail: { id: this._note.id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  attachListeners() {
    this.shadowRoot
      .querySelector('.action--delete')
      .addEventListener('click', () => this.emit('note-delete'));

    this.shadowRoot
      .querySelector('.action--archive')
      .addEventListener('click', () =>
        this.emit(this._note.archived ? 'note-unarchive' : 'note-archive'),
      );
  }

  render() {
    if (!this._note) return;

    this.style.setProperty('--accent', pickAccent(this._note.id));

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          height: 100%;
        }

        article {
          position: relative;
          height: 100%;
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          padding: var(--space-5);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
          transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
        }

        /* Batang aksen di tepi atas kartu */
        article::before {
          content: '';
          position: absolute;
          inset: 0 0 auto 0;
          height: 4px;
          background: var(--accent);
        }

        article:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: color-mix(in srgb, var(--accent) 40%, var(--color-border));
        }

        .date {
          align-self: flex-start;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--accent);
          background: color-mix(in srgb, var(--accent) 12%, transparent);
          padding: var(--space-1) var(--space-3);
          border-radius: var(--radius-full);
        }

        .title {
          margin: 0;
          font-size: 1.12rem;
          font-weight: 700;
          color: var(--color-heading);
          letter-spacing: -0.01em;
          word-break: break-word;
        }

        .body {
          margin: 0;
          flex: 1;
          font-size: 0.94rem;
          color: var(--color-text-muted);
          white-space: pre-line;
          word-break: break-word;
        }

        .actions {
          display: flex;
          gap: var(--space-2);
          margin-top: var(--space-2);
          padding-top: var(--space-3);
          border-top: 1px solid var(--color-border);
        }

        button {
          flex: 1;
          font-family: var(--font-base);
          font-size: 0.82rem;
          font-weight: 600;
          padding: var(--space-2) var(--space-3);
          border-radius: var(--radius-sm);
          border: 1px solid var(--color-border);
          background: var(--color-surface-muted);
          color: var(--color-text);
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }

        .action--archive:hover {
          background: var(--color-primary-soft);
          border-color: var(--color-primary);
          color: var(--color-primary-dark);
        }

        .action--delete:hover {
          background: var(--color-danger-soft);
          border-color: var(--color-danger);
          color: var(--color-danger);
        }
      </style>

      <article>
        <span class="date"></span>
        <h3 class="title"></h3>
        <p class="body"></p>
        <div class="actions">
          <button type="button" class="action--archive">
            ${this._note.archived ? 'Pindahkan dari Arsip' : 'Arsipkan'}
          </button>
          <button type="button" class="action--delete">Hapus</button>
        </div>
      </article>
    `;

    this.shadowRoot.querySelector('.title').textContent = this._note.title;
    this.shadowRoot.querySelector('.body').textContent = this._note.body;
    this.shadowRoot.querySelector('.date').textContent = this.formatDate(
      this._note.createdAt,
    );

    this.attachListeners();
  }
}

customElements.define('note-item', NoteItem);
