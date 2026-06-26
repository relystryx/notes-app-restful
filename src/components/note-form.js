import { validateTitle, validateBody } from '../utils/validator';

class NoteForm extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._submitting = false;
  }

  connectedCallback() {
    this.render();
    this.cacheElements();
    this.attachListeners();
    this.updateSubmitState();
  }

  cacheElements() {
    this.form = this.shadowRoot.querySelector('form');
    this.titleInput = this.shadowRoot.querySelector('#title');
    this.bodyInput = this.shadowRoot.querySelector('#body');
    this.titleError = this.shadowRoot.querySelector('#title-error');
    this.bodyError = this.shadowRoot.querySelector('#body-error');
    this.submitButton = this.shadowRoot.querySelector('button[type="submit"]');
  }

  attachListeners() {
    this.titleInput.addEventListener('input', () =>
      this.handleFieldInput('title'),
    );
    this.bodyInput.addEventListener('input', () =>
      this.handleFieldInput('body'),
    );
    this.form.addEventListener('submit', (event) => this.handleSubmit(event));
  }

  handleFieldInput(field) {
    const isTitle = field === 'title';
    const input = isTitle ? this.titleInput : this.bodyInput;
    const errorEl = isTitle ? this.titleError : this.bodyError;
    const result = isTitle
      ? validateTitle(input.value)
      : validateBody(input.value);

    input.setCustomValidity(result.valid ? '' : result.message);
    errorEl.textContent = result.valid ? '' : result.message;
    input.setAttribute('aria-invalid', String(!result.valid));

    this.updateSubmitState();
  }

  isFormValid() {
    return (
      validateTitle(this.titleInput.value).valid &&
      validateBody(this.bodyInput.value).valid
    );
  }

  updateSubmitState() {
    if (this._submitting) return;
    this.submitButton.disabled = !this.isFormValid();
  }

  // Dipanggil index.js selama POST berlangsung: mengunci input dan memberi
  // umpan balik. Form baru di-reset oleh index.js setelah POST sukses.
  setSubmitting(isSubmitting) {
    this._submitting = isSubmitting;
    this.titleInput.disabled = isSubmitting;
    this.bodyInput.disabled = isSubmitting;
    this.submitButton.disabled = isSubmitting;
    this.submitButton.textContent = isSubmitting
      ? 'Menyimpan…'
      : '+ Tambah Catatan';

    if (!isSubmitting) this.updateSubmitState();
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this._submitting || !this.isFormValid()) return;

    const note = {
      title: this.titleInput.value.trim(),
      body: this.bodyInput.value.trim(),
    };

    this.dispatchEvent(
      new CustomEvent('note-add', {
        detail: note,
        bubbles: true,
        composed: true,
      }),
    );
  }

  resetForm() {
    this.form.reset();
    this.titleError.textContent = '';
    this.bodyError.textContent = '';
    this.titleInput.removeAttribute('aria-invalid');
    this.bodyInput.removeAttribute('aria-invalid');
    this.updateSubmitState();
    this.titleInput.focus();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; }

        form {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          padding: var(--space-6);
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        label {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--color-heading);
        }

        input,
        textarea {
          width: 100%;
          font-family: var(--font-base);
          font-size: 0.95rem;
          color: var(--color-text);
          padding: var(--space-3) var(--space-4);
          background: var(--color-surface-muted);
          border: 1.5px solid var(--color-border);
          border-radius: var(--radius-sm);
          transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
        }

        input::placeholder,
        textarea::placeholder { color: var(--color-text-subtle); }

        textarea {
          resize: vertical;
          min-height: 120px;
        }

        input:focus,
        textarea:focus {
          outline: none;
          background: var(--color-surface);
          border-color: var(--color-primary);
          box-shadow: 0 0 0 4px var(--color-primary-soft);
        }

        input[aria-invalid='true'],
        textarea[aria-invalid='true'] {
          border-color: var(--color-danger);
          background: var(--color-danger-soft);
        }

        .error {
          min-height: 1.1em;
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--color-danger);
        }

        button[type='submit'] {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: var(--space-2);
          font-family: var(--font-base);
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          background: var(--gradient-brand);
          border: none;
          border-radius: var(--radius-sm);
          padding: var(--space-3) var(--space-6);
          cursor: pointer;
          box-shadow: var(--shadow-sm);
          transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
        }

        button[type='submit']:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        button[type='submit']:disabled {
          background: var(--color-disabled);
          cursor: not-allowed;
          box-shadow: none;
        }

        @media (max-width: 600px) {
          form { padding: var(--space-5); }
          button[type='submit'] { align-self: stretch; justify-content: center; }
        }
      </style>

      <form novalidate>
        <div class="field">
          <label for="title">Judul</label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Judul catatan"
            autocomplete="off"
            aria-describedby="title-error"
          />
          <span class="error" id="title-error" role="alert" aria-live="polite"></span>
        </div>

        <div class="field">
          <label for="body">Isi Catatan</label>
          <textarea
            id="body"
            name="body"
            placeholder="Tuliskan isi catatan di sini..."
            aria-describedby="body-error"
          ></textarea>
          <span class="error" id="body-error" role="alert" aria-live="polite"></span>
        </div>

        <button type="submit">+ Tambah Catatan</button>
      </form>
    `;
  }
}

customElements.define('note-form', NoteForm);
