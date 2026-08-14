Product Requirements Document (PRD)
Website UMKM Bu Purwati — Versi 1 UMKM (Multi Produk)
	
Dokumen	PRD - Website UMKM Bu Purwati
Versi	1.0 (Draft)
Tanggal	13 Agustus 2026
Status	Draft untuk Review
1. Latar Belakang

UMKM milik Bu Purwati berlokasi di Blumah RT 8 RW 3, telah berdiri sejak 2010, memproduksi aneka makanan olahan tradisional: renginan, keripik singkong, jenang, lapis, wajik, dan gemblong. Saat ini penjualan masih mengandalkan pasar lokal, sementara target ke depan adalah menjangkau pasar luar desa dan luar negeri. Website ini dibuat untuk mendukung target tersebut.

2. Tujuan Produk
Memperkenalkan profil dan sejarah usaha Bu Purwati ke pasar yang lebih luas.
Menampilkan katalog seluruh produk beserta harga secara jelas.
Membangun kepercayaan calon pembeli luar desa/luar negeri melalui cerita proses produksi dan testimoni.
Mempermudah proses pemesanan (menjawab tantangan utama: pemasaran/penjualan).
Meningkatkan visibilitas online melalui konten blog (SEO).
3. Target Pengguna
Persona	Kebutuhan Utama
Pembeli lokal (dalam desa)	Info produk, harga, cara beli langsung
Pembeli luar desa/kota	Katalog produk, cara pesan & kirim
Pembeli/reseller luar negeri	Kredibilitas usaha, sertifikasi, opsi pengiriman
Wisatawan/oleh-oleh	Produk unggulan, testimoni
4. Ruang Lingkup
4.1 Dalam Lingkup
6 halaman: Homepage, Tentang Kami, Produk (katalog multi-produk), Testimoni, Blog, Kontak
Katalog produk dengan harga per satuan
Tombol pemesanan langsung via WhatsApp per produk
Desain responsif mobile-first (mayoritas pembeli akan akses via HP)
4.2 Di Luar Lingkup
Pembayaran online otomatis (checkout/payment gateway) — pemesanan tetap manual via WhatsApp
Sistem stok/inventori otomatis
Multi-bahasa (opsional fase berikutnya jika serius ke pasar luar negeri)
5. Rincian Fitur
5.1 Homepage

Functional Requirements:

Hero section: nama usaha, tagline (mis. "Camilan Tradisional Asli Blumah, Sejak 2010"), foto produk unggulan
Highlight 4-6 produk terlaris dengan harga & tombol "Pesan Sekarang"
Cuplikan cerita usaha (2-3 kalimat) + link ke "Tentang Kami"
Cuplikan testimoni pembeli
Cuplikan artikel blog terbaru
Info kontak cepat (WhatsApp, alamat) di footer

Acceptance Criteria:

Tombol pesan langsung terhubung ke WhatsApp dengan pesan otomatis (mis. "Halo, saya ingin pesan Keripik Singkong 1kg")
Waktu muat halaman < 3 detik
5.2 Tentang Kami

Functional Requirements:

Cerita berdirinya usaha sejak 2010
Lokasi usaha: Blumah RT 8 RW 3 kecamatan plantungan kab Kendal
Cerita proses produksi (mis. proses pembuatan jenang/wajik dari bahan ketan) sebagai nilai jual & bukti keaslian
Cerita tantangan usaha (bahan baku & harga singkong yang fluktuatif) — bisa dikemas sebagai nilai "produk musiman/dibuat dengan penuh perjuangan" untuk storytelling
Foto proses produksi & foto Bu Purwati/tim

Acceptance Criteria:

Konten mudah diedit tanpa bantuan developer (CMS)
5.3 Produk (Katalog Multi-Produk)

Data produk saat ini:

Produk	Harga	Satuan
Renginan	Rp40.000	per kg
Keripik Singkong	Rp17.500	per kg
Jenang	Rp70.000	per kg
Lapis	Rp60.000	per loyang
Wajik	(perlu data harga)	-
Gemblong	(perlu data harga)	-

Functional Requirements:

Tampilan grid/katalog seluruh produk dengan foto, nama, harga, satuan
Filter/kategori (opsional jika produk bertambah banyak, mis. "Keripik", "Jenang & Wajik")
Halaman/detail per produk: deskripsi, foto lebih dari 1 sudut, bahan baku, tahan berapa lama (opsional, penting untuk pembeli jauh/luar negeri)
Catatan harga dinamis: "Harga dapat berubah sewaktu-waktu mengikuti harga bahan baku, hubungi kami untuk harga terkini"
Tombol "Pesan via WhatsApp" di setiap produk

Acceptance Criteria:

Admin (Bu Purwati/keluarga) dapat mengubah harga & menambah produk baru tanpa developer
Semua produk memiliki foto yang jelas dan menarik
5.4 Testimoni

Functional Requirements:

Daftar testimoni pembeli (nama, asal kota/negara jika ada, isi testimoni, rating opsional)
Tampilan carousel/grid
Highlight testimoni dari pembeli luar desa/luar negeri (jika sudah ada) untuk memperkuat kredibilitas target pasar

Acceptance Criteria:

Minimal 3 testimoni tampil di homepage
Admin dapat menambah testimoni baru dengan mudah
5.5 Blog/Artikel

Functional Requirements:

Artikel seputar: cerita di balik produk, proses pembuatan, tips penyajian/oleh-oleh, event/pameran yang diikuti
Struktur SEO-friendly (judul, meta description, slug URL)
Kategori/tag sederhana

Acceptance Criteria:

Minimal 1 artikel baru per bulan agar SEO efektif
Artikel dapat dibagikan ke media sosial
5.6 Kontak

Functional Requirements:

Nomor WhatsApp utama (klik untuk chat langsung) : +62 852-1980-6278
Alamat lengkap: Blumah RT 8 RW 3
Info pengiriman: area yang sudah dijangkau, opsi ekspedisi untuk luar kota/luar negeri
Form kontak untuk pertanyaan/kerja sama reseller
Peta lokasi (Google Maps)

Acceptance Criteria:

Tombol WhatsApp berfungsi di semua perangkat (desktop & mobile)
6. Kebutuhan Non-Fungsional
Kategori	Requirement
Performa	Waktu muat < 3 detik, ringan untuk akses HP dengan koneksi terbatas
Responsif	Prioritas mobile-first
SEO	Meta title/description tiap halaman, sitemap.xml
Kemudahan Kelola	Admin non-teknis (Bu Purwati/keluarga) bisa update produk & harga sendiri
Keamanan	HTTPS/SSL
7. Sitemap
Home
├── Tentang Kami
├── Produk
│   └── Detail Produk (Renginan, Keripik Singkong, Jenang, Lapis, Wajik, Gemblong)
├── Testimoni
├── Blog
│   └── Detail Artikel
└── Kontak
8. Metrik Keberhasilan (KPI)
Jumlah klik tombol "Pesan via WhatsApp" per bulan
Jumlah pengunjung dari luar desa/luar kota (via Google Analytics — lokasi)
Jumlah pengunjung dari luar negeri (jika target tercapai)
Peringkat pencarian untuk kata kunci "keripik singkong Blumah / jenang Blumah" dll
9. Data yang Masih Perlu Dilengkapi
 Harga produk Wajik & Gemblong
 Nomor WhatsApp/kontak resmi
 Foto produk & proses produksi
 Info legalitas (PIRT/halal) jika sudah ada — penting untuk target pasar luar negeri
 Data pengiriman: sudah pernah kirim ke mana saja

 delpoy ke vercel
