// Manajemen tema terang/gelap. Tema diterapkan sebagai atribut `data-theme`
// pada elemen <html>, sehingga seluruh CSS custom property (yang menembus
// shadow DOM) ikut berubah dan setiap Web Component otomatis mengikuti tema.

const STORAGE_KEY = 'notes-theme';
const THEME_LIGHT = 'light';
const THEME_DARK = 'dark';

// Prioritas: pilihan tersimpan pengguna, lalu preferensi sistem sebagai default.
export function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === THEME_LIGHT || saved === THEME_DARK) return saved;

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? THEME_DARK : THEME_LIGHT;
}

export function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

export function initTheme() {
  applyTheme(getInitialTheme());
}

// Tukar tema, simpan pilihan, dan kembalikan tema baru agar pemanggil bisa
// memperbarui ikon tombol.
export function toggleTheme() {
  const next = getCurrentTheme() === THEME_DARK ? THEME_LIGHT : THEME_DARK;
  localStorage.setItem(STORAGE_KEY, next);
  applyTheme(next);
  return next;
}
