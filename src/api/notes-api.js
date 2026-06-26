// Lapisan akses Notes API v2 Dicoding. Seluruh komunikasi jaringan terpusat di
// sini memakai Fetch API; pemanggil cukup membungkusnya dengan try/catch.
const BASE_URL = 'https://notes-api.dicoding.dev/v2';

// Validasi dua lapis sebelum data dipakai: status HTTP (response.ok) dan field
// `status` pada body respons API. Jika gagal, lempar Error berisi pesan server.
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, options);
  const responseJson = await response.json();

  if (!response.ok || responseJson.status !== 'success') {
    throw new Error(responseJson.message || 'Terjadi kesalahan pada server.');
  }

  return responseJson;
}

export async function getNotes() {
  const { data } = await request('/notes');
  return data;
}

export async function getArchivedNotes() {
  const { data } = await request('/notes/archived');
  return data;
}

export async function createNote({ title, body }) {
  const { data } = await request('/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body }),
  });
  return data;
}

export async function deleteNote(id) {
  return request(`/notes/${id}`, { method: 'DELETE' });
}

export async function archiveNote(id) {
  return request(`/notes/${id}/archive`, { method: 'POST' });
}

export async function unarchiveNote(id) {
  return request(`/notes/${id}/unarchive`, { method: 'POST' });
}
