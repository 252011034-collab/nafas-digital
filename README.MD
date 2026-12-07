# 🌿 Nafas Digital — Digital Tree Passport (KTP Pohon)

**Nafas Digital** adalah platform web berbasis QR Code yang memberikan identitas digital ("KTP Pohon") pada setiap bibit pohon yang ditanam. Proyek ini dikembangkan sebagai bagian dari konsep **ASIA Digital Green Forest** pada acara **ASIA Festival 2027** untuk menggabungkan aksi konservasi alam dengan transparansi teknologi.

> *"Menanam Hari Ini, Memantau Hingga Masa Depan."*

---

## 🎯 Latar Belakang & Tujuan

Banyak program penanaman pohon berhenti hanya pada seremoni penanaman tanpa pemantauan jangka panjang. **Nafas Digital** hadir untuk menjawab masalah tersebut dengan solusi yang ringan, murah, dan mudah digunakan oleh mahasiswa, donatur, maupun kelompok tani di lapangan:

1. **Identitas Digital:** Setiap pohon memiliki halaman profil unik yang dapat diakses melalui QR Code pada plang pohon.
2. **Transparansi Lokasi:** Mencatat titik koordinat (*geo-tagging*) penanaman pohon di kawasan Gunung Arjuno.
3. **Monitoring Sederhana:** Memudahkan kelompok tani memperbarui foto dan status kesehatan pohon secara berkala tanpa perlu menginstal aplikasi tambahan.
4. **Keterlibatan Donatur:** Memberikan pengalaman emosional bagi donatur untuk terus memantau perkembangan pohon yang mereka dukung.

---

## ✨ Fitur Utama (MVP)

### 1. Halaman Utama (Landing Page)
- **Pencarian ID Pohon:** Pengguna dapat memasukkan kode unik pohon (contoh: `ND-2027-001`) untuk melihat profilnya.
- **Ringkasan Dampak:** Statistik jumlah pohon tertanam, lokasi penanaman, dan mitra kolaborasi.
- **Alur Kerja:** Penjelasan singkat sistem penanaman hingga pemantauan.

### 2. Halaman KTP Pohon (`/pohon/[id]`)
Halaman tujuan utama ketika QR Code di pohon dipindai:
- **Identitas Pohon:** ID Unik, Foto terbaru, Jenis/Nama Latin tanaman, dan Nama Donatur/Adopter.
- **Status Kesehatan:** Indikator warna (*Sehat*, *Butuh Perawatan*, atau *Diganti*).
- **Data Lokasi:** Nama blok/area tanam, koordinat GPS, serta tombol tautan langsung ke Google Maps.
- **Timeline Pertumbuhan:** Riwayat pemantauan berkala (tanggal, foto dokumentasi, tinggi tanaman, dan catatan petani).

### 3. Sistem Update Lapangan (Petani / Admin)
- Formulir ringan berbasis web (atau integrasi Google Form / Dashboard Admin) yang terhubung ke ID Pohon untuk mengunggah foto dan status terbaru dari lapangan.

---

## 🔄 Alur Kerja Sistem

```text
[1. Penanaman Bibit] 
        │
        ▼
[2. Input Data Awal & Koordinat GPS] ──► Generate ID Unik & QR Code
        │
        ▼
[3. Cetak & Pasang Plang QR di Pohon]
        │
        ▼
[4. Scan QR Code oleh Donatur/Pengunjung] ──► Membuka Halaman KTP Pohon
        │
        ▼
[5. Update Berkala oleh Kelompok Tani] ──► Data & Timeline di Web Terperbarui