import './styles/variables.css';
import './styles/main.css';
import './components';
import {
  getNotes,
  getArchivedNotes,
  createNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from './api/notes-api';
import { showSuccess, showError, confirmDelete } from './utils/alert';
import { animateCardsIn, animateRemove } from './utils/animation';
import { initTheme } from './utils/theme';

// Terapkan tema sedini mungkin agar tidak ada kedipan warna saat halaman dimuat.
initTheme();

const loadingElement = document.querySelector('loading-indicator');
const notesListElement = document.querySelector('notes-list');
const noteFormElement = document.querySelector('note-form');
const listTitleElement = document.querySelector('#list-title');

let activeTab = 'active';

// Indikator loading dikontrol terpusat memakai penghitung request aktif, agar
// overlay tetap tampil saat ada beberapa request bersamaan dan baru hilang
// ketika semuanya selesai (baik sukses maupun gagal).
let pendingRequests = 0;

function setLoading(isLoading) {
  pendingRequests = isLoading
    ? pendingRequests + 1
    : Math.max(0, pendingRequests - 1);
  loadingElement.toggleAttribute('active', pendingRequests > 0);
}

async function withLoading(task) {
  setLoading(true);
  try {
    return await task();
  } finally {
    setLoading(false);
  }
}

function sortByNewest(notes) {
  return [...notes].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
}

// Event yang menembus shadow DOM ter-retarget ke <notes-list> pada event.target,
// jadi elemen kartu asli dicari lewat composedPath untuk keperluan animasi.
function findCard(event) {
  return event
    .composedPath()
    .find((node) => node.nodeType === 1 && node.tagName === 'NOTE-ITEM');
}

async function loadNotes() {
  try {
    const notes = await withLoading(() =>
      activeTab === 'archived' ? getArchivedNotes() : getNotes(),
    );
    notesListElement.tab = activeTab;
    notesListElement.notes = sortByNewest(notes);
  } catch (error) {
    showError(error.message);
  }
}

async function handleAddNote(detail) {
  noteFormElement.setSubmitting(true);
  try {
    await withLoading(() => createNote(detail));
    showSuccess('Catatan berhasil ditambahkan.');
    noteFormElement.setSubmitting(false);
    noteFormElement.resetForm();
    await loadNotes();
  } catch (error) {
    noteFormElement.setSubmitting(false);
    showError(error.message);
  }
}

async function handleDelete(event) {
  const confirmed = await confirmDelete();
  if (!confirmed) return;

  try {
    await animateRemove(findCard(event));
    await withLoading(() => deleteNote(event.detail.id));
    showSuccess('Catatan berhasil dihapus.');
    await loadNotes();
  } catch (error) {
    showError(error.message);
  }
}

async function handleArchiveToggle(event, shouldArchive) {
  try {
    await animateRemove(findCard(event));
    await withLoading(() =>
      shouldArchive
        ? archiveNote(event.detail.id)
        : unarchiveNote(event.detail.id),
    );
    showSuccess(
      shouldArchive
        ? 'Catatan dipindahkan ke arsip.'
        : 'Catatan dikembalikan dari arsip.',
    );
    await loadNotes();
  } catch (error) {
    showError(error.message);
  }
}

// Orkestrasi terpusat: semua aksi dari Web Component ditangani di satu tempat.
document.addEventListener('note-add', (event) => handleAddNote(event.detail));
document.addEventListener('note-delete', handleDelete);
document.addEventListener('note-archive', (event) =>
  handleArchiveToggle(event, true),
);
document.addEventListener('note-unarchive', (event) =>
  handleArchiveToggle(event, false),
);

document.addEventListener('tab-change', (event) => {
  activeTab = event.detail.tab;
  listTitleElement.textContent =
    activeTab === 'archived' ? 'Catatan Arsip' : 'Catatan Aktif';
  loadNotes();
});

document.addEventListener('notes-rendered', (event) => {
  animateCardsIn(event.detail.items);
});

loadNotes();
