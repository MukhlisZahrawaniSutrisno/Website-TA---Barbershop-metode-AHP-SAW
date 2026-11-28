# Rancangan bersama

Status: DRAF, 20 Oktober 2026. Prototipe visual orisinal telah dibuat untuk ditinjau. Implementasi aplikasi dan metode belum dimulai.

## Tujuan dan asumsi kerja

Membangun website skripsi untuk membantu pengguna memilih barbershop dengan katalog, preferensi, rekomendasi beralasan, dan perhitungan yang dapat diperiksa saat sidang. Pengguna pemula; master menangani kode dan menjelaskan cara menjalankan serta memahami hasil setiap tahap.

Asumsi sementara: dimulai dari nol karena folder kerja awal kosong dan pengguna meminta dilanjutkan. Jika ada kode di tempat lain atau ketentuan kampus, evaluasi terlebih dahulu sebelum mengubah pilihan teknologi.

Keberhasilan pengembangan: pengguna dapat menelusuri kandidat, memasukkan preferensi yang didefinisikan penelitian, memahami hasil, dan memeriksa ulang perhitungannya. Keberhasilan penelitian memerlukan rancangan evaluasi tersendiri; aplikasi berjalan bukan bukti akurasi atau keunggulan hybrid.

## Referensi visual

Master telah mencoba https://forumcases.com/ melalui alat penelusuran. Situs tidak dapat diakses melalui alat tersebut. Tidak ada kesimpulan mengenai warna, tata letak, tipografi, atau komponen situs referensi.

Pengguna kemudian memberikan referensi baru: https://explorajourneys.com/int/en/explora-journal. Isi halaman berhasil diakses melalui penelusuran pada 20 Oktober 2026. Struktur yang teridentifikasi mencakup judul jurnal, konten unggulan, kategori, pilihan pengurutan, tombol penerapan/reset filter, serta daftar artikel. Temuan ini berasal dari ekstraksi isi HTML, bukan screenshot atau pengamatan tampilan browser.

Pengguna kemudian mengizinkan kreasi desain orisinal. Arah Temu Barber kini memakai palet gading/hijau dan komposisi editorial sendiri, bukan mengaku meniru visual Explora. Screenshot referensi tidak menjadi penghambat desain orisinal. Lihat [desain visual](desain-visual.md) dan [prototipe lokal](../../desain/index.html).

Adaptasi fungsional yang diusulkan: pengantar katalog, filter, pengurutan, dan daftar barbershop. Kategori/atribut filter harus menyesuaikan data yang disepakati. Prototipe tahap ini memuat katalog dan detail tanpa kontrol pencarian/filter yang belum berfungsi; keduanya tetap bagian kebutuhan aplikasi berikutnya. Warna, font, komposisi gambar, dan perilaku responsif situs referensi belum diverifikasi.

## Cakupan halaman

| Halaman | Kebutuhan |
| --- | --- |
| Beranda/katalog | Pencarian, kartu barbershop, filter dan urutan yang sesuai data |
| Preferensi | Input kebutuhan dan lokasi; alternatif lokasi manual |
| Hasil | Peringkat, skor terpisah dengan label, alasan dari hasil backend |
| Detail | Profil, layanan/harga, lokasi, sumber dan tanggal data |
| Rincian perhitungan | Input, konfigurasi, tahap metode, hasil pembanding |
| Admin | Pengelolaan data, sumber, konfigurasi yang disepakati, ekspor evaluasi |

Booking, pembayaran, checkout, dan chatbot berada di luar cakupan. Akun pengunjung belum diperlukan oleh alur awal; pengelolaan admin tetap memerlukan autentikasi dan otorisasi pada tahap implementasinya.

## Pilihan teknologi untuk dibahas

Usulan utama: satu aplikasi **Laravel + Blade**, HTML/CSS dan JavaScript secukupnya, serta **SQLite untuk pengembangan lokal**. Frontend dan backend berada dalam satu proyek. Algoritma ditempatkan pada layanan backend yang dipanggil oleh halaman maupun API agar tidak ada dua implementasi perhitungan.

Dasar usulan: memusatkan halaman, validasi, data, dan algoritma dalam satu aplikasi agar cara menjalankannya mudah diterangkan. Kesesuaian database untuk hosting dan volume data harus ditinjau sebelum publikasi.

Alternatif yang dipertimbangkan:

- PHP tanpa framework: sedikit persiapan awal, tetapi struktur validasi, akses data, dan keamanan harus dirangkai sendiri.
- Frontend terpisah dan backend API: dapat dipilih jika sudah ada kode atau kebutuhan khusus, tetapi menambah bagian yang perlu dijalankan dan diintegrasikan.

Pemeriksaan lokal menemukan PHP 8.2.12, Composer 2.9.5, Node.js 24.14.1, serta ekstensi PDO SQLite. Belum ada pemasangan atau perubahan perangkat lunak.

Dokumentasi Laravel melalui Context7 menyatakan Laravel 13 memerlukan PHP minimal 8.3, dengan dukungan keamanan sampai 17 Maret 2028. Laravel 12 mendukung PHP 8.2, tetapi dukungan keamanannya berakhir 24 Februari 2027. Usulan untuk proyek baru adalah Laravel 13 setelah menyiapkan PHP yang kompatibel; PHP yang terpasang saat ini belum cukup. Versi runtime dan framework harus dikonfirmasi bersama sebelum scaffold, bukan memasang versi tidak kompatibel.

Sumber dokumentasi: [kebijakan dukungan Laravel](https://github.com/laravel/docs/blob/13.x/releases.md), [Blade](https://github.com/laravel/docs/blob/13.x/blade.md), dan [struktur direktori](https://github.com/laravel/docs/blob/13.x/structure.md). Penelusuran Context7 dilakukan pada 20 Oktober 2026.

## Kesepakatan antarbagiannya

- UI/UX dan frontend tidak membuat skor atau alasan sendiri; backend menyediakan hasil dan jejaknya.
- Kontrak API pada dokumen terpisah adalah usulan bersama; perubahan harus ditinjau master serta frontend dan backend sebelum diterapkan.
- Satuan, nilai kosong, sumber data, jenis dataset, dan versi metode harus konsisten pada halaman, API, dan ekspor.
- Data simulasi harus berlabel dan terpisah dari data penelitian, termasuk pemilihan kandidat perhitungan.
- Simpan input dan konfigurasi untuk setiap perhitungan agar hasil lama dapat diperiksa meski data kemudian berubah.
- Saat metode belum disepakati, hasil rekomendasi belum tersedia; jangan mengisinya dengan skor buatan.

## Pembagian tanggung jawab dan file saat ini

| Penanggung jawab | File rancangan | Tanggung jawab berikutnya |
| --- | --- | --- |
| Master | README.md, dokumen ini | Kebutuhan, teknologi, spesifikasi, integrasi, pengujian |
| UI/UX | ui-ux.md | Alur, wireframe, desain responsif |
| Frontend | kontrak-api.md | Halaman dan integrasi API bersama backend |
| Backend/algoritma | untuk-agen-1.md | Data, admin, API, algoritma, jejak hitung, ekspor |

Pembagian file aplikasi ditetapkan setelah stack dan struktur proyek disepakati. Jangan membuat folder implementasi dari asumsi stack yang belum final. File kontrak API milik bersama secara substansi, satu penulis pada satu waktu.

## Tahap pengerjaan dan cara memeriksa

1. Rancangan awal dan prototipe visual: tinjau dokumen serta buka desain/index.html. Screenshot referensi bersifat opsional untuk desain orisinal. Selesaikan keputusan teknologi dan penelitian yang diperlukan untuk tahap implementasi terdekat.
2. Katalog simulasi: setelah spesifikasi dan rencana disepakati, siapkan aplikasi lalu bangun katalog/detail. Periksa label simulasi, pencarian, data kosong, dan tampilan layar kecil. Berikan panduan menjalankan sesuai stack yang benar-benar dipasang.
3. Data dan admin: pengelolaan data, sumber/tanggal, pemisahan dataset, validasi, dan akses admin. Uji bahwa pengguna umum tidak dapat mengubah data.
4. Metode: implementasikan bagian yang telah diputuskan, mulai AHP-TOPSIS pembanding lalu CBF dan hybrid. Verifikasi dengan contoh hitung manual independen; rumus yang belum disepakati tetap diblokir.
5. Integrasi: hubungkan formulir, hasil beralasan, dan rincian perhitungan. Uji perubahan lokasi/preferensi, data tidak lengkap, serta keterlacakan hasil.
6. Penelitian: gunakan data penelitian yang sah sesuai sumbernya, jalankan evaluasi yang disepakati, dan ekspor hasil beserta metadata. Jangan mencampurkan simulasi dalam pelaporan penelitian.

Setiap tahap implementasi harus menyertakan panduan menjalankan, hal yang dapat diperiksa pengguna, dan penjelasan hasil. Pada tahap rancangan ini belum ada perintah menjalankan aplikasi atau hasil pengujian algoritma.

## Untuk Agen 1

Sumber data, wilayah, definisi kriteria, penentu bobot AHP, fitur dan rumus CBF, jarak, normalisasi, bobot hybrid, serta prosedur evaluasi masih terbuka. Lihat daftar pertanyaan pada dokumen khusus. Preferensi pengguna tidak otomatis berarti bobot AHP pengguna. Rating dan kepuasan tidak otomatis dianggap dua ukuran independen.
