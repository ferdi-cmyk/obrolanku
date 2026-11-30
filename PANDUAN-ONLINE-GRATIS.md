# 🚀 Panduan Online Gratis: ObrolanKu di Render + MongoDB Atlas

Hasil akhirnya: aplikasi chat Anda punya alamat sendiri seperti **https://obrolanku.onrender.com** yang bisa dibuka siapa saja dari HP atau laptop. Data dan file **tidak hilang** walaupun server tidur atau di-restart.

| Layanan | Fungsinya | Biaya |
|---|---|---|
| **GitHub** | Tempat menyimpan kode | Gratis |
| **MongoDB Atlas** | Database untuk akun, chat, dan file | Gratis selamanya (512 MB) |
| **Render** | Server yang menjalankan aplikasi | Gratis |
| **cron-job.org** (opsional) | Supaya server tidak tidur | Gratis |

Waktu yang dibutuhkan sekitar 20–30 menit. Tidak perlu kartu kredit.

---

## LANGKAH 1 — Upload kode ke GitHub

1. Daftar atau masuk di **https://github.com**.
2. Klik tombol **+** di kanan atas, lalu pilih **New repository**.
3. Isi **Repository name**: `obrolanku`, pilih **Public** atau **Private** (keduanya bisa), lalu klik **Create repository**.
4. Di halaman repository yang masih kosong, klik link **"uploading an existing file"**.
5. Buka folder `obrolanku` di komputer Anda, **pilih semua isinya** (`server.js`, `store.js`, `package.json`, folder `public`, dan lainnya), lalu seret ke halaman GitHub.
   - ❌ **Jangan** ikut upload folder `node_modules`, `data`, dan `uploads` kalau ada.
   - ✅ Pastikan folder `public` ikut terupload beserta isinya (`index.html`, `style.css`, `app.js`).
6. Klik **Commit changes**.

---

## LANGKAH 2 — Buat database gratis di MongoDB Atlas

1. Daftar di **https://www.mongodb.com/cloud/atlas/register**. Bisa pakai akun Google.
2. Setelah masuk, klik **Create** atau **Build a Cluster**, lalu pilih paket **M0 / Free**.
   - Provider: bebas (AWS atau Google Cloud).
   - Region: pilih yang terdekat, misalnya **Singapore** atau **Jakarta** kalau tersedia.
   - Klik **Create Deployment**.
3. Akan muncul jendela **"Connect to Cluster"**:
   - Buat **Database User**: isi username (misal `obrolanku`) dan password.
     ⚠️ **Catat password-nya.** Sebaiknya pakai huruf dan angka saja, tanpa simbol seperti `@ : / ? #`, supaya tidak error.
   - Klik **Create Database User**.
4. Buka menu **Network Access** di kiri (bagian Security), klik **Add IP Address**, lalu pilih **ALLOW ACCESS FROM ANYWHERE** (`0.0.0.0/0`), dan klik **Confirm**.
   > Ini wajib, karena alamat IP server Render bisa berubah-ubah.
5. Kembali ke **Database / Clusters**, klik **Connect**, pilih **Drivers** (Node.js), lalu **salin connection string**. Bentuknya seperti ini:
   ```
   mongodb+srv://obrolanku:<db_password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
6. Ganti `<db_password>` dengan password yang Anda buat di poin 3 (tanda `< >` ikut dihapus). Simpan teks ini untuk langkah berikutnya.

---

## LANGKAH 3 — Online-kan di Render

1. Daftar di **https://render.com** dan pilih **Sign up with GitHub** supaya langsung terhubung.
2. Di dashboard, klik **+ New**, lalu pilih **Web Service**.
3. Pilih repository **obrolanku** dan klik **Connect**. Kalau repository tidak muncul, klik *Configure account* dan beri izin akses ke repository tersebut.
4. Isi pengaturannya:
   | Kolom | Isi |
   |---|---|
   | Name | `obrolanku` (ini akan menjadi alamat web Anda) |
   | Region | **Singapore** (paling dekat ke Indonesia) |
   | Branch | `main` |
   | Runtime / Language | **Node** |
   | Build Command | `npm install` |
   | Start Command | `npm start` |
   | Instance Type | **Free** |
5. Gulir ke bagian **Environment Variables**, klik **Add Environment Variable**:
   | Key | Value |
   |---|---|
   | `MONGODB_URI` | *(tempel connection string dari Langkah 2)* |
6. Klik **Deploy Web Service**, lalu tunggu 2–5 menit sampai log menampilkan:
   ```
   Penyimpanan: MongoDB — 0 pengguna, 0 pesan
   ObrolanKu berjalan di ...
   ```
   dan statusnya berubah menjadi **Live** 🟢.
7. Alamat aplikasi Anda ada di kiri atas, misalnya **https://obrolanku.onrender.com**. Buka, daftar akun, lalu bagikan link-nya ke teman! 🎉

---

## LANGKAH 4 (opsional, disarankan) — Supaya server tidak tidur

Server gratis Render **tidur kalau 15 menit tidak ada pengunjung**, lalu butuh sekitar 1 menit untuk bangun lagi. Data **tetap aman**, karena sekarang disimpan di MongoDB. Hanya saja, pengunjung pertama harus menunggu sebentar.

Supaya server tetap bangun:
1. Daftar di **https://cron-job.org** (gratis).
2. Klik **Create cronjob**.
3. Isi URL dengan `https://obrolanku.onrender.com/health` (ganti dengan alamat Anda).
4. Atur jadwalnya **setiap 10 menit**, lalu simpan.

> Render memberi 750 jam gratis per bulan, cukup untuk 1 aplikasi menyala 24 jam penuh. Jangan menjalankan lebih dari satu layanan gratis yang selalu menyala.

---

## Kalau mengubah kode nanti
Upload file yang diubah ke GitHub (**Add file → Upload files**, lalu **Commit**). Render akan otomatis deploy ulang dalam beberapa menit, dan data tetap aman.

---

## Masalah yang sering terjadi

| Gejala | Penyebab & solusi |
|---|---|
| Log: `Gagal start server` / `bad auth` / `Authentication failed` | Password di `MONGODB_URI` salah atau masih berisi `<db_password>`. Perbaiki di Render: **Environment**, lalu **Save, rebuild, and deploy**. |
| Log: `Server selection timed out` / `querySrv` | Network Access di Atlas belum diisi `0.0.0.0/0` (Langkah 2 poin 4). |
| Log: `Cannot find module` | Ada file yang tidak ikut terupload ke GitHub. Pastikan `store.js`, `package.json`, dan folder `public` ada di repository. |
| Halaman lama sekali terbuka pertama kali | Server sedang bangun dari tidur. Tunggu sekitar 1 menit atau pasang Langkah 4. |
| Upload file gagal "maksimal 10 MB" | Batas sengaja dibuat 10 MB supaya database 512 MB tidak cepat penuh. Bisa diubah dengan menambah variabel `MAX_FILE_MB`. |
| Pesan suara / panggilan tidak jalan | Izinkan akses mikrofon/kamera di browser. Di Render sudah otomatis HTTPS. |
| Panggilan video gagal tersambung | Kedua pihak berada di jaringan yang ketat (misalnya sebagian jaringan seluler). Perlu server TURN; lihat README. |

## Memantau kapasitas database
Di MongoDB Atlas, buka cluster Anda lalu tab **Metrics** atau **Collections** untuk melihat pemakaian. Batas gratisnya 512 MB. Teks chat sangat kecil; yang paling memakan tempat adalah foto, video, dan pesan suara.

## Menjalankan di komputer sendiri (tetap bisa)
Tanpa `MONGODB_URI`, aplikasi otomatis menyimpan data di folder `data/` dan `uploads/` seperti sebelumnya:
```bash
npm install
npm start
```
