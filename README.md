# 📦 InventaApp — Sistem Manajemen Inventaris & Audit Aset Barang

Aplikasi inventaris dan manajemen aset perusahaan/instansi profesional berbasis **React 19**, **TypeScript**, **Tailwind CSS v4**, dan **Firebase Firestore & Authentication**. Dilengkapi dengan pencatatan nomor seri, kode aset, pengguna (PIC), lokasi penyimpanan, QR Code generator & pemindai kamera (*QR Scanner*), riwayat audit pergerakan, manajemen peran (RBAC), grafik tren bulanan, serta ekspor laporan ke PDF berstandar instansi, CSV, dan ZIP.

---

## 🚀 Fitur Utama

1. **Dashboard Eksekutif & Statistik Waktu Nyata**:
   - Ringkasan total aset, status operasional, grafik tren inventaris, dan distribusi penanggung jawab (PIC).
2. **Katalog Kategori & Kustomisasi Skema**:
   - Pengelolaan kategori perangkat (HT, Rig, Radio, VMT, Pager, Komputer, Laptop, Kamera, Jaringan, dll.) lengkap dengan warna dan ikon kustom.
3. **Pencatatan & Pelacakan Inventaris Lengkap**:
   - Informasi detail model, nomor seri (*SN*), IP Address, nomor SIM card, ID Radio, lokasi gedung/lantai/ruangan, gambar aset, tanggal perolehan, dan status barang.
4. **Pemindai QR Code & Cetak Label**:
   - Pemindai QR berbasis kamera langsung di aplikasi untuk verifikasi dan pengecekan cepat aset di lapangan.
   - Pencetak label QR masal dan lembar ringkasan aset siap cetak dengan berbagai ukuran kertas (A4, A4 Landscape, Thermal 58mm, Thermal 80mm).
5. **Riwayat & Log Audit Pergerakan (Mutasi Aset)**:
   - Pencatatan otomatis setiap perubahan status atau pemindahan PIC/lokasi, lengkap dengan lampiran berita acara serah terima (BAST).
6. **Manajemen Pengguna & Hak Akses (RBAC)**:
   - Pembagian peran pengguna (*Admin Utama*, *Operator*, *Viewer*) serta pengaturan izin akses kategori sensitif.
7. **Ekspor Laporan & Pencetakan Profesional**:
   - Generator PDF laporan resmi dengan kop surat instansi yang dapat dikustomisasi, tanda tangan, tabel matriks ringkasan, lampiran foto, serta ekspor data ke format CSV dan arsip ZIP QR Code.
8. **Pencadangan & Pemeliharaan Database**:
   - Cadangkan dan pulihkan database secara berkala (*JSON backup* & jadwal otomatis).

---

## 🛠️ Tech Stack & Dependensi

- **Frontend**: React 19, Vite, Tailwind CSS v4, Motion (Framer Motion)
- **Backend & Database**: Firebase Firestore (NoSQL Database), Firebase Authentication (Google & Email Sign-in)
- **Ekspor & Utilitas**: jsPDF, jsPDF-Autotable, SheetJS (XLSX), JSZip, QRCode, html5-qrcode / jsQR
- **UI Icons**: Lucide React

---

## 📋 Panduan Instalasi & Menjalankan Aplikasi

### 1. Menjalankan di Komputer Lokal (Windows / macOS / Linux)

Pastikan **Node.js (LTS v20+)** sudah terpasang di komputer Anda.

- **Windows**:
  1. Unduh atau *clone* repositori ini.
  2. Klik ganda pada file **`Jalankan-Aplikasi.bat`**.
  3. Skrip akan secara otomatis menginstal seluruh dependensi (menggunakan `--legacy-peer-deps` untuk menghindari konflik versi) dan membuka aplikasi di browser pada `http://localhost:3000`.

- **macOS / Linux**:
  1. Buka terminal di direktori proyek.
  2. Jalankan perintah berikut:
     ```bash
     chmod +x jalankan.sh
     ./jalankan.sh
     ```

---

### 2. Menjalankan Sekali Klik via GitHub Codespaces

1. Buka halaman repositori proyek di GitHub.
2. Klik tombol hijau **`<> Code`** → tab **Codespaces** → klik **`Create codespace on main`**.
3. GitHub Codespaces akan menyiapkan kontainer dev secara otomatis (mengacu pada `.devcontainer/devcontainer.json`), menginstal dependensi, dan membuka aplikasi langsung di browser Anda.

---

### 3. Deploy Otomatis ke GitHub Pages (Gratis & Online)

Repositori ini sudah dikonfigurasi dengan GitHub Actions (`.github/workflows/deploy-pages.yml`):
1. Unggah (*push*) seluruh kode proyek ini ke repositori GitHub Anda.
2. Di halaman repositori GitHub, buka menu **Settings** → **Pages**.
3. Pada bagian **Build and deployment** → **Source**, pilih **GitHub Actions**.
4. Lakukan *push* perubahan atau jalankan *workflow* secara manual di tab **Actions**.
5. Setelah proses selesai (~1 menit), tautan aplikasi GitHub Pages Anda akan muncul (`https://<username>.github.io/<nama-repo>/`).

> ⚠️ **Catatan Penting untuk Firebase Auth di GitHub Pages:**
> Buka **Firebase Console** → **Authentication** → **Settings** → **Authorized domains**, lalu tambahkan domain GitHub Pages Anda (misalnya `<username>.github.io`) agar fitur login akun berfungsi dengan normal.

---

## 🗂️ Struktur Direktori Proyek

```text
├── .github/workflows/   # Workflow GitHub Actions untuk deployment otomatis
├── .devcontainer/       # Konfigurasi GitHub Codespaces
├── laravel/             # Templating / Backend PHP opsional
├── public/              # Aset statis & logo
├── src/
│   ├── components/      # Komponen UI utama (Dashboard, Tabel, QR Scanner, Modal, dll.)
│   ├── lib/             # Koneksi Firebase & Integrasi Google Sheets
│   ├── types/           # Definisi tipe TypeScript
│   ├── utils/           # Modul utilitas (PDF, CSV, ZIP, Backup, Pelaporan Bulanan)
│   ├── App.tsx          # Komponen utama & router aplikasi
│   └── index.css        # Konfigurasi Tailwind & aturan cetak print
├── firestore.rules      # Aturan keamanan basis data Firestore
├── firebase-applet-config.json # Konfigurasi proyek Firebase
├── Jalankan-Aplikasi.bat # Peluncur otomatis untuk Windows
├── jalankan.sh          # Peluncur otomatis untuk macOS/Linux
└── package.json         # Konfigurasi dependensi & skrip npm
```

---

## 🔐 Keamanan & Aturan Firestore (`firestore.rules`)

Basis data menggunakan Firestore dengan aturan keamanan ketat yang memastikan pengguna terautentikasi dapat membaca dan menulis data inventaris, riwayat audit, serta pengaturan aplikasi dengan aman.

---

## 📝 Lisensi
Proyek ini dibuat untuk kebutuhan manajemen inventaris dan aset instansi secara profesional.
