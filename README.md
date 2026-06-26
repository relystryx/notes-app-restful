# 📝 Notes App — RESTful API Integration

Aplikasi catatan (notes) berbasis **vanilla JavaScript** dan **Web Component** yang terintegrasi penuh dengan **RESTful API**, dibundel menggunakan **Webpack**, dan dilengkapi **tema terang/gelap**. Dibangun tanpa framework apa pun untuk menunjukkan penguasaan fundamental Front-End modern.

> Proyek ini merupakan submission kelas **Belajar Fundamental Front-End Web Development** (Dicoding Indonesia), dirancang untuk memenuhi seluruh kriteria wajib beserta empat kriteria opsional.

<p align="center">
  <img alt="Vanilla JS" src="https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img alt="Web Components" src="https://img.shields.io/badge/Web_Components-29ABE2?style=flat-square&logo=webcomponentsdotorg&logoColor=white" />
  <img alt="Webpack" src="https://img.shields.io/badge/Webpack-8DD6F9?style=flat-square&logo=webpack&logoColor=black" />
  <img alt="Prettier" src="https://img.shields.io/badge/Prettier-1A2C34?style=flat-square&logo=prettier&logoColor=F7B93E" />
</p>

---

## ✨ Fitur Utama

- **Integrasi RESTful API** — seluruh data bersumber dari [Notes API v2 Dicoding](https://notes-api.dicoding.dev/v2), tanpa data dummy.
- **CRUD catatan** — menambah, menampilkan, dan menghapus catatan langsung melalui API.
- **Arsip catatan** — arsipkan/kembalikan catatan dengan navigasi tab "Catatan Aktif" dan "Catatan Arsip".
- **Tema terang & gelap** — toggle tema dengan preferensi tersimpan di `localStorage` dan mengikuti preferensi sistem saat pertama dibuka.
- **Indikator loading** — overlay loading (Web Component) tampil pada setiap request HTTP yang sedang berjalan.
- **Feedback interaktif** — notifikasi sukses, error, dan dialog konfirmasi menggunakan [SweetAlert2](https://sweetalert2.github.io/).
- **Animasi halus** — transisi kemunculan & penghapusan kartu menggunakan [anime.js](https://animejs.com/).
- **Validasi form real-time** — validasi judul & isi catatan saat mengetik.
- **Desain responsif** — layout daftar catatan memakai **CSS Grid** yang adaptif.

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
| --- | --- |
| Bahasa | HTML5, CSS3, JavaScript (ES6+) |
| Arsitektur UI | Web Component (Custom Elements + Shadow DOM) |
| Layout | CSS Grid, CSS Custom Properties |
| HTTP Client | Fetch API (`async/await`) |
| Module Bundler | Webpack 5 (`webpack-merge`, `html-webpack-plugin`, `webpack-dev-server`) |
| Notifikasi | SweetAlert2 |
| Animasi | anime.js |
| Code Formatter | Prettier |

---

## 📂 Struktur Proyek

```
notes-app/
├── src/
│   ├── api/
│   │   └── notes-api.js          # Seluruh fungsi pemanggilan RESTful API
│   ├── components/               # Web Component (custom elements)
│   │   ├── app-bar.js            # Header + toggle tema
│   │   ├── note-form.js          # Form tambah catatan + validasi
│   │   ├── note-item.js          # Kartu satu catatan + aksi
│   │   ├── note-tabs.js          # Navigasi tab aktif/arsip
│   │   ├── notes-list.js         # Daftar catatan (CSS Grid)
│   │   ├── note-footer.js        # Footer
│   │   ├── loading-indicator.js  # Overlay indikator loading
│   │   └── index.js              # Registrasi seluruh komponen
│   ├── public/
│   │   └── favicon.svg           # Aset statis
│   ├── styles/
│   │   ├── variables.css         # Design token + tema terang/gelap
│   │   └── main.css              # Reset & layout global
│   ├── utils/
│   │   ├── alert.js              # Wrapper SweetAlert2
│   │   ├── animation.js          # Wrapper anime.js
│   │   ├── theme.js              # Manajemen tema light/dark
│   │   └── validator.js          # Validasi form
│   ├── index.html                # Template HTML
│   └── index.js                  # Entry point & orkestrasi
├── .prettierrc                   # Konfigurasi Prettier
├── webpack.common.js             # Konfigurasi webpack bersama
├── webpack.dev.js                # Konfigurasi webpack development
├── webpack.prod.js               # Konfigurasi webpack production
└── package.json
```

Prinsip yang diterapkan: **separation of concerns** — logika API, komponen UI, dan utilitas dipisah ke modul masing-masing.

---

## 🚀 Memulai

### Prasyarat

- [Node.js](https://nodejs.org/) versi **18** atau lebih baru
- npm (terpasang bersama Node.js)

### Instalasi

```bash
# 1. Clone repository
git clone https://github.com/<username>/<nama-repo>.git
cd <nama-repo>

# 2. Pasang seluruh dependency
npm install
```

### Menjalankan (Development)

Menjalankan `webpack-dev-server` dengan hot reload di `http://localhost:9000`:

```bash
npm run start-dev
```

### Build (Production)

Menghasilkan bundle teroptimasi ke dalam folder `dist/`:

```bash
npm run build
```

### Memformat Kode

```bash
npm run format
```

---

## 📜 Daftar Script

| Script | Deskripsi |
| --- | --- |
| `npm run start-dev` | Menjalankan dev server (`webpack-dev-server`) dengan hot reload |
| `npm run build` | Membangun bundle production ke folder `dist/` |
| `npm run format` | Merapikan seluruh kode dengan Prettier |
| `npm run format:check` | Memeriksa konsistensi format tanpa mengubah berkas |

---

## 🔌 Referensi API

Aplikasi menggunakan **Notes API v2 Dicoding** dengan base URL `https://notes-api.dicoding.dev/v2`.

| Method | Endpoint | Fungsi |
| --- | --- | --- |
| `GET` | `/notes` | Mendapatkan daftar catatan aktif |
| `GET` | `/notes/archived` | Mendapatkan daftar catatan terarsip |
| `POST` | `/notes` | Menambah catatan baru (`{ title, body }`) |
| `DELETE` | `/notes/{id}` | Menghapus catatan |
| `POST` | `/notes/{id}/archive` | Mengarsipkan catatan |
| `POST` | `/notes/{id}/unarchive` | Mengembalikan catatan dari arsip |

---

## ✅ Pemenuhan Kriteria Submission

**Kriteria Wajib**

- ✅ Menggunakan vanilla JavaScript (tanpa React/Angular/Vue)
- ✅ Mempertahankan kriteria sebelumnya (CSS Grid + Web Component)
- ✅ Menampilkan, menambah, dan menghapus catatan melalui RESTful API
- ✅ Menggunakan Webpack dengan `html-webpack-plugin`, `start-dev`, dan `build`
- ✅ Seluruh request memakai Fetch API
- ✅ Memiliki indikator loading di setiap proses request

**Kriteria Opsional**

- ✅ Fitur arsip catatan
- ✅ Feedback error & sukses dengan SweetAlert2
- ✅ Animasi halus dengan anime.js
- ✅ Prettier sebagai code formatter

---

## 👤 Penulis

**Vian Haryadi**
