---
name: nemu-design-skill
version: 1.0.0
description: Panduan menjaga konsistensi UI/UX NEMU berdasarkan tiga layar referensi Google Stitch.
---

# NEMU — Design Skill

## 1. Tujuan Skill

Skill ini menjadi pedoman saat merancang, melanjutkan, atau mengembangkan antarmuka NEMU agar hasilnya konsisten dengan layar referensi Google Stitch. Gunakan skill ini setiap kali membuat halaman baru, memperbaiki layout, menambahkan komponen, atau mengubah tampilan yang sudah ada.

**Nama produk:** NEMU  
**Tagline:** *Temuin Tempat Favoritmu.*  
**Produk:** platform penemuan tempat lokal yang membantu pengguna mencari tempat kuliner, kafe, restoran, pusat belanja, destinasi, dan UMKM berdasarkan kebutuhan serta preferensi mereka.  
**Wilayah awal:** Bandar Lampung, dengan rancangan yang dapat dikembangkan ke wilayah lain.

## 2. Sumber Referensi Utama

Gunakan tiga layar berikut sebagai sumber visual utama:

1. `web application/stitch/projects/16838437939503825864/screens/34a3ae92424142a9a443b6b0f892b070`
2. `web application/stitch/projects/16838437939503825864/screens/d82e2bb5df1f4106802e6dfe4448c2e8`
3. `web application/stitch/projects/16838437939503825864/screens/630edaf255804232ad890fe912a70a03`

### Aturan membaca referensi

- Buka dan periksa ketiga layar tersebut di Google Stitch sebelum menetapkan detail visual.
- Perlakukan layar referensi sebagai *source of truth* untuk warna, tipografi, skala teks, jarak, grid, bentuk kartu, radius, bayangan, ikon, navigasi, penggunaan gambar, dan komposisi.
- Jangan mengarang nilai warna, nama font, ukuran, atau komponen yang tidak dapat diverifikasi dari layar.
- Jika ada perbedaan antar layar, cari pola yang berulang. Gunakan pola paling konsisten sebagai standar; pertahankan variasi hanya jika variasi tersebut tampak disengaja untuk konteks halaman tertentu.
- Jangan mengganti arah desain hanya karena tren desain terbaru. Prioritaskan kesinambungan dengan referensi.
- Jika suatu detail tidak tampak atau tidak dapat dipastikan, gunakan solusi minimal yang selaras dengan sistem yang terlihat dan tandai sebagai keputusan sementara.

> Catatan implementasi: referensi di atas merupakan jalur layar Stitch. Saat jalur tersebut tidak dapat dibuka oleh alat yang sedang digunakan, jangan mengklaim telah memeriksa tampilannya. Minta akses screenshot atau gunakan layar tersebut langsung di Stitch sebelum menetapkan token visual yang spesifik.

## 3. Prinsip Desain Produk

### 3.1 Berorientasi pada penemuan tempat

Antarmuka harus membantu pengguna menjawab pertanyaan: “Mau pergi ke mana, dengan budget dan suasana seperti apa?” Buat pencarian, kategori, lokasi, kisaran harga, dan informasi penting mudah ditemukan.

### 3.2 Utamakan informasi yang berguna

Pada kartu dan halaman detail tempat, prioritaskan informasi yang membantu keputusan, seperti:

- Nama tempat dan kategori.
- Foto yang mewakili tempat secara akurat.
- Lokasi atau area.
- Kisaran harga jika tersedia.
- Rating atau ulasan hanya jika datanya tersedia dan dapat dipercaya.
- Menu, fasilitas, suasana, jam operasional, serta promo jika informasinya tersedia.

Jangan tampilkan data contoh seolah-olah merupakan data bisnis sungguhan. Gunakan data demo yang jelas atau placeholder yang masuk akal.

### 3.3 Visual menarik tetapi tetap mudah dipakai

- Gunakan hierarki visual yang jelas antara judul, deskripsi, filter, konten utama, dan aksi.
- Pastikan foto tempat menjadi elemen pendukung keputusan, bukan dekorasi yang mengganggu informasi.
- Hindari kepadatan berlebihan, ornamen yang tidak membantu, dan terlalu banyak warna aksen sekaligus.
- Pertahankan gaya visual, ritme jarak, dan tingkat formalitas yang terlihat pada layar referensi.

### 3.4 Konsisten dan dapat dikembangkan

Komponen yang memiliki fungsi sama harus terlihat dan berperilaku sama di seluruh halaman. Jangan membuat versi tombol, input, badge, kartu, atau navigasi yang berbeda tanpa alasan UX yang jelas.

## 4. Design Tokens

Token visual wajib diturunkan dari tiga layar Stitch. Jangan mengisi nilai spesifik berdasarkan tebakan.

Buat dan dokumentasikan token berikut setelah memeriksa referensi:

### Warna

- `color.primary`: warna utama produk dari referensi.
- `color.primary-hover`: variasi interaksi yang masih konsisten dengan warna utama.
- `color.accent`: warna aksen yang digunakan untuk penekanan atau aksi penting.
- `color.background`: warna latar halaman.
- `color.surface`: warna permukaan kartu, panel, dan modal.
- `color.text-primary`: warna teks utama.
- `color.text-secondary`: warna teks pendukung.
- `color.border`: warna garis pembatas.
- `color.success`, `color.warning`, `color.error`, `color.info`: warna status yang jelas dan mudah dibedakan.

### Tipografi

Catat font family, bobot, ukuran, line-height, dan letter-spacing yang tampak pada referensi. Minimal petakan:

- `type.display`: headline besar jika digunakan.
- `type.h1`, `type.h2`, `type.h3`: hierarki heading.
- `type.body`: teks isi.
- `type.body-small`: metadata dan deskripsi pendek.
- `type.label`: label form, filter, dan kontrol.
- `type.button`: teks tombol.

Jaga keterbacaan bahasa Indonesia dan jangan menggunakan terlalu banyak keluarga font.

### Spacing dan layout

Identifikasi skala jarak yang berulang dari layar referensi lalu gunakan secara konsisten untuk:

- Jarak antarbagian halaman.
- Padding container dan kartu.
- Jarak antara label, input, dan pesan bantuan.
- Jarak ikon dengan teks.
- Gap antaritem grid.

Gunakan sistem spacing yang konsisten; hindari margin dan padding acak per komponen.

### Bentuk dan elevasi

Turunkan dari referensi:

- Radius tombol, input, kartu, gambar, dan modal.
- Ketebalan dan warna border.
- Jenis serta intensitas shadow.
- Bentuk ikon dan gaya ilustrasi.

Gunakan elevasi hanya jika membantu membedakan lapisan antarmuka.

## 5. Komponen UI yang Perlu Distandardisasi

Implementasikan komponen berikut jika relevan dengan layar dan kebutuhan produk. Jangan memaksakan komponen yang tidak diperlukan oleh referensi.

### Navigasi

- Header/navbar dan logo NEMU.
- Navigasi desktop.
- Navigasi mobile jika digunakan pada referensi.
- Breadcrumb atau tombol kembali pada halaman bertingkat.
- Menu akun atau aksi masuk/daftar jika diperlukan.

### Pencarian dan filter

- Search input dengan placeholder yang menjelaskan apa yang dapat dicari.
- Filter kategori.
- Filter lokasi/area.
- Filter budget atau kisaran harga.
- Filter fasilitas, suasana, atau tujuan kunjungan bila relevan.
- Tombol untuk menerapkan dan mereset filter.
- Ringkasan filter aktif agar pengguna mengetahui konteks hasil pencarian.

Filter harus mudah dipahami dan tidak membuat pengguna kehilangan hasil pencarian ketika mengubah pilihan.

### Kartu tempat

Setiap kartu harus menggunakan struktur yang konsisten. Tampilkan hanya informasi yang tersedia dan relevan. Pastikan foto memiliki rasio yang seragam dalam satu daftar, judul tidak terpotong secara tidak wajar, dan aksi menuju detail mudah dikenali.

Jika ada promosi berbayar atau konten sponsor, beri penanda yang jelas. Jangan menyamarkan iklan sebagai rekomendasi organik.

### Halaman detail tempat

Susun informasi dengan urutan yang membantu pengguna mengambil keputusan. Sesuaikan struktur akhir dengan layar referensi, tetapi pertimbangkan informasi seperti galeri, identitas tempat, lokasi, kisaran harga, deskripsi, menu, fasilitas, jam operasional, promo, dan informasi kontak jika tersedia.

Jangan tampilkan bagian kosong. Jika data belum tersedia, sembunyikan bagian tersebut atau gunakan pesan yang jelas.

### Form dan tombol

- Berikan label yang jelas untuk setiap input.
- Bedakan tombol utama, sekunder, dan aksi berisiko.
- Tampilkan state `default`, `hover`, `focus`, `disabled`, `loading`, dan `error` jika sesuai.
- Pesan validasi harus spesifik dan menjelaskan cara memperbaiki kesalahan.
- Jangan menggunakan placeholder sebagai pengganti label permanen pada form penting.

### Feedback dan status

Siapkan pola konsisten untuk:

- Loading/skeleton.
- Hasil kosong.
- Error dan percobaan ulang.
- Aksi berhasil.
- Status verifikasi tempat.
- Status promo jika fitur promo digunakan.

## 6. Tata Letak Responsif

Pertahankan komposisi visual dari referensi sambil menyesuaikan ruang layar.

### Desktop

- Gunakan lebar konten yang terkontrol dan grid yang rapi.
- Manfaatkan ruang horizontal tanpa membuat baris teks terlalu panjang.
- Pastikan pencarian, filter, dan daftar hasil memiliki hierarki yang jelas.

### Tablet

- Kurangi jumlah kolom bila kartu menjadi terlalu sempit.
- Izinkan filter berpindah ke panel atau area yang lebih ringkas jika diperlukan.
- Jaga jarak sentuh yang cukup untuk kontrol interaktif.

### Mobile

- Utamakan pencarian dan aksi utama.
- Susun konten dalam satu kolom atau grid yang tetap terbaca.
- Hindari overflow horizontal yang tidak disengaja.
- Gunakan ukuran kontrol yang nyaman disentuh.
- Pastikan navigasi, filter, dan modal tidak menutupi konten penting.

Uji setidaknya pada lebar 1440 px, 768 px, dan 390 px. Angka ini adalah target pengujian responsif, bukan klaim bahwa ukuran tersebut berasal dari screenshot.

## 7. Aksesibilitas dan Kualitas UX

- Pastikan kontras teks dan latar memadai.
- Jangan menyampaikan status hanya melalui warna; tambahkan teks atau ikon yang sesuai.
- Gunakan label yang jelas dan ikon yang mudah dikenali.
- Sediakan indikator fokus keyboard yang terlihat.
- Berikan teks alternatif pada gambar bermakna.
- Pastikan elemen interaktif memiliki area sentuh yang memadai.
- Hindari animasi berlebihan; gerakan harus membantu pemahaman atau feedback.
- Tulis microcopy dalam bahasa Indonesia yang natural, ringkas, dan tidak terlalu formal.

## 8. Aturan Konten dan Data

- Gunakan nama, deskripsi, menu, harga, alamat, rating, jam buka, dan promo hanya jika berasal dari data yang tersedia atau ditandai sebagai data demo.
- Jangan mengarang ulasan, jumlah pengunjung, rating, atau klaim popularitas.
- Jika harga belum diketahui, gunakan label seperti “Harga belum tersedia” alih-alih membuat angka.
- Bedakan rekomendasi berdasarkan kecocokan dengan kebutuhan pengguna dari konten sponsor.
- Jangan menyatakan bahwa kunjungan, transaksi, pendapatan UMKM, atau Pendapatan Asli Daerah (PAD) meningkat tanpa data yang mendukung.
- Gunakan format mata uang Rupiah dan format tanggal/waktu yang familiar bagi pengguna Indonesia.

## 9. Aturan Implementasi Desain

Saat menghasilkan halaman atau kode UI:

1. Periksa layar Stitch yang paling relevan terlebih dahulu.
2. Identifikasi struktur halaman, hierarki informasi, komponen berulang, serta token visual yang benar-benar tampak.
3. Buat daftar token dan komponen sebelum membangun banyak halaman.
4. Gunakan kembali komponen yang telah ada daripada membuat variasi baru.
5. Cocokkan hasil implementasi dengan referensi pada ukuran viewport yang sebanding.
6. Perbaiki perbedaan besar pada layout, spacing, tipografi, warna, gambar, dan alignment sebelum menambahkan ornamen baru.
7. Pastikan semua kontrol yang ditampilkan memiliki fungsi yang masuk akal; jangan membuat tombol dekoratif yang tidak bekerja.
8. Sediakan state kosong, error, dan loading jika halaman mengambil data.
9. Uji tampilan desktop dan mobile.
10. Catat keputusan desain yang belum dapat dipastikan sebagai asumsi, bukan fakta.

## 10. Hal yang Harus Dihindari

- Mengganti warna, font, atau gaya visual utama tanpa alasan yang didukung referensi.
- Menambahkan gradient, glassmorphism, shadow berat, animasi, atau efek dekoratif hanya karena sedang populer.
- Mencampur beberapa gaya ikon atau ilustrasi yang tidak serasi.
- Membuat kartu dengan kepadatan informasi yang berbeda-beda tanpa alasan.
- Menggunakan gambar generik yang tidak relevan dengan jenis tempat.
- Menampilkan data palsu sebagai data nyata.
- Menggunakan badge terlalu banyak hingga mengganggu hierarki visual.
- Membuat layout desktop yang tidak beradaptasi di layar kecil.
- Menambahkan fitur baru hanya untuk memenuhi ruang kosong pada halaman.
- Mengklaim telah memeriksa referensi jika screenshot atau layar Stitch tidak benar-benar dapat diakses.

## 11. Checklist Sebelum Selesai

- [ ] Ketiga layar Stitch sudah diperiksa dan digunakan sebagai referensi visual.
- [ ] Warna, tipografi, spacing, radius, border, shadow, dan ikon konsisten.
- [ ] Hierarki informasi sesuai kebutuhan halaman.
- [ ] Komponen serupa menggunakan pola yang sama.
- [ ] Foto dan informasi tempat relevan serta tidak menyesatkan.
- [ ] Pencarian, filter, tombol, dan form memiliki state yang jelas.
- [ ] Tampilan responsif pada desktop, tablet, dan mobile.
- [ ] Loading, empty, error, dan success state ditangani jika diperlukan.
- [ ] Kontras, fokus keyboard, label, dan area sentuh diperhatikan.
- [ ] Tidak ada detail visual atau data yang diklaim berasal dari referensi tanpa verifikasi.

## 12. Instruksi Singkat untuk AI Desain

> Rancang UI NEMU dengan mengikuti design skill ini dan tiga layar Google Stitch yang dicantumkan. Periksa referensi terlebih dahulu dan jadikan pola visual yang berulang sebagai standar. Pertahankan karakter, layout, tipografi, warna, spacing, bentuk komponen, dan gaya gambar yang benar-benar terlihat pada referensi. Jangan mengarang token visual yang belum diverifikasi. Buat pengalaman yang membantu pengguna menemukan tempat lokal berdasarkan lokasi, kategori, budget, menu, fasilitas, dan suasana. Gunakan bahasa Indonesia yang natural, data yang tidak menyesatkan, komponen konsisten, serta layout responsif. Jika referensi tidak dapat diakses, jelaskan keterbatasan tersebut dan tandai keputusan visual yang belum terkonfirmasi sebagai asumsi.
