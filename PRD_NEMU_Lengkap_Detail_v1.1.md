# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## NEMU

**Platform rekomendasi tempat lokal, promosi UMKM, dan dukungan
informasi ekonomi daerah — dimulai dari Bandar Lampung**

  -----------------------------------------------------------------------
  Metadata                            Detail
  ----------------------------------- -----------------------------------
  Nama produk                         NEMU

  Versi dokumen                       1.0

  Status                              PRD lengkap — draft untuk validasi
                                      dan perencanaan MVP

  Tanggal                             16 Oktober 2026

  Wilayah awal                        Kota Bandar Lampung, Lampung,
                                      Indonesia

  Platform                            Responsive web; PWA dapat
                                      dipertimbangkan setelah MVP

  Target pengguna utama               Masyarakat/pengunjung, pemilik
                                      usaha, admin platform

  Calon mitra tahap lanjut            Pemerintah daerah/instansi terkait,
                                      asosiasi usaha, komunitas lokal

  Dokumen pemilik                     Tim pengembang produk

  Catatan                             Dokumen ini merupakan rancangan
                                      produk. Asumsi, harga, target, dan
                                      integrasi yang belum diuji harus
                                      divalidasi sebelum dijadikan
                                      komitmen.
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 1. Ringkasan Eksekutif

NEMU (baca: ne-mu) adalah platform digital untuk membantu masyarakat
menemukan tempat yang sesuai dengan kebutuhan mereka di Bandar Lampung,
seperti cafe, restoran, UMKM kuliner, pusat perbelanjaan, tempat
hiburan, wisata, dan kategori lokal lain. Pengguna dapat mencari dan
membandingkan tempat berdasarkan kategori, lokasi, kisaran harga, menu,
fasilitas, suasana, jam operasional, serta kebutuhan seperti mengerjakan
tugas, bekerja, berkumpul dengan keluarga, atau berkencan.

Platform juga menyediakan Business Center bagi pemilik usaha untuk
mengelola profil, menu, foto, jam buka, promo, serta melihat statistik
interaksi. Dalam tahap lanjut, NEMU dapat mengembangkan
dashboard informasi ekonomi lokal yang menampilkan data agregat mengenai
persebaran usaha, minat pencarian, dan kinerja program promosi. Data
tersebut dapat membantu diskusi dan perencanaan program pengembangan
UMKM bersama pemerintah daerah.

NEMU tidak dirancang sebagai pengganti Google Maps, sistem
pembayaran pajak, sistem perizinan, atau sistem perpajakan pemerintah.
Pembeda utamanya adalah rekomendasi tempat berdasarkan kebutuhan
pengguna dan informasi lokal yang terstruktur. Kontribusi terhadap
Pendapatan Asli Daerah (PAD) merupakan dampak potensial tidak langsung:
platform dapat membantu memperluas jangkauan pasar usaha, sementara
pemerintah tetap menjalankan kewenangan perpajakan melalui sistem dan
proses resmi.

## 1.1 Identitas dan Positioning Brand

**Nama brand:** NEMU  
**Makna nama:** Berasal dari kata "menemu/menemukan". Nama ini menggambarkan tujuan utama produk: membantu pengguna menemukan tempat yang cocok, menemukan usaha lokal baru, dan membantu bisnis ditemukan calon pelanggan.  
**Tagline utama:** "Temuin Tempat Favoritmu."  
**Alternatif tagline:** "Cari Tempat, Temuin Cerita" dan "Tempat Lokal, Pilihan Personal."  
**Karakter brand:** dekat dengan anak muda, sederhana, lokal, informatif, ramah, dan tidak terlalu formal.  
**Gaya komunikasi:** bahasa Indonesia sehari-hari yang sopan, singkat, jelas, dan tidak berlebihan. Hindari klaim seperti "paling akurat" atau "terbaik" jika belum didukung data.  
**Positioning:** platform penemuan tempat lokal yang membantu pengguna memilih tempat berdasarkan kebutuhan dan membantu bisnis lokal menampilkan informasi yang lebih terstruktur.

**Arahan visual awal (perlu diuji melalui desain):**
- Logo berupa wordmark "NEMU" dengan huruf tegas dan mudah dibaca pada ukuran kecil.
- Gunakan tampilan bersih, modern, dan mobile-first.
- Palet awal yang dapat diuji: navy atau hijau gelap sebagai warna utama, warna terang untuk latar, serta aksen hangat untuk tombol atau sorotan.
- Gunakan foto tempat dan produk asli jika izin penggunaannya jelas.
- Label iklan atau promosi berbayar harus terlihat dan tidak boleh menyerupai rekomendasi organik.
- Pastikan nama, domain, username media sosial, dan merek dagang diperiksa sebelum peluncuran resmi.

**Catatan:** identitas visual di atas merupakan arahan awal, bukan desain final yang telah diuji.

## 1.2 Visi Produk

Menjadi platform penemuan tempat lokal yang membantu masyarakat memilih
tempat dengan lebih mudah, membantu usaha lokal berkembang, dan
mendukung pengambilan keputusan ekonomi daerah melalui data agregat yang
bertanggung jawab.

## 1.3 Misi Produk

1.  Menyediakan informasi tempat lokal yang akurat, mudah dicari, dan
    mudah dibandingkan.
2.  Membantu UMKM dan bisnis lokal menjangkau calon pelanggan dengan
    biaya yang terjangkau.
3.  Menyediakan alat promosi dan analitik yang dapat dipahami pemilik
    usaha.
4.  Menghasilkan insight agregat yang bermanfaat bagi program
    pengembangan ekonomi lokal.
5.  Menjaga privasi pengguna, transparansi promosi, kualitas data, dan
    kejelasan batas penggunaan data pemerintah.

## 1.4 Pernyataan Masalah

-   Pengguna sering harus membuka beberapa sumber berbeda untuk mencari
    alamat, menu, kisaran harga, fasilitas, suasana, jam operasional,
    dan promo.
-   Usaha lokal yang belum populer dapat kesulitan ditemukan karena
    calon pelanggan lebih sering melihat tempat yang sudah terkenal.
-   Informasi bisnis di internet dapat tersebar, tidak lengkap, atau
    sudah tidak sesuai kondisi terbaru.
-   Pemilik usaha kecil belum tentu memiliki alat sederhana untuk
    memahami performa promosi digitalnya.
-   Pemerintah dan mitra pengembangan ekonomi lokal dapat memperoleh
    manfaat dari ringkasan data agregat mengenai sebaran usaha dan minat
    konsumen, tetapi data dari platform ini tidak boleh dianggap sebagai
    data resmi pajak atau ukuran keseluruhan ekonomi kota.

## 1.5 Solusi yang Diusulkan

Membangun satu platform dengan empat modul: 1. **Place Discovery** ---
pencarian, filter, rekomendasi, detail tempat, peta, dan promo. 2.
**UMKM Business Center** --- klaim/pendaftaran bisnis, pengelolaan
profil, menu, promo, dan analitik. 3. **Admin Console** --- moderasi,
verifikasi, pengelolaan data, kategori, laporan, dan pengawasan konten.
4. **Local Economic Intelligence** --- dashboard agregat untuk analisis
program ekonomi lokal, dikembangkan setelah data dan tata kelola
memadai.

------------------------------------------------------------------------

# 2. Tujuan, Sasaran, dan Bukan Tujuan

## 2.1 Tujuan Produk

### Tujuan untuk pengguna

-   Memperpendek waktu yang dibutuhkan untuk menemukan tempat yang
    cocok.
-   Memudahkan pengguna membandingkan tempat sebelum berkunjung.
-   Memberi informasi yang jelas tentang harga, menu, fasilitas, lokasi,
    dan jam operasional.
-   Menampilkan rekomendasi yang relevan dengan kebutuhan, bukan hanya
    popularitas.

### Tujuan untuk usaha

-   Membantu usaha lokal tampil secara digital dengan biaya awal rendah.
-   Memudahkan pemilik usaha memperbarui informasi.
-   Menyediakan cara terukur untuk mempromosikan tempat dan promo.
-   Memberi insight dasar mengenai perhatian pengguna terhadap profil
    bisnis.

### Tujuan untuk mitra pemerintah

-   Menyediakan gambaran agregat mengenai usaha yang terdaftar di
    platform dan minat pengguna.
-   Mendukung evaluasi program promosi UMKM atau kawasan ekonomi.
-   Membuka peluang kolaborasi resmi untuk peningkatan kualitas data
    usaha dan program ekonomi lokal.
-   Dalam jangka panjang, mendukung optimalisasi PAD secara tidak
    langsung, tanpa menggantikan proses resmi perpajakan.

## 2.2 Sasaran MVP

MVP adalah versi pertama yang cukup untuk menguji apakah pengguna
membutuhkan layanan ini dan apakah pemilik usaha bersedia mengelola
profilnya.

Target operasional awal yang diusulkan: - Wilayah: Kota Bandar
Lampung. - Data awal: 30--50 tempat yang telah diperiksa. - Kategori
awal: cafe, restoran, dan UMKM kuliner; kategori mall/tempat lain dapat
ditambahkan bila datanya tersedia. - Pengguna dapat mencari, memfilter,
membuka detail tempat, melihat menu, dan membuka rute. - Pemilik usaha
dapat mengajukan klaim/pendaftaran dan mengelola data setelah
diverifikasi. - Admin dapat mengelola tempat, kategori, konten,
pengguna, dan pengajuan bisnis. - Analitik dasar mencatat pencarian,
tampilan detail, klik kontak, klik rute, dan penggunaan promo jika fitur
promo diaktifkan.

Angka target di atas adalah sasaran perencanaan, bukan data pasar atau
komitmen hasil.

## 2.3 Bukan Tujuan MVP

MVP tidak akan: - Menggantikan Google Maps atau menyediakan navigasi
turn-by-turn sendiri. - Mengembangkan aplikasi mobile native untuk
Android/iOS. - Menggunakan machine learning yang kompleks sebelum data
penggunaan cukup. - Menjadi marketplace penuh dengan checkout,
pengiriman, refund, dan penyelesaian sengketa transaksi. - Mengelola
pembayaran pajak daerah atau menjadi sistem resmi Bapenda. - Mengakses
data perpajakan individual, data perizinan, atau data pemerintah yang
tidak diberikan melalui dasar dan kewenangan resmi. - Menjamin bahwa
rekomendasi terbaik selalu benar; hasil rekomendasi merupakan bantuan
keputusan berdasarkan data yang tersedia. - Menganggap klik rute sebagai
bukti kunjungan fisik atau transaksi. - Menyatakan bahwa platform
menaikkan PAD sebelum dampaknya diukur dengan metode yang layak.

------------------------------------------------------------------------

# 3. Pemangku Kepentingan dan Persona

## 3.1 Pemangku Kepentingan

  -----------------------------------------------------------------------
  Pemangku kepentingan    Kebutuhan utama         Peran dalam produk
  ----------------------- ----------------------- -----------------------
  Pengunjung/masyarakat   Menemukan tempat yang   Pengguna pencarian dan
                          sesuai dan informasi    rekomendasi
                          yang dapat dipercaya    

  Pemilik usaha/UMKM      Profil digital,         Pengelola profil bisnis
                          promosi, dan statistik  
                          sederhana               

  Admin platform          Menjaga kualitas,       Moderasi dan
                          keamanan, dan           operasional
                          keakuratan data         

  Tim produk/pengembang   Produk yang dapat       Perancangan dan
                          dipelihara dan          implementasi
                          dikembangkan            

  Pemerintah/instansi     Informasi agregat dan   Calon mitra, bukan
  terkait                 program kolaborasi yang pengguna otomatis
                          jelas                   

  Komunitas/asosiasi      Memperluas partisipasi  Mitra distribusi dan
  usaha                   dan memberi masukan     validasi
  -----------------------------------------------------------------------

## 3.2 Persona Pengguna

### Persona A --- Mahasiswa atau pekerja

-   Usia dan latar belakang bervariasi.
-   Ingin mencari cafe untuk mengerjakan tugas atau bekerja.
-   Memerlukan kisaran harga, Wi-Fi, colokan, suasana, jam buka, dan
    lokasi.
-   Keberhasilan: menemukan 2--3 pilihan yang sesuai tanpa harus membuka
    banyak aplikasi.

### Persona B --- Pengunjung yang ingin makan atau berkumpul

-   Tidak selalu mengenal area Bandar Lampung.
-   Mencari restoran berdasarkan budget, jenis makanan, jumlah orang,
    atau suasana.
-   Memerlukan menu, kisaran harga, lokasi, jam buka, dan fasilitas.
-   Keberhasilan: dapat memilih tempat dan membuka petunjuk rute.

### Persona C --- Pemilik UMKM

-   Memiliki waktu dan kemampuan digital yang terbatas.
-   Ingin mengelola informasi bisnis tanpa proses yang rumit.
-   Membutuhkan profil yang mudah diperbarui dan bukti sederhana bahwa
    promosi menjangkau orang.
-   Keberhasilan: profil terverifikasi, informasi akurat, dan dapat
    melihat performa halaman/promosi.

### Persona D --- Admin platform

-   Bertanggung jawab atas data yang tampil di website.
-   Perlu memverifikasi bisnis, mengatasi laporan, dan mengurangi
    informasi palsu atau kedaluwarsa.
-   Keberhasilan: pengajuan dapat diproses dan masalah data dapat
    ditangani dengan jejak audit.

### Persona E --- Analis/mitra pemerintah (tahap lanjut)

-   Memerlukan ringkasan agregat, periode data yang jelas, dan definisi
    indikator.
-   Tidak boleh otomatis memperoleh data personal atau data pajak
    individual.
-   Keberhasilan: dapat menggunakan laporan untuk diskusi program
    ekonomi lokal tanpa salah menafsirkan data platform sebagai
    statistik resmi kota.

------------------------------------------------------------------------

# 4. Ruang Lingkup Produk

## 4.1 In Scope untuk MVP

1.  Website responsif untuk desktop dan ponsel.
2.  Halaman beranda dan kategori.
3.  Pencarian berdasarkan kata kunci.
4.  Filter kategori, area, kisaran harga, fasilitas, dan kebutuhan.
5.  Daftar hasil dan pengurutan.
6.  Halaman detail tempat.
7.  Informasi menu dan harga jika disediakan.
8.  Alamat dan tautan peta/rute eksternal.
9.  Registrasi/login untuk pemilik usaha dan admin.
10. Formulir pendaftaran atau klaim bisnis.
11. Dashboard pemilik usaha untuk mengedit profil dan menu setelah
    diverifikasi.
12. Dashboard admin untuk mengelola dan memverifikasi data.
13. Pelaporan data salah dan moderasi dasar.
14. Analitik dasar berbasis event.
15. Kebijakan privasi, syarat penggunaan, dan penjelasan label promosi.

## 4.2 In Scope Tahap Berikutnya

-   Akun pengguna dan daftar favorit.
-   Review dan rating dengan moderasi.
-   Promo dengan masa berlaku dan kode promo.
-   Dashboard analitik pemilik usaha yang lebih lengkap.
-   Sponsored listing berlabel iklan.
-   Peta dengan pin tempat.
-   Dashboard agregat untuk mitra pemerintah.
-   Ekspor laporan agregat.
-   Program kampanye kawasan/UMKM.
-   PWA dan notifikasi opsional setelah kebutuhan terbukti.

## 4.3 Di Luar Ruang Lingkup Sampai Ada Validasi

-   Integrasi langsung dengan sistem pajak atau pembayaran pajak.
-   Pemeringkatan kepatuhan pajak atau dugaan pelanggaran usaha.
-   Penentuan besaran pajak berdasarkan estimasi platform.
-   Marketplace pembayaran penuh dan layanan pengantaran.
-   Pemrosesan data lokasi presisi terus-menerus.
-   Sistem iklan otomatis berbasis profil sensitif.
-   Klaim bahwa data pengguna platform mewakili semua penduduk atau
    seluruh transaksi di Bandar Lampung.

------------------------------------------------------------------------

# 5. Alur Pengguna Utama

## 5.1 Alur Penemuan Tempat

1.  Pengguna membuka beranda.
2.  Pengguna mengetik kata kunci atau memilih kategori.
3.  Pengguna menerapkan filter seperti lokasi, harga, fasilitas, atau
    tujuan kunjungan.
4.  Sistem menampilkan daftar tempat yang cocok.
5.  Pengguna mengurutkan hasil berdasarkan relevansi, jarak jika lokasi
    tersedia, rating jika data memadai, atau popularitas.
6.  Pengguna membuka detail tempat.
7.  Pengguna memeriksa foto, menu, harga, jam operasional, fasilitas,
    dan alamat.
8.  Pengguna memilih buka rute, menghubungi bisnis, atau membuka tautan
    media sosial.
9.  Sistem mencatat event analitik yang relevan tanpa mengklaim bahwa
    pengguna benar-benar datang.

## 5.2 Alur Pendaftaran Pemilik Usaha

1.  Pemilik usaha memilih "Daftarkan Usaha" atau "Klaim Usaha".
2.  Pemilik membuat akun dan menyetujui syarat penggunaan serta
    kebijakan privasi.
3.  Pemilik mengisi nama usaha, kategori, alamat, kontak, dan informasi
    dasar.
4.  Pemilik mengirim bukti hubungan dengan usaha sesuai tingkat
    verifikasi yang ditetapkan.
5.  Status pengajuan menjadi "Menunggu verifikasi".
6.  Admin memeriksa kelengkapan dan potensi duplikasi.
7.  Admin menyetujui, menolak dengan alasan, atau meminta perbaikan.
8.  Setelah disetujui, pemilik dapat mengelola profil dan menu.
9.  Perubahan penting dapat ditinjau admin sesuai kebijakan.
10. Sistem mencatat perubahan untuk kebutuhan audit.

## 5.3 Alur Promosi

1.  Pemilik usaha membuat promo dengan judul, deskripsi, syarat, tanggal
    mulai, dan tanggal berakhir.
2.  Sistem memeriksa kelengkapan.
3.  Admin atau aturan moderasi meninjau promo jika diperlukan.
4.  Promo ditampilkan selama masa berlaku.
5.  Pengguna melihat promo dan, bila tersedia, menggunakan kode promo.
6.  Sistem mencatat tampilan dan penggunaan kode yang dapat
    diverifikasi.
7.  Pemilik melihat ringkasan performa promo.
8.  Promo kedaluwarsa otomatis dan tidak lagi tampil sebagai promo
    aktif.

## 5.4 Alur Dashboard Ekonomi (Tahap Lanjut)

1.  Admin platform memeriksa kualitas dan kelengkapan data.
2.  Sistem mengagregasi data sesuai periode dan wilayah.
3.  Data dengan risiko identifikasi individu disembunyikan atau digabung
    pada tingkat yang lebih umum.
4.  Mitra yang diberi wewenang melihat indikator dan definisi metrik.
5.  Laporan menampilkan sumber, periode, cakupan, keterbatasan, dan
    tanggal pembaruan.
6.  Penggunaan laporan untuk kebijakan atau analisis PAD dilakukan oleh
    instansi berwenang menggunakan sumber resmi yang relevan.

------------------------------------------------------------------------

# 6. Kebutuhan Fungsional

Prioritas: - **P0:** wajib untuk MVP. - **P1:** penting setelah alur
inti berfungsi. - **P2:** pengembangan lanjutan.

## 6.1 Place Discovery

### FR-01 --- Beranda (P0)

Sistem menampilkan kolom pencarian, kategori, pilihan tempat, dan bagian
rekomendasi/promo jika data tersedia.

Kriteria penerimaan: - Beranda dapat digunakan pada layar ponsel dan
desktop. - Setiap kartu tempat menampilkan nama, kategori, area, foto
jika tersedia, dan kisaran harga/rating jika data tersedia. - Data yang
tidak diketahui tidak boleh diisi dengan nilai rekaan.

### FR-02 --- Pencarian kata kunci (P0)

Pengguna dapat mencari nama tempat, kategori, menu, alamat/area, atau
kata kunci yang disimpan sebagai tag.

Kriteria penerimaan: - Pencarian mengabaikan perbedaan huruf besar dan
kecil. - Sistem menampilkan keadaan "tidak ada hasil" dan saran untuk
mengubah kata kunci/filter. - Hasil tidak boleh memasukkan tempat yang
tidak relevan hanya untuk memenuhi jumlah hasil.

### FR-03 --- Filter hasil (P0)

Pengguna dapat memfilter kategori, area/kecamatan, kisaran harga,
fasilitas, dan tujuan kunjungan jika atribut tersedia.

Kriteria penerimaan: - Beberapa filter dapat dipakai bersamaan. -
Pengguna dapat menghapus satu filter atau semua filter. - Hasil dan
jumlah hasil diperbarui sesuai filter. - Data yang belum tersedia
ditandai "belum diketahui", bukan dianggap "tidak memiliki fasilitas".

### FR-04 --- Pengurutan (P0)

Sistem menyediakan pengurutan relevansi, terbaru, dan harga jika data
harga terstruktur tersedia. Pengurutan rating/popularitas dapat
ditambahkan bila jumlah dan kualitas datanya memadai.

Kriteria penerimaan: - Label pengurutan jelas. - Sistem tidak mengarang
rating atau jumlah ulasan. - Sponsored listing tidak boleh disamarkan
sebagai hasil organik.

### FR-05 --- Halaman detail tempat (P0)

Menampilkan nama, kategori, deskripsi, alamat, area, jam operasional,
kisaran harga, foto, fasilitas, menu, kontak, tautan sosial, dan rute
sesuai data yang tersedia.

Kriteria penerimaan: - Data kosong tidak ditampilkan sebagai fakta. -
Tautan eksternal berfungsi. - Tanggal pembaruan informasi dapat
ditampilkan. - Pengguna dapat melaporkan informasi yang salah.

### FR-06 --- Peta dan rute (P0)

Sistem menampilkan alamat dan tautan untuk membuka peta/rute eksternal.
Peta tertanam dapat menjadi fitur berikutnya.

Kriteria penerimaan: - Pengguna dapat membuka rute ke lokasi bisnis. -
Klik rute dicatat sebagai interaksi, bukan kunjungan fisik. - Jika
koordinat tidak tersedia, alamat tetap ditampilkan dan admin dapat
memperbaikinya.

### FR-07 --- Rekomendasi berbasis kebutuhan (P0)

Sistem mengurutkan tempat berdasarkan kecocokan dengan preferensi yang
dipilih pengguna.

Input awal: - kategori; - area; - budget; - fasilitas; - suasana/tujuan
kunjungan.

Pendekatan MVP: - Gunakan rule-based scoring. - Beri bobot yang dapat
dikonfigurasi. - Jelaskan faktor kecocokan utama. - Tampilkan hasil yang
paling relevan berdasarkan data tersedia.

Kriteria penerimaan: - Hasil berubah sesuai preferensi. - Data yang
tidak diketahui tidak otomatis diberi skor seolah-olah cocok. - Sistem
tidak menjanjikan bahwa skor merupakan probabilitas objektif atau
kualitas absolut. - Jika tidak ada hasil yang cocok, sistem menyarankan
melonggarkan filter.

### FR-08 --- Favorit (P1)

Pengguna yang masuk dapat menyimpan tempat ke daftar favorit.

Kriteria penerimaan: - Pengguna dapat menambah/menghapus favorit. -
Favorit hanya dapat diakses oleh akun yang bersangkutan.

### FR-09 --- Review dan rating (P1)

Pengguna dapat memberi rating dan ulasan sesuai kebijakan yang
ditetapkan.

Kriteria penerimaan: - Terdapat pelaporan ulasan. - Admin dapat
menyembunyikan konten yang melanggar kebijakan. - Ulasan berbayar atau
hubungan komersial harus ditandai. - Sistem tidak mengklaim ulasan
berasal dari kunjungan terverifikasi kecuali ada mekanisme pembuktian.

## 6.2 UMKM Business Center

### FR-10 --- Registrasi akun bisnis (P0)

Pemilik usaha dapat membuat akun dan mengajukan bisnis.

Kriteria penerimaan: - Email/identitas login divalidasi. - Password
disimpan menggunakan hashing aman. - Pengajuan memiliki status yang
jelas. - Pengguna dapat melihat alasan penolakan/perbaikan.

### FR-11 --- Verifikasi dan klaim bisnis (P0)

Admin dapat menyetujui, menolak, atau meminta perbaikan data bisnis.

Kriteria penerimaan: - Setiap pengajuan memiliki waktu, status, dan
admin peninjau. - Sistem mendeteksi potensi bisnis duplikat berdasarkan
nama, alamat, dan kontak. - Bukti verifikasi hanya dikumpulkan
seperlunya dan diakses oleh petugas berwenang.

### FR-12 --- Kelola profil bisnis (P0)

Pemilik terverifikasi dapat mengubah deskripsi, alamat, kontak, jam
operasional, kisaran harga, fasilitas, dan tautan sosial.

Kriteria penerimaan: - Perubahan tersimpan dan tercatat. - Perubahan
sensitif dapat memerlukan tinjauan admin. - Data publik tidak berubah
menjadi klaim terverifikasi sebelum proses tinjauan selesai jika
kebijakan mensyaratkannya.

### FR-13 --- Kelola menu/produk (P0)

Pemilik dapat menambah, mengubah, dan menonaktifkan item menu/produk,
harga, deskripsi, dan foto.

Kriteria penerimaan: - Harga memakai format numerik yang konsisten. -
Menu yang tidak lagi tersedia dapat dinonaktifkan. - Perubahan harga
menampilkan waktu pembaruan jika relevan. - Platform menjelaskan bahwa
harga dapat berubah dan pengguna sebaiknya memeriksa informasi terbaru.

### FR-14 --- Kelola foto dan media (P0)

Pemilik dapat mengunggah foto yang sesuai ketentuan.

Kriteria penerimaan: - Jenis dan ukuran file dibatasi. - Sistem
memeriksa file upload dan nama file. - Admin dapat menghapus konten yang
melanggar hak cipta atau kebijakan. - Pemilik menyatakan memiliki hak
untuk menggunakan media yang diunggah.

### FR-15 --- Kelola promo (P1)

Pemilik dapat membuat promo yang memiliki masa berlaku dan syarat jelas.

Kriteria penerimaan: - Promo yang kedaluwarsa tidak tampil sebagai
aktif. - Syarat, periode, dan pengecualian ditampilkan. - Promosi
berbayar diberi label. - Penyalahgunaan kode promo dapat dilaporkan.

### FR-16 --- Analitik bisnis (P1)

Pemilik dapat melihat jumlah tampilan profil, klik kontak, klik rute,
klik tautan sosial, dan interaksi promo.

Kriteria penerimaan: - Periode laporan jelas. - Metrik diberi
definisi. - Bot/traffic mencurigakan disaring semampunya. - Sistem tidak
menyebut klik rute sebagai pengunjung nyata atau omzet. - Omzet hanya
ditampilkan bila dilaporkan pemilik atau terhubung ke transaksi yang sah
dan dapat diverifikasi.

## 6.3 Admin Console

### FR-17 --- Manajemen tempat (P0)

Admin dapat menambah, mengubah, menonaktifkan, dan menghapus tempat
sesuai kebijakan.

Kriteria penerimaan: - Tersedia pencarian dan filter daftar bisnis. -
Penghapusan penting memerlukan konfirmasi. - Perubahan tercatat pada
audit log. - Penghapusan permanen mengikuti kebijakan retensi data.

### FR-18 --- Manajemen kategori dan atribut (P0)

Admin dapat mengelola kategori, fasilitas, tag suasana, dan tujuan
kunjungan.

Kriteria penerimaan: - Atribut memiliki nama dan status
aktif/nonaktif. - Perubahan kategori tidak merusak data bisnis yang
sudah ada.

### FR-19 --- Moderasi laporan (P0)

Admin dapat menerima laporan informasi salah, foto bermasalah, promo
kedaluwarsa, atau ulasan tidak pantas.

Kriteria penerimaan: - Laporan memiliki status: baru, ditinjau,
ditindaklanjuti, ditutup. - Ada catatan keputusan. - Pengguna pelapor
tidak otomatis mendapat akses ke data privat pihak yang dilaporkan.

### FR-20 --- Manajemen pengguna dan peran (P0)

Admin dapat mengelola akun dan peran dengan akses minimum yang
diperlukan.

Kriteria penerimaan: - Peran tidak dapat diubah oleh pengguna biasa. -
Akun admin menggunakan pengamanan tambahan bila tersedia. - Aktivitas
penting dicatat.

### FR-21 --- Pelaporan dan ekspor (P1)

Admin dapat mengekspor data operasional yang diperlukan.

Kriteria penerimaan: - Ekspor dibatasi berdasarkan peran. - Data pribadi
yang tidak dibutuhkan tidak disertakan. - File ekspor memiliki waktu
pembuatan dan penjelasan cakupan data.

## 6.4 Local Economic Intelligence dan Government Partnership

Fitur berikut **bukan syarat MVP publik** dan hanya dibangun setelah ada
validasi kebutuhan, tata kelola, dan dasar akses data.

### FR-22 --- Dashboard agregat usaha (P2)

Menampilkan jumlah usaha yang terdaftar di platform menurut kategori,
area, status verifikasi, dan periode.

Kriteria penerimaan: - Dashboard menyebut bahwa cakupan data hanya usaha
yang ada di platform. - Dashboard tidak menyatakan data mewakili semua
usaha di kota. - Periode dan tanggal pembaruan ditampilkan.

### FR-23 --- Tren minat pengguna (P2)

Menampilkan tren pencarian kategori, area yang sering dicari, dan
interaksi promosi dalam bentuk agregat.

Kriteria penerimaan: - Data tidak mengungkap pencarian individu. -
Kelompok data dengan jumlah terlalu kecil disembunyikan atau digabung. -
Metrik tidak ditafsirkan sebagai jumlah pengunjung fisik.

### FR-24 --- Evaluasi program promosi (P2)

Membandingkan hasil kampanye sebelum dan sesudah, atau antar-kampanye,
bila desain pengukuran memungkinkan.

Kriteria penerimaan: - Laporan menjelaskan metode, periode, cakupan, dan
keterbatasan. - Korelasi tidak dinyatakan sebagai sebab-akibat tanpa
desain evaluasi yang memadai. - Hasil kampanye tidak otomatis dinyatakan
meningkatkan PAD.

### FR-25 --- Dashboard kemitraan pemerintah (P2)

Menyediakan akses ke laporan agregat bagi mitra yang disetujui.

Kriteria penerimaan: - Akses diberikan berdasarkan perjanjian dan
peran. - Tidak ada akses ke data pajak individual secara default. -
Setiap laporan mencantumkan definisi metrik dan sumber data. - Ekspor,
akses, dan perubahan izin dicatat.

### FR-26 --- Indikator dukungan PAD (P2)

Platform dapat menyediakan indikator pendukung seperti jumlah usaha yang
terdaftar pada platform, tren promosi, atau hasil kampanye ekonomi
lokal. Perbandingan dengan penerimaan PAD hanya dilakukan menggunakan
data resmi yang diizinkan dan metodologi yang disepakati bersama
instansi berwenang.

Kriteria penerimaan: - Membedakan omzet, nilai transaksi, pendapatan
platform, dan PAD. - Tidak menghitung kewajiban pajak individu. - Tidak
menandai usaha sebagai tidak patuh pajak hanya karena tidak ada dalam
platform. - Tidak mengklaim peningkatan PAD sebagai dampak kausal tanpa
evaluasi yang cukup.

------------------------------------------------------------------------

# 7. Rancangan Sistem Rekomendasi

## 7.1 Tujuan

Menyajikan urutan tempat yang paling sesuai dengan preferensi eksplisit
pengguna, bukan hanya tempat dengan popularitas tertinggi.

## 7.2 Input

-   Kategori tempat.
-   Area atau kecamatan.
-   Budget minimum/maksimum.
-   Fasilitas yang dibutuhkan.
-   Suasana atau tujuan kunjungan.
-   Rating, jika data rating cukup tersedia.
-   Jarak, jika pengguna memilih membagikan lokasi dan sistem memiliki
    koordinat yang layak.

## 7.3 Scoring awal

Bobot awal berikut merupakan asumsi yang perlu diuji:

  Faktor                       Bobot awal
  -------------------------- ------------
  Kecocokan lokasi                    30%
  Kecocokan budget                    20%
  Kecocokan fasilitas                 20%
  Kecocokan tujuan/suasana            15%
  Rating/kualitas ulasan              15%
  Total                              100%

Contoh rumus:

`Skor = (Lokasi × 0,30) + (Budget × 0,20) + (Fasilitas × 0,20) + (Tujuan × 0,15) + (Rating × 0,15)`

Setiap komponen dinormalisasi ke skala yang sama, misalnya 0--100. Jika
rating belum tersedia atau datanya belum memadai, bobot harus
dinormalisasi ulang atau faktor tersebut tidak digunakan. Jangan memberi
rating buatan.

## 7.4 Aturan rekomendasi

1.  Filter wajib diterapkan sebelum pemeringkatan.
2.  Data yang tidak diketahui tidak dianggap cocok secara otomatis.
3.  Hasil berbayar diberi label "Sponsored" dan tidak disamarkan sebagai
    rekomendasi organik.
4.  Pengguna dapat mengubah filter dan melihat perubahan hasil.
5.  Sistem menampilkan alasan kecocokan seperti "sesuai budget",
    "memiliki Wi-Fi", atau "berada di area pilihan".
6.  Popularitas tidak boleh menjadi satu-satunya faktor, agar usaha baru
    tetap berpeluang ditemukan.
7.  Sistem tidak memakai atribut sensitif pengguna untuk menentukan
    rekomendasi.

------------------------------------------------------------------------

# 8. Model Bisnis dan Monetisasi

## 8.1 Prinsip

-   Pengguna dapat melakukan pencarian dasar secara gratis.
-   Pendaftaran profil dasar usaha gratis pada tahap awal untuk
    mempercepat adopsi.
-   Fitur berbayar harus menawarkan manfaat yang terukur.
-   Iklan/sponsored listing selalu diberi label.
-   Pemerintah bukan sumber pendapatan yang diasumsikan pasti; kerja
    sama harus melalui proses resmi.
-   Data pribadi atau data pajak tidak dijual.

## 8.2 Sumber Pendapatan Potensial

### A. Paket bisnis premium

Contoh harga untuk diuji, bukan harga final: - Gratis: profil dasar,
alamat, kategori, kontak. - Premium: Rp49.000--Rp149.000 per bulan untuk
fitur promosi/analitik tambahan yang jelas. - Paket khusus dapat diuji
setelah wawancara dan uji kesediaan membayar.

### B. Kampanye promosi

Contoh harga uji pasar Rp25.000--Rp100.000 per kampanye, bergantung
durasi, penempatan, dan jangkauan. Harga harus diuji dengan calon
pelanggan.

### C. Program kampanye lokal

Kerja sama dengan asosiasi, komunitas, penyelenggara acara, atau
instansi untuk kampanye UMKM/kawasan, berdasarkan kontrak dan ruang
lingkup yang jelas.

### D. Layanan analitik

Laporan bisnis tambahan dapat menjadi bagian dari premium. Analitik
harus menggunakan data yang diperoleh secara sah dan tidak mengungkap
informasi pribadi pengguna.

## 8.3 Simulasi pendapatan platform

Contoh skenario yang bukan proyeksi terjamin: - 100 bisnis berlangganan
× Rp49.000/bulan = Rp4.900.000. - 20 kampanye × Rp100.000 =
Rp2.000.000. - Total pendapatan kotor platform = Rp6.900.000/bulan.

Simulasi ini belum mengurangi hosting, pemasaran, gaji/operasional,
pajak usaha, dan biaya lain. Pendapatan platform tidak sama dengan PAD.

## 8.4 Model Nilai Publik

Nilai publik dapat berupa: - peningkatan eksposur usaha lokal; -
distribusi promosi yang lebih luas; - dukungan informasi untuk program
pengembangan UMKM; - data agregat tentang minat pengguna; - evaluasi
kampanye berbasis indikator yang jelas.

Nilai publik ini harus dibuktikan lewat evaluasi dan tidak boleh
langsung diklaim sebagai kenaikan PAD.

------------------------------------------------------------------------

# 9. Data dan Rancangan Database

Skema awal berikut bersifat konseptual dan dapat disesuaikan saat
implementasi.

## 9.1 Entitas inti

### users

-   id
-   name
-   email
-   password_hash
-   role (`visitor`, `business_owner`, `admin`, `government_viewer` jika
    peran ini kelak diaktifkan)
-   status
-   created_at
-   updated_at
-   last_login_at

### businesses

-   id
-   owner_user_id (nullable untuk entri yang dibuat admin sebelum
    diklaim)
-   name
-   slug
-   category_id
-   description
-   address
-   district/area
-   latitude (nullable)
-   longitude (nullable)
-   phone (nullable)
-   website_url (nullable)
-   instagram_url (nullable)
-   price_min (nullable)
-   price_max (nullable)
-   verification_status
-   publication_status
-   source_type
-   last_verified_at (nullable)
-   created_at
-   updated_at

### categories

-   id
-   name
-   slug
-   description (nullable)
-   is_active

### business_hours

-   id
-   business_id
-   day_of_week
-   open_time (nullable)
-   close_time (nullable)
-   is_closed
-   notes (nullable)

### menu_items

-   id
-   business_id
-   name
-   description (nullable)
-   price (nullable)
-   image_path (nullable)
-   availability_status
-   updated_at

### facilities

-   id
-   name
-   slug
-   is_active

### business_facilities

-   business_id
-   facility_id

### business_photos

-   id
-   business_id
-   image_path
-   caption (nullable)
-   sort_order
-   moderation_status
-   created_at

### tags

-   id
-   name
-   tag_type (suasana, kebutuhan, cuisine, lainnya)
-   is_active

### business_tags

-   business_id
-   tag_id

### promotions

-   id
-   business_id
-   title
-   description
-   terms (nullable)
-   start_at
-   end_at
-   promo_code (nullable)
-   moderation_status
-   is_sponsored
-   created_at

### favorites (P1)

-   user_id
-   business_id
-   created_at

### reviews (P1)

-   id
-   user_id
-   business_id
-   rating
-   comment
-   moderation_status
-   created_at
-   updated_at

### business_claims

-   id
-   business_id
-   applicant_user_id
-   evidence_reference (akses terbatas)
-   status
-   reviewer_user_id (nullable)
-   review_notes (nullable)
-   submitted_at
-   reviewed_at (nullable)

### analytics_events

-   id
-   event_name
-   business_id (nullable)
-   session_identifier (pseudonymous jika dibutuhkan)
-   event_date
-   source/campaign (nullable)
-   metadata_minimal (hindari data sensitif)
-   retention_expiry

### reports

-   id
-   reporter_user_id (nullable)
-   business_id (nullable)
-   report_type
-   description
-   status
-   assigned_admin_id (nullable)
-   resolution_notes (nullable)
-   created_at
-   resolved_at (nullable)

### audit_logs

-   id
-   actor_user_id
-   action
-   entity_type
-   entity_id
-   timestamp
-   change_summary (hindari menyalin data sensitif yang tidak
    diperlukan)

### government_access (P2)

-   id
-   user_id
-   organization_name
-   approved_by
-   agreement_reference
-   access_scope
-   status
-   created_at
-   expires_at

## 9.2 Relasi utama

-   Satu kategori memiliki banyak bisnis.
-   Satu bisnis dapat memiliki banyak menu, foto, jam operasional,
    promo, review, dan laporan.
-   Satu bisnis dapat memiliki banyak fasilitas melalui tabel
    penghubung.
-   Satu bisnis dapat memiliki banyak tag melalui tabel penghubung.
-   Satu pemilik dapat mengelola satu atau lebih bisnis sesuai
    kebijakan.
-   Satu pengguna dapat menyimpan banyak favorit.
-   Klaim bisnis menghubungkan pemohon, bisnis, dan admin peninjau.
-   Akses pemerintah dipisahkan dari peran admin platform dan hanya
    dapat diberikan setelah persetujuan formal.

## 9.3 Prinsip data

-   Gunakan sumber data yang sah dan catat asal data.
-   Jangan mengambil foto, menu, atau deskripsi secara massal tanpa hak
    penggunaan yang sesuai.
-   Pisahkan data publik bisnis dari data akun dan bukti verifikasi
    privat.
-   Jangan mengumpulkan data yang tidak dibutuhkan.
-   Tentukan retensi dan penghapusan data.
-   Siapkan proses koreksi, pembaruan, dan penghapusan sesuai kebijakan
    serta aturan yang berlaku.

------------------------------------------------------------------------

# 10. Peran dan Hak Akses

  ---------------------------------------------------------------------------
  Fitur          Pengunjung     Pemilik usaha   Admin platform Mitra
                                                               pemerintah
  -------------- -------------- --------------- -------------- --------------
  Melihat tempat Ya             Ya              Ya             Ya, bila
                                                               publik

  Search dan     Ya             Ya              Ya             Ya
  filter                                                       

  Menyimpan      Akun, P1       Akun, P1        Sesuai         Tidak otomatis
  favorit                                       kebutuhan      

  Mengajukan     Opsional       Ya              Dapat membuat  Tidak
  bisnis                                        entri          

  Mengedit       Tidak          Bisnis miliknya Ya             Tidak
  profil bisnis                 yang                           
                                terverifikasi                  

  Verifikasi     Tidak          Tidak           Ya             Tidak otomatis
  bisnis                                                       

  Mengelola      Tidak          Tidak           Ya             Tidak
  kategori                                                     

  Melihat        Tidak          Bisnis miliknya Sesuai         Tidak
  analitik                                      kewenangan     
  bisnis                                                       

  Melihat        Tidak          Tidak           Ya             Hanya jika
  dashboard                                                    disetujui
  agregat                                                      
  ekonomi                                                      

  Melihat data   Tidak          Tidak           Tidak secara   Hanya melalui
  pajak                                         default        sistem resmi
  individual                                                   dan kewenangan
                                                               yang sah,
                                                               bukan otomatis
                                                               lewat platform
  ---------------------------------------------------------------------------

Pemisahan peran harus ditegakkan di backend, bukan hanya dengan
menyembunyikan tombol di antarmuka.

------------------------------------------------------------------------

# 11. Kebutuhan Non-Fungsional

## 11.1 Kinerja

-   Halaman utama dan daftar hasil harus terasa cepat pada koneksi
    seluler umum.
-   Gunakan kompresi gambar, pagination, caching yang sesuai, dan indeks
    database.
-   Target awal yang diusulkan: halaman inti memiliki waktu respons
    server p95 di bawah 2 detik pada kondisi uji yang disepakati, tidak
    termasuk keterlambatan layanan pihak ketiga.
-   Ukur kinerja dengan perangkat dan jaringan yang realistis.

## 11.2 Responsivitas dan aksesibilitas

-   Tampilan mendukung ponsel, tablet, dan desktop.
-   Form memiliki label yang jelas dan pesan kesalahan yang mudah
    dipahami.
-   Kontras warna, navigasi keyboard, teks alternatif gambar, dan ukuran
    tombol diperhatikan.
-   Bahasa utama: Bahasa Indonesia yang sederhana.

## 11.3 Keamanan

-   Password di-hash menggunakan algoritma yang sesuai.
-   Gunakan HTTPS di lingkungan produksi.
-   Validasi input di sisi server dan klien.
-   Terapkan perlindungan terhadap SQL injection, XSS, CSRF, brute
    force, dan upload file berbahaya.
-   Gunakan otorisasi berbasis peran pada setiap endpoint.
-   Rahasia API dan kredensial tidak disimpan di repositori publik.
-   Lakukan backup dan uji pemulihan.
-   Catat aktivitas admin penting dan batasi akses log.

## 11.4 Privasi

-   Tampilkan kebijakan privasi dan tujuan pemrosesan data.
-   Minta izin sebelum menggunakan lokasi perangkat.
-   Jangan menyimpan lokasi presisi lebih lama dari yang diperlukan.
-   Minimalkan identifikasi pengguna pada analytics.
-   Sediakan cara untuk mengajukan koreksi atau penghapusan data sesuai
    kebijakan.
-   Jangan menjual data personal.
-   Jangan menggabungkan data platform dengan data pemerintah tanpa
    dasar, persetujuan, dan kontrol yang sesuai.
-   Tinjau kepatuhan terhadap peraturan perlindungan data pribadi yang
    berlaku di Indonesia sebelum peluncuran.

## 11.5 Ketersediaan dan pemeliharaan

-   Target ketersediaan awal dapat ditetapkan setelah pilihan hosting
    dan kebutuhan operasional diketahui.
-   Sediakan log error, backup database, prosedur pemulihan, dan
    pemantauan uptime.
-   Perubahan skema database harus terdokumentasi.
-   Gunakan staging sebelum rilis produksi.

## 11.6 SEO dan keterindeksan

-   Setiap halaman tempat memiliki URL yang stabil.
-   Gunakan judul dan deskripsi yang unik.
-   Jangan membuat halaman tipis atau duplikat hanya untuk mengejar SEO.
-   Data terstruktur dapat ditambahkan setelah kualitas data terjamin.
-   Informasi jam buka dan harga harus diperbarui agar tidak
    menyesatkan.

------------------------------------------------------------------------

# 12. Analitik Produk dan KPI

## 12.1 KPI pengguna

-   Pengguna aktif harian/mingguan/bulanan.
-   Jumlah pencarian.
-   Persentase pencarian yang menghasilkan klik detail.
-   Penggunaan filter.
-   Klik kontak dan klik rute.
-   Persentase pencarian tanpa hasil.
-   Tingkat pengguna yang kembali.

## 12.2 KPI usaha

-   Jumlah bisnis terdaftar.
-   Jumlah bisnis terverifikasi.
-   Jumlah profil yang diperbarui dalam 90 hari.
-   Jumlah pemilik yang aktif menggunakan dashboard.
-   Tampilan profil dan interaksi per bisnis.
-   Kampanye aktif dan penggunaan promo yang dapat diverifikasi.
-   Jumlah bisnis yang berlangganan dan tingkat pembatalan.

## 12.3 KPI kualitas data

-   Persentase tempat dengan alamat valid.
-   Persentase tempat dengan jam operasional terbaru.
-   Persentase menu/harga yang memiliki tanggal pembaruan.
-   Waktu median untuk memproses klaim bisnis.
-   Jumlah laporan informasi salah yang belum diselesaikan.
-   Tingkat duplikasi data.

## 12.4 KPI dampak ekonomi lokal

-   Jumlah kampanye UMKM yang dijalankan.
-   Perubahan interaksi dan penggunaan promo selama kampanye.
-   Perubahan omzet yang dilaporkan sukarela oleh sampel usaha, dengan
    periode dan metode yang jelas.
-   Perbandingan dengan kelompok atau periode pembanding bila
    memungkinkan.
-   Kepuasan pemilik usaha terhadap manfaat platform.

## 12.5 KPI dukungan PAD

Pada tahap lanjut, indikator dapat mencakup: - jumlah usaha yang
tercakup dalam platform per kategori/wilayah; - jumlah program promosi
yang didukung; - perubahan indikator ekonomi lokal yang relevan; -
analisis penerimaan daerah berdasarkan data resmi yang boleh digunakan.

**Batasan interpretasi:** klik rute bukan bukti kunjungan, tampilan
profil bukan transaksi, omzet bukan PAD, dan perubahan PAD tidak dapat
dikaitkan langsung dengan platform tanpa metode evaluasi yang memadai.

## 12.6 Target awal untuk pilot

Target berikut hanya target kerja yang perlu disesuaikan setelah
validasi: - 30--50 tempat terverifikasi pada pilot. - 10--20 pemilik
usaha bersedia diwawancarai atau menguji dashboard. - 5--10 pemilik
usaha aktif memperbarui profil selama pilot. - Semua pencarian, tampilan
detail, klik rute, dan klik kontak inti dapat tercatat dengan definisi
yang terdokumentasi. - Tidak ada kerentanan keamanan kritis yang
diketahui saat peluncuran pilot. - Semua listing memiliki sumber data
dan tanggal pemeriksaan internal.

Target ini bukan bukti dampak ekonomi atau PAD; target tersebut menguji
kesiapan dan penggunaan awal produk.

------------------------------------------------------------------------

# 13. Risiko dan Mitigasi

  -----------------------------------------------------------------------
  Risiko                  Dampak                  Mitigasi
  ----------------------- ----------------------- -----------------------
  Data bisnis tidak       Pengguna kehilangan     Verifikasi, tanggal
  akurat                  kepercayaan             pembaruan, laporan
                                                  kesalahan

  UMKM tidak aktif        Informasi cepat usang   Form sederhana,
  mengelola profil                                pengingat, klaim profil

  Pengguna sedikit pada   Nilai platform rendah   Fokus pada
  awal                                            area/kategori tertentu
                                                  dan kerja sama
                                                  komunitas

  Pemilik tidak mau       Pendapatan rendah       Mulai gratis, uji
  membayar                                        kesediaan membayar,
                                                  ukur manfaat

  Data promosi tidak      Klaim dampak berlebihan Bedakan klik, kode
  menunjukkan transaksi                           promo, transaksi
  nyata                                           terverifikasi

  Review palsu atau       Reputasi rusak          Moderasi, pelaporan,
  konflik kepentingan                             transparansi sponsor

  Listing berbayar        Rekomendasi terasa bias Label sponsored,
  mengurangi kepercayaan                          pisahkan iklan dari
                                                  skor organik

  Penyalahgunaan data     Risiko hukum dan        Minimasi data, kontrol
  pengguna                reputasi                akses, kebijakan
                                                  privasi

  Salah menafsirkan data  Keputusan yang keliru   Label cakupan, definisi
  sebagai statistik kota                          metrik, batasan pada
                                                  laporan

  Pemerintah belum        Modul pemerintah tidak  Bangun produk bisnis
  tertarik bekerja sama   terpakai                independen; validasi
                                                  calon mitra lebih awal

  Perubahan aturan        Perlu penyesuaian       Tinjauan legal berkala
                          proses                  dan konsultasi instansi
                                                  berwenang

  Ketergantungan layanan  Fitur lokasi            Gunakan tautan peta
  peta pihak ketiga       terganggu/berbiaya      sebagai MVP dan pantau
                                                  syarat penggunaan

  Data menu/foto          Keluhan hak cipta       Konten dari pemilik
  digunakan tanpa izin                            atau sumber berizin;
                                                  prosedur takedown
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 14. Asumsi dan Pertanyaan Terbuka

## 14.1 Asumsi yang perlu divalidasi

1.  Pengguna Bandar Lampung membutuhkan satu tempat untuk membandingkan
    tempat berdasarkan budget, fasilitas, suasana, dan lokasi.
2.  Pemilik usaha bersedia mengelola profil jika prosesnya mudah dan
    memberi manfaat.
3.  Profil dasar gratis akan membantu memperoleh cakupan listing awal.
4.  Pemilik usaha tertentu bersedia membayar promosi atau analitik jika
    dampaknya terlihat.
5.  Data interaksi platform dapat membantu evaluasi kampanye lokal,
    tetapi belum tentu cukup untuk mengukur transaksi.
6.  Pemerintah atau organisasi pendukung UMKM mungkin tertarik pada
    laporan agregat, namun kebutuhan dan formatnya belum dikonfirmasi.
7.  Hubungan antara platform dan PAD bersifat potensial dan tidak
    langsung sampai ada evaluasi serta data resmi.

## 14.2 Pertanyaan terbuka

-   Apakah nama akhir tetap NEMU?
-   Apakah MVP hanya fokus kuliner atau juga langsung memasukkan mall
    dan wisata?
-   Apakah pemilik usaha dapat mendaftarkan listing sendiri sejak awal,
    atau data awal dimasukkan admin?
-   Bagaimana verifikasi kepemilikan usaha dilakukan secara
    proporsional?
-   Apakah pengguna perlu akun untuk menyimpan favorit dan menulis
    ulasan?
-   Apakah review masuk MVP atau ditunda?
-   Apakah promo menggunakan kode unik atau hanya halaman promosi?
-   Peta akan berupa tautan eksternal dahulu atau peta tertanam?
-   Apakah ada anggaran untuk domain, hosting, email, peta, dan promosi?
-   Siapa yang menjadi mitra pemerintah pertama, dan kebutuhan data apa
    yang secara resmi mereka perlukan?
-   Apa indikator keberhasilan pilot yang dapat disepakati dengan usaha
    mitra?
-   Bagaimana cara mengukur transaksi tambahan tanpa mengumpulkan data
    yang berlebihan?

------------------------------------------------------------------------

# 15. Rencana Rilis

## Fase 0 --- Discovery dan validasi (Minggu 1--2)

-   Wawancara pengguna dan pemilik usaha.
-   Riset pesaing dan perilaku pencarian tempat.
-   Tentukan area/kategori awal.
-   Buat user journey dan definisi KPI.
-   Validasi apakah ada kebutuhan nyata untuk dashboard ekonomi.

**Output:** ringkasan riset, persona, scope MVP, daftar asumsi yang
telah diuji.

## Fase 1 --- UX dan desain teknis (Minggu 3--4)

-   Wireframe dan prototipe.
-   Uji prototipe dengan calon pengguna.
-   ERD dan rancangan hak akses.
-   Pilih stack dan hosting.
-   Susun kebijakan konten, privasi, dan verifikasi.

**Output:** prototipe yang diuji, spesifikasi database, arsitektur awal.

## Fase 2 --- Pembangunan MVP (Minggu 5--8)

-   Beranda, pencarian, filter, detail tempat.
-   Menu, fasilitas, alamat, tautan rute.
-   Login pemilik dan admin.
-   CRUD bisnis dan menu.
-   Klaim/verifikasi bisnis.
-   Logging analytics inti.
-   Pengujian keamanan dan responsivitas.

**Output:** versi staging yang dapat diuji.

## Fase 3 --- Pilot (Minggu 9--10)

-   Masukkan 30--50 listing yang diperiksa.
-   Uji dengan pengguna nyata.
-   Ajak pemilik usaha mengklaim profil.
-   Perbaiki data dan alur yang membingungkan.
-   Catat baseline penggunaan.

**Output:** laporan pilot, daftar masalah, prioritas perbaikan.

## Fase 4 --- Evaluasi dan rilis awal (Minggu 11--12)

-   Perbaiki bug dan UX.
-   Rilis ke publik dengan cakupan terbatas.
-   Uji promosi awal jika sudah siap.
-   Susun laporan manfaat untuk pemilik usaha.
-   Mulai penjajakan mitra ekonomi lokal.

**Output:** MVP publik, dokumentasi operasional, laporan evaluasi awal.

## Fase 5 --- Pengembangan lanjutan

-   Favorit, review, promo, dan analitik premium.
-   PWA jika kebutuhan mendukung.
-   Dashboard agregat ekonomi.
-   Kerja sama formal dengan pemerintah bila ada kebutuhan dan dasar
    yang sesuai.
-   Evaluasi dampak ekonomi dan, jika data memungkinkan, kontribusi
    terhadap indikator PAD.

Jadwal 12 minggu adalah estimasi untuk MVP sederhana dengan tim kecil
dan ruang lingkup terkontrol. Ketersediaan data, pengalaman tim, dan
integrasi eksternal dapat mengubah jadwal.

------------------------------------------------------------------------

# 16. Rekomendasi Teknologi

## Opsi A --- Prototipe mahasiswa

-   Frontend: HTML, Bootstrap, JavaScript.
-   Backend: PHP.
-   Database: MySQL.
-   Development: VS Code dan XAMPP.
-   Peta: tautan eksternal ke penyedia peta.
-   Hosting: layanan yang mendukung PHP dan MySQL.

## Opsi B --- Aplikasi yang lebih mudah dikembangkan

-   Backend: Laravel.
-   Database: MySQL atau PostgreSQL.
-   Frontend: Blade + Bootstrap untuk MVP; frontend terpisah dapat
    dipertimbangkan nanti.
-   Penyimpanan foto: local/object storage sesuai hosting.
-   Peta: integrasi melalui tautan atau provider peta setelah evaluasi
    biaya dan ketentuan.
-   Deployment: staging dan production terpisah.

Rekomendasi awal: pilih Laravel jika tim cukup nyaman mempelajarinya dan
ingin struktur kode yang lebih terorganisasi. Jika tujuan utamanya
prototipe pembelajaran dalam waktu singkat, PHP dan MySQL sederhana
masih memungkinkan, asalkan keamanan dasar diterapkan.

------------------------------------------------------------------------

# 17. Definisi Selesai (Definition of Done)

Fitur MVP dapat dianggap selesai apabila: 1. Berfungsi sesuai kriteria
penerimaan. 2. Memiliki validasi sisi server. 3. Hak akses diuji untuk
peran yang relevan. 4. Tidak menampilkan data contoh sebagai data nyata.
5. Memiliki keadaan loading, error, kosong, dan berhasil. 6. Responsif
di ponsel dan desktop. 7. Tidak memiliki bug kritis yang diketahui. 8.
Perubahan data penting tercatat. 9. Ada pengujian dasar dan dokumentasi
penggunaan. 10. Data publik memiliki sumber dan proses pembaruan yang
jelas. 11. Kebijakan privasi dan syarat penggunaan tersedia sebelum
peluncuran publik. 12. Metrik analitik memiliki definisi dan
keterbatasan yang terdokumentasi.

------------------------------------------------------------------------

# 18. Keputusan Produk yang Direkomendasikan

Untuk menghindari ruang lingkup terlalu besar, keputusan awal yang
direkomendasikan adalah:

1.  Mulai dari Bandar Lampung dan 30--50 tempat yang diverifikasi.
2.  Prioritaskan cafe, restoran, dan UMKM kuliner.
3.  Bangun pencarian, filter, detail tempat, menu, rute, pendaftaran
    bisnis, dan admin terlebih dahulu.
4.  Gunakan rekomendasi rule-based yang transparan.
5.  Gratis untuk listing dasar pada fase awal.
6.  Tunda review publik dan fitur pembayaran penuh sampai moderasi serta
    operasional siap.
7.  Bangun analitik bisnis setelah event tracking dan definisi metrik
    stabil.
8.  Tunda dashboard pemerintah sampai kebutuhan dan tata kelola data
    divalidasi.
9.  Jangan mengakses atau memproses data pajak individual tanpa
    kewenangan dan dasar yang sah.
10. Ukur dampak usaha sebelum menyatakan platform meningkatkan PAD.

------------------------------------------------------------------------

# 19. Ringkasan Akhir

NEMU dirancang sebagai platform penemuan tempat lokal yang
menggabungkan kebutuhan masyarakat, pertumbuhan usaha lokal, dan
dukungan informasi ekonomi daerah. Produk inti membantu pengguna memilih
tempat yang sesuai; Business Center membantu pemilik usaha mengelola
informasi dan promosi; dashboard agregat pada tahap lanjut membantu
analisis program ekonomi lokal.

Keberhasilan awal tidak ditentukan oleh banyaknya fitur, melainkan oleh
kualitas informasi, kemudahan pencarian, manfaat yang dirasakan pemilik
usaha, dan penggunaan yang berulang. Dampak terhadap PAD harus
diperlakukan sebagai tujuan jangka panjang yang perlu divalidasi,
menggunakan data resmi dan metode evaluasi yang tepat.

**Prinsip produk:** mulai dari masalah pengguna yang nyata, bangun data
yang dapat dipercaya, bantu usaha memperoleh nilai, lalu kembangkan
kemitraan pemerintah berdasarkan kebutuhan dan bukti.

------------------------------------------------------------------------

## Lampiran A --- Contoh User Stories

-   Sebagai pengguna, saya ingin mencari cafe berdasarkan budget agar
    tidak perlu membuka banyak sumber.
-   Sebagai pengguna, saya ingin memfilter fasilitas agar dapat memilih
    tempat untuk mengerjakan tugas.
-   Sebagai pengguna, saya ingin melihat menu dan kisaran harga agar
    bisa memperkirakan biaya.
-   Sebagai pemilik usaha, saya ingin mengelola profil agar informasi
    bisnis saya tetap terbaru.
-   Sebagai pemilik usaha, saya ingin membuat promo agar dapat
    menjangkau pelanggan baru.
-   Sebagai pemilik usaha, saya ingin melihat klik rute dan interaksi
    agar memahami minat terhadap profil saya.
-   Sebagai admin, saya ingin memverifikasi listing agar informasi yang
    tampil lebih dapat dipercaya.
-   Sebagai admin, saya ingin menindaklanjuti laporan agar data yang
    salah dapat diperbaiki.
-   Sebagai analis mitra yang berwenang, saya ingin melihat data agregat
    dengan definisi jelas agar dapat mengevaluasi program promosi lokal.
-   Sebagai pengelola platform, saya ingin membedakan metrik interaksi,
    transaksi, omzet, dan PAD agar laporan tidak menyesatkan.

## Lampiran B --- Event Analytics yang Disarankan

  ----------------------------------------------------------------------------
  Event                        Kapan dicatat           Catatan
  ---------------------------- ----------------------- -----------------------
  `search_submitted`           Pengguna mengirim       Simpan kata kunci
                               pencarian               secara minim dan sesuai
                                                       kebijakan retensi

  `filter_applied`             Filter digunakan        Catat jenis filter,
                                                       bukan data sensitif

  `business_card_clicked`      Kartu tempat dibuka     Bukan bukti kunjungan

  `business_detail_viewed`     Halaman detail dibuka   Saring traffic otomatis
                                                       jika memungkinkan

  `route_clicked`              Tautan rute diklik      Tidak sama dengan
                                                       kunjungan fisik

  `contact_clicked`            Tombol kontak diklik    Tidak menjamin
                                                       komunikasi terjadi

  `social_link_clicked`        Tautan sosial dibuka    Tidak menjamin konversi

  `promotion_viewed`           Promo ditampilkan       Perlu definisi impresi
                                                       yang konsisten

  `promotion_code_redeemed`    Kode promo tervalidasi  Bukti penggunaan promo
                                                       sesuai mekanisme yang
                                                       dibangun

  `business_claim_submitted`   Klaim bisnis dikirim    Data bukti verifikasi
                                                       harus dibatasi aksesnya

  `business_profile_updated`   Profil diperbarui       Catat perubahan penting
                                                       tanpa menyimpan data
                                                       berlebihan
  ----------------------------------------------------------------------------

## Lampiran C --- Glosarium

-   **PAD:** Pendapatan Asli Daerah, yaitu penerimaan daerah dari sumber
    yang ditetapkan peraturan.
-   **MVP:** Minimum Viable Product, versi minimum untuk menguji nilai
    inti produk.
-   **PRD:** Product Requirements Document, dokumen kebutuhan produk.
-   **UMKM:** Usaha Mikro, Kecil, dan Menengah.
-   **Sponsored listing:** Penempatan promosi berbayar yang harus diberi
    label jelas.
-   **Rule-based recommendation:** Sistem rekomendasi menggunakan aturan
    dan bobot yang ditentukan.
-   **Data agregat:** Data yang diringkas untuk menggambarkan kelompok,
    bukan mengungkap individu.
-   **KPI:** Key Performance Indicator, indikator untuk mengukur
    keberhasilan.
-   **ERD:** Entity Relationship Diagram, diagram hubungan entitas dalam
    database.
-   **PWA:** Progressive Web App, website yang dapat memberikan
    pengalaman mirip aplikasi pada perangkat yang didukung.


## Lampiran D — Prinsip Produk dan Checklist Sebelum Peluncuran

### Prinsip produk
1. **Informasi lebih penting daripada banyaknya listing.** Listing yang sedikit tetapi akurat lebih baik daripada banyak listing yang salah.
2. **Jangan mengarang data.** Harga, jam buka, rating, fasilitas, dan status verifikasi harus berasal dari input atau sumber yang jelas.
3. **Rekomendasi harus transparan.** Jelaskan alasan utama sebuah tempat direkomendasikan dan pisahkan konten sponsor dari hasil organik.
4. **Privasi sejak awal.** Kumpulkan data seperlunya, jelaskan tujuan penggunaannya, dan batasi akses berdasarkan peran.
5. **Bukti sebelum klaim dampak.** Interaksi digital bukan bukti kunjungan, transaksi, omzet, atau kenaikan PAD.
6. **Mulai sederhana.** Uji kebutuhan inti sebelum menambah pembayaran penuh, ulasan publik, atau integrasi pemerintah.

### Checklist peluncuran MVP
- [ ] Minimal 30 listing awal telah diperiksa dan memiliki sumber informasi.
- [ ] Semua listing memiliki kategori dan lokasi yang dapat dipahami.
- [ ] Alur pencarian, filter, detail, menu, dan tautan rute telah diuji di desktop dan ponsel.
- [ ] Pemilik usaha tidak dapat mengubah data bisnis milik pihak lain.
- [ ] Admin dapat menyetujui, menolak, dan meminta perbaikan pengajuan.
- [ ] Formulir memiliki validasi dan pesan kesalahan yang jelas.
- [ ] Password tidak disimpan dalam bentuk teks biasa.
- [ ] Upload gambar membatasi tipe dan ukuran file.
- [ ] Tautan eksternal dan kontak diuji.
- [ ] Ada halaman syarat penggunaan dan kebijakan privasi.
- [ ] Label promosi berbayar jelas.
- [ ] Analitik tidak menyimpan data personal secara berlebihan.
- [ ] Backup database dan prosedur pemulihan telah diuji.
- [ ] Tidak ada kredensial atau secret yang tersimpan di repositori publik.
- [ ] Tim memiliki mekanisme menerima laporan data salah.
- [ ] Klaim pemasaran tidak menyebut peningkatan PAD sebagai hasil yang sudah terbukti.

### Definisi pilot yang berhasil
Pilot awal dianggap layak dilanjutkan jika pengguna dapat menemukan tempat yang relevan, pemilik usaha mampu memperbarui informasi tanpa bantuan teknis terus-menerus, admin mampu menjaga kualitas data, dan ada indikasi penggunaan berulang. Keputusan ekspansi harus mempertimbangkan hasil wawancara, analitik, biaya operasional, serta kesiapan data — bukan hanya jumlah akun atau tampilan halaman.
