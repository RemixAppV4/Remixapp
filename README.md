# InventaApp — Manajemen Inventaris & Audit Aset

Aplikasi manajemen inventaris barang berbasis React, TypeScript, Tailwind CSS, dan Firebase Firestore/Authentication dengan pemindai QR Code kamera, grafik tren, pelacakan riwayat audit pengguna, serta ekspor CSV/PDF.

---

## Cara Menjalankan via GitHub (Sekali Klik)

### 1. Jalankan Online Otomatis via GitHub Pages (Gratis & Permanen)
Repositori ini sudah dilengkapi workflow otomatis di `.github/workflows/deploy-pages.yml`:
1. Unggah (*push*) kode ke repositori GitHub Anda (branch `main` atau `master`).
2. Di GitHub, buka tab **Settings → Pages → Build and deployment → Source**, lalu pilih **GitHub Actions**.
3. Klik tab **Actions → Deploy ke GitHub Pages → Run workflow** (atau cukup lakukan *push* baru).
4. Setelah selesai (~1 menit), aplikasi langsung aktif dan bisa dibuka dengan satu klik pada tautan GitHub Pages Anda (`https://<username>.github.io/<nama-repo>/`).

> **Penting untuk Login Firebase di GitHub Pages:**
> Buka **Firebase Console → Authentication → Settings → Authorized domains**, lalu tambahkan domain GitHub Pages Anda (misalnya `<username>.github.io`) agar login Google/Email berjalan di URL GitHub Pages.

---

### 2. Jalankan Sekali Klik di Browser via GitHub Codespaces
1. Buka halaman repositori di GitHub.
2. Klik tombol hijau **Code → Codespaces → Create codespace on main**.
3. Codespaces otomatis memasang dependensi, menjalankan server di port `3000`, dan membuka aplikasi langsung di browser Anda (konfigurasi di `.devcontainer/devcontainer.json`).

---

### 3. Jalankan Sekali Klik di Komputer Lokal (Setelah Clone / Download ZIP)
- **Windows**: Klik ganda file **`Jalankan-Aplikasi.bat`** (otomatis memasang dependensi saat pertama kali dijalankan dan langsung membuka `http://localhost:3000`).
- **macOS / Linux**: Jalankan **`bash jalankan.sh`** (atau `./jalankan.sh`).

*(Syarat: Node.js v20+ sudah terpasang pada komputer.)*
