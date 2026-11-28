# Draf rancangan UI/UX

Status: DRAF — belum disetujui. Dokumen ini memuat usulan struktur fungsional;
arahan visual orisinal diusulkan terpisah, tanpa menetapkan teknologi atau metode penelitian.
Pengguna pengembang masih pemula; pengembangan diasumsikan dimulai dari nol.

## Tujuan dan batas lingkup

Membantu pengunjung menelusuri barbershop dan memperoleh rekomendasi yang
alasannya dapat diperiksa. Mendukung pengelolaan data dan pemeriksaan saat sidang.
Tidak mencakup booking, pembayaran, checkout, atau chatbot.

Referensi awal https://forumcases.com/ belum dapat diakses. Pengguna memberikan
referensi baru https://explorajourneys.com/int/en/explora-journal. Isi HTML-nya
berhasil dibaca: judul jurnal, konten unggulan, kategori, pengurutan, filter/reset,
dan daftar artikel. Ini pengamatan struktur konten, belum pengamatan visual.
Usulan adaptasi: pengantar katalog, filter/urutan, dan daftar barbershop; unggulan bukan hasil algoritma.
Pengguna mengizinkan desain orisinal; screenshot tidak menghambat desain. Visual kedua referensi belum diverifikasi.
Wireframe di bawah merupakan usulan fungsi, bukan salinan tampilan referensi.

## Arahan visual orisinal

**Temu Barber**: katalog editorial, Georgia/Segoe UI, gading #F8F8F4, hijau #193C34,
sage #C8D5C3, teks #202A25, garis #DDE2DA; hero pengantar kiri dan foto kanan.
Grid tiga kolom desktop/satu mobile, pencarian, chip, kartu, panel preferensi, dan details native.
Data simulasi dan foto ilustrasi diberi label; prototipe HTML/CSS belum memiliki fungsi pencarian,
filter, lokasi, atau perhitungan. Detail: [desain-visual.md](desain-visual.md).

## Alur dan halaman

1. **Katalog:** pengunjung menelusuri kartu dan membuka detail tanpa mengisi preferensi.
2. **Preferensi dan lokasi:** pengunjung mengisi preferensi dan lokasi, lalu mengirim formulir.
3. **Hasil rekomendasi:** pengunjung melihat urutan, ringkasan input, skor berlabel metode,
   dan alasan yang diturunkan dari perhitungan. Input dapat diubah untuk menghitung ulang.
4. **Detail barbershop:** informasi, sumber data, dan nilai kriteria yang tersedia.
5. **Rincian perhitungan:** input dan tahapan metode yang disepakati dapat diperiksa;
   tampilkan hasil hybrid dan pembanding AHP-TOPSIS dengan penjelasan labelnya.
6. **Admin:** pengelolaan data, sumber, status dataset, pemeriksaan kelengkapan,
   dan ekspor evaluasi sesuai spesifikasi bersama. Halaman ini memerlukan akses admin.

## Wireframe teks katalog

```text
[Nama sistem]                  [Katalog] [Cari Rekomendasi]
[Penanda dataset: DATA SIMULASI / DATA PENELITIAN]
[Judul dan penjelasan singkat tujuan sistem]
[Tombol Cari Rekomendasi]
[Pencarian nama] [Filter yang telah disepakati] [Hapus filter]
[Jumlah hasil] [Urutan katalog yang dijelaskan]
+----------------------+ +----------------------+
| Foto / penanda kosong | | Foto / penanda kosong |
| Nama dan wilayah     | | Nama dan wilayah     |
| Rating | Harga       | | Rating | Harga       |
| Jarak jika tersedia  | | Jarak jika tersedia  |
| Lihat Detail         | | Lihat Detail         |
+----------------------+ +----------------------+
[Navigasi hasil bila diperlukan]
[Keterangan sumber dan status data]
```

Urutan katalog tidak boleh diberi label rekomendasi personal sebelum perhitungan.
Foto yang belum tersedia memakai penanda kosong, tanpa menyiratkan foto tempat asli.

## Formulir dan hasil

- Jelaskan setiap input dengan bahasa sederhana; hindari mewajibkan pengguna memahami AHP/TOPSIS.
- Minta lokasi saat diperlukan, dengan penjelasan kegunaannya dan alternatif input manual.
- Jangan menyamakan preferensi pengguna dengan bobot AHP sebelum disepakati.
- Tampilkan satuan harga dan jarak; definisi nilai serta rentangnya menunggu keputusan penelitian.
- Hasil menyertakan ringkasan input dan akses ke rincian perhitungan, tanpa klaim akurasi.
- Pembaruan input menandai hasil sebelumnya sebagai belum dihitung ulang.

## Perilaku pada layar kecil dan aksesibilitas

- Kartu disusun satu kolom bila ruang terbatas; kontrol dan teks tidak terpotong.
- Filter dapat diringkas dalam panel yang tetap menunjukkan filter aktif.
- Formulir memakai label terlihat, petunjuk, dan pesan kesalahan di dekat input.
- Navigasi dapat dipakai dengan keyboard; fokus terlihat dan status tidak dibedakan lewat warna saja.
- Tabel perhitungan dapat digulir mendatar dengan judul kolom dan satuan tetap jelas.
- Detail hitungan dapat dibuka bertahap; semua input penting tetap dapat diperiksa.

## Keadaan kosong dan kesalahan

- **Belum ada data:** jelaskan kondisi dataset; jangan membuat kartu contoh tanpa label simulasi.
- **Pencarian tidak cocok:** pertahankan pencarian dan tawarkan hapus filter.
- **Lokasi ditolak/tidak tersedia:** jelaskan kondisi dan sediakan input manual; jangan menampilkan jarak palsu.
- **Input tidak valid:** tunjukkan kolom bermasalah dan pertahankan input lain.
- **Data kriteria tidak lengkap:** tandai nilai yang tidak tersedia; perlakuan algoritma belum diputuskan.
- **Memuat/gagal mengambil data:** tampilkan status, pilihan mencoba kembali, dan pertahankan formulir.
- **Perhitungan belum dapat dijalankan:** jelaskan data atau konfigurasi yang belum siap, tanpa skor buatan.

## Pemisahan dataset dan keputusan tertunda

Data simulasi dan penelitian dipisahkan; labelnya terlihat di katalog, detail, hasil,
rincian, admin, dan ekspor. Sumber data dan identitas dataset mengikuti kontrak bersama.

**Untuk Agen 1:** tetapkan definisi rating dan kepuasan, atribut CBF, sumber dan
wilayah data, cara menghitung jarak, penentu bobot AHP, normalisasi skor, bobot
hybrid, serta penanganan data kosong sebelum memfinalkan formulir dan alasan hasil.
Spesifikasi dan kontrak API bersama tetap menjadi acuan; dokumen ini tidak menetapkannya.
