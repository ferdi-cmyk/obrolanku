# 💬 ObrolanKu — Aplikasi Chat Web ala WhatsApp (Tanpa Nomor HP)

Daftar cukup dengan **username + password**. Teman saling menemukan lewat pencarian username (misal `@budi`).

> 🌐 **Ingin online gratis 24 jam?** Baca **[PANDUAN-ONLINE-GRATIS.md](PANDUAN-ONLINE-GRATIS.md)** (Render + MongoDB Atlas, data tidak hilang).

## Fitur
- 🔐 Daftar & masuk dengan username/password (password di-hash bcrypt, sesi JWT 30 hari)
- 💬 Chat pribadi realtime (Socket.IO)
- 👥 Grup: buat grup, ganti nama & foto grup, tambah/keluarkan anggota (admin), keluar grup
- ✔️ Status pesan: centang satu (terkirim), centang dua abu-abu (diterima), centang dua biru (dibaca), plus "Info pesan"
- ✍️ Indikator "sedang mengetik..."
- 🟢 Status online & "terakhir dilihat"
- ↩️ Balas pesan (kutipan, klik untuk lompat ke pesan asli)
- 🗑️ Hapus pesan untuk semua orang
- 📷 Kirim foto, video, dokumen (maks. 25 MB) lewat tombol, drag & drop, atau tempel (paste)
- 🎤 Pesan suara (rekam langsung di browser)
- 📞 Panggilan suara & 🎥 panggilan video 1-on-1 (WebRTC)
- 😀 Pemilih emoji, link otomatis bisa diklik
- 🔔 Notifikasi browser, suara notifikasi, jumlah belum dibaca di judul tab
- 👤 Profil: foto, nama, info/bio
- 🌙 Mode gelap, tampilan responsif (HP & desktop)
- 📜 Riwayat pesan dimuat bertahap saat scroll ke atas

## Cara menjalankan
Butuh **Node.js 18+**.

```bash
npm install
npm start
```

Buka **http://localhost:3000**. Untuk mencoba, buka dua browser berbeda (atau satu jendela biasa + satu jendela penyamaran), daftar dua akun, lalu cari username teman lewat ikon 💬.

Penyimpanan dipilih otomatis:
- **Tanpa `MONGODB_URI`** → data di folder `data/`, file di `uploads/` (komputer sendiri). Maks. file 25 MB.
- **Dengan `MONGODB_URI`** → data & file disimpan di MongoDB (untuk hosting seperti Render). Maks. file 10 MB, bisa diubah lewat `MAX_FILE_MB`.

## Catatan saat online / deploy
1. **Wajib HTTPS** agar mikrofon (pesan suara) dan kamera (panggilan) bisa dipakai. Di `localhost` sudah otomatis diizinkan. Bisa pakai Nginx + Let's Encrypt, Caddy, atau layanan seperti Railway/Render yang sudah HTTPS.
2. **Panggilan antar-jaringan berbeda** (misal 4G ↔ WiFi kantor) sering butuh server **TURN** (misal coturn). Tambahkan di `ICE_SERVERS` pada `public/app.js`:
   ```js
   { urls: 'turn:turn.domainanda.com:3478', username: 'user', credential: 'pass' }
   ```
3. Variabel lingkungan: `MONGODB_URI`, `PORT`, `MAX_FILE_MB`, `JWT_SECRET` (semua opsional; secret dibuat & disimpan otomatis).
4. Data dimuat ke memori saat server start, cocok untuk puluhan hingga ratusan pengguna aktif. Endpoint `/health` bisa dipakai untuk ping agar server gratis tidak tidur.
5. File di `/uploads` bisa dibuka siapa saja yang tahu URL-nya (nama file acak/UUID). Untuk privasi lebih ketat, tambahkan pengecekan login pada route tersebut.

## Struktur
```
server.js          → API REST + Socket.IO + signaling panggilan
store.js           → penyimpanan (folder lokal atau MongoDB + GridFS)
public/index.html  → kerangka halaman
public/style.css   → tampilan (tema terang/gelap)
public/app.js      → logika client
```
