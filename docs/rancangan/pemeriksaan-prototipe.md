# Pemeriksaan prototipe visual

Status: **DRAF — artefak desain lokal yang hanya dibaca**.

Mockup menggunakan enam barbershop fiktif. Dokumentasi datanya berada di
`desain/data-simulasi.json`, dengan jenis `simulasi` dan dataset `visual-demo-v1`.
Nama, harga, dan rating merupakan contoh; foto merupakan ilustrasi. Dataset ini
bukan data penelitian, backend, atau kontrak API final.

## Yang dapat diperiksa melalui mockup

- Susunan katalog, hierarki informasi kartu, keterbacaan harga dan rating.
- Penempatan navigasi, area preferensi, dan penjelasan fitur yang direncanakan.
- Tampilan responsif dan keterbacaan pada ukuran layar yang berbeda.
- Kejelasan label data simulasi dan foto ilustrasi.

Periksa bahwa enam kartu sesuai dokumentasi simulasi. Rating memakai skala 5.
Jarak dan kepuasan belum tersedia (`null`); jangan tampilkan sebagai angka nol,
hasil pengukuran, atau alasan rekomendasi. Wilayah hanya bertuliskan
“Wilayah contoh”. Urutan kartu bukan peringkat hasil algoritma.

## Yang belum dapat ditunjukkan

- Pencarian, penyaringan, penyimpanan preferensi, lokasi perangkat, atau integrasi API.
- Perhitungan AHP, TOPSIS, CBF, skor hybrid, dan rekomendasi personal.
- Pengelolaan data, autentikasi admin, rincian hitung, atau ekspor evaluasi yang berjalan.
- Validitas data lapangan, ketepatan rekomendasi, maupun keunggulan suatu metode.

Elemen yang menyerupai kontrol pada desain tidak membuktikan fitur telah berfungsi.
Mockup menjadi bahan pembahasan tampilan sebelum implementasi bertahap.

## Uji metode pada tahap berikutnya

Setelah keputusan penelitian dalam `untuk-agen-1.md` disepakati:

- Cocokkan hasil dengan perhitungan manual independen, termasuk presisi dan pembulatan.
- Uji konsistensi AHP, arah benefit/cost, normalisasi, dan penyetaraan skor komponen.
- Uji skor sama, nilai kosong, nol, atribut konstan, kandidat kosong/tunggal,
  preferensi kosong, serta nilai di luar skala sesuai kebijakan yang disepakati.
- Periksa kontribusi preferensi agar penggunaan atribut berulang dapat dijelaskan.
- Bandingkan hybrid dan AHP-TOPSIS dengan dataset, kandidat, serta skenario yang setara.
- Pisahkan data penyetelan dan evaluasi jika parameter dipilih berdasarkan data.
- Cocokkan jejak hitung dan ekspor dengan hasil yang ditampilkan; pastikan dapat diulang.
- Pastikan data simulasi tetap terpisah dari dataset dan hasil evaluasi penelitian.

Daftar ini merupakan rencana pemeriksaan, bukan laporan pengujian algoritma.

## Catatan pengamatan visual sementara

- Tangkapan desktop berukuran 1440 × 1200 dan tangkapan desktop penuh 1440 × 3600
  telah diamati; susunan tampilan terlihat rapi pada kedua tangkapan tersebut.
- Tangkapan mobile native dengan lebar 390 terlihat terpotong. Viewport belum
  terukur, sehingga pengamatan ini belum cukup untuk menyimpulkan adanya bug CSS.
- Tangkapan layar sempit berukuran 560 × 3600 berhasil diperiksa: navigasi, hero,
  label data, serta kartu yang tertangkap tersusun satu kolom tanpa potongan horizontal.
  Bagian bawah halaman tidak seluruhnya tercakup pada tangkapan layar sempit ini.
- Ukuran ponsel 390 piksel belum tervalidasi. Pemeriksaan tambahan CDP tidak
  diselesaikan dan bukan bukti kelulusan pengujian. Skrip percobaan tidak disertakan
  dalam prototipe. Tidak ada pengujian algoritma atau backend pada tahap ini.
