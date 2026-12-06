# Cara memasang Salesman Cash Assistant sebagai aplikasi di HP

Folder ini berisi aplikasi yang bisa dipasang (PWA). Setelah dipasang, aplikasi punya ikon sendiri, terbuka layar penuh tanpa bilah browser, dan **jalan tanpa internet**.

Syaratnya, folder ini perlu ditaruh **sekali saja** di sebuah alamat web https. Gratis, dan tidak perlu server sendiri.

## Langkah 1: Taruh di GitHub Pages (gratis, bisa dari HP)

1. Buka **github.com** di Chrome, lalu daftar atau masuk.
2. Ketuk **+ → New repository**. Beri nama, misalnya `kas-sales`, pilih **Public**, lalu ketuk **Create repository**.
3. Ketuk **uploading an existing file**, lalu pilih **semua file** di folder ini:
   `index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
   Ketuk **Commit changes**.
4. Buka **Settings → Pages**. Di *Branch*, pilih **main** dan folder **/(root)**, lalu ketuk **Save**.
5. Tunggu 1–2 menit. Alamat aplikasi muncul, misalnya `https://namaanda.github.io/kas-sales/`.

> Isi aplikasi hanya kode, bukan data penjualan. Data nota tetap tersimpan di HP, tidak ikut ke GitHub.

## Langkah 2: Pasang di HP

1. Buka alamat tadi di **Chrome Android**.
2. Ketuk **Pasang** saat muncul tawaran, atau menu **⋮ → Instal aplikasi**. Bisa juga lewat menu **Backup → Pasang aplikasi di HP** di dalam aplikasi.
3. Ikon **Kas Sales** muncul di layar HP. Setelah itu aplikasi bisa dibuka tanpa internet.

## Penting soal data

- Data tersimpan di HP (di dalam aplikasi), **bukan di cloud**.
- Aplikasi meminta "penyimpanan permanen" ke Chrome supaya data tidak dibersihkan otomatis. Data tetap bisa hilang jika aplikasi di-uninstall, data Chrome dihapus, atau Anda ganti HP.
- **Backup rutin**: menu Backup → Export backup (JSON), lalu simpan file-nya ke Drive atau WhatsApp.
- **Pindah dari versi file HTML / V1 / artifact**: data di sana tidak otomatis ikut ke aplikasi baru, karena tiap alamat punya penyimpanan sendiri. Buka versi lama → export backup → buka aplikasi baru → Backup → Restore dari file backup.

## Memperbarui aplikasi

Ganti file di repository GitHub dengan versi baru. Aplikasi di HP mengambil pembaruan sendiri saat ada internet, dan versi baru aktif pada pembukaan berikutnya. Data tidak hilang.

## Opsional: jadikan file APK

Setelah alamat GitHub Pages jalan, buka **pwabuilder.com** → masukkan alamat aplikasi → **Package for stores → Android**. Hasilnya file APK yang bisa diinstal seperti aplikasi biasa (izinkan "instal dari sumber tidak dikenal"). APK ini membuka aplikasi yang sama, jadi untuk pemakaian harian memasang dari Chrome (langkah 2) sudah cukup.
