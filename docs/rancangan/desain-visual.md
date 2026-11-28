# Temu Barber — spesifikasi desain visual

Status: USULAN FINAL UNTUK DITINJAU, bukan persetujuan metode penelitian.
Keluaran tahap ini adalah prototipe visual lokal HTML/CSS, tanpa JavaScript,
framework, API, atau backend. Nama Temu Barber masih sementara.

## Dasar desain

Pengguna mengizinkan desain orisinal. Visual forumcases.com dan Explora Journal
belum diverifikasi; desain ini tidak diklaim sebagai salinan keduanya.
Suasana yang dituju: tenang, bersih, dan editorial; foto interior serta ruang
kosong membantu pengunjung membaca pilihan tanpa dekorasi berlebihan.

## Warna dan tipografi

| Peran | Nilai | Penggunaan |
| --- | --- | --- |
| Latar utama | #F8F8F4 | Halaman dan ruang antarbagian |
| Hijau gelap | #193C34 | Tombol utama, judul aksen, panel penjelasan |
| Sage | #C8D5C3 | Chip dan latar penanda |
| Teks | #202A25 | Isi, judul, label, dan keterangan |
| Garis | #DDE2DA | Pemisah dan batas kartu dekoratif |

Gunakan Georgia, 'Times New Roman', serif untuk judul besar; gunakan 'Segoe UI',
Arial, sans-serif untuk teks dan kontrol. Tidak ada unduhan font eksternal.
Teks isi sekitar 16px dengan tinggi baris 1,6; judul hero responsif sekitar
40–76px, maksimal tiga baris. Teks keterangan tetap mudah dibaca, sekitar 14px.
Jangan memakai sage atau warna garis sebagai teks kecil di latar gading.

## Susunan halaman desktop

1. Header: nama Temu Barber, tautan Katalog dan Preferensi; hindari menu akun palsu.
2. Penanda terlihat: “Prototipe visual · Data simulasi”.
3. Hero dua kolom: kiri judul “Temukan tempat untuk gaya berikutnya.”,
   pengantar singkat, tautan “Jelajahi katalog”; kanan foto interior ilustrasi.
4. Bagian katalog: judul dan penjelasan dataset. Mockup tahap ini menampilkan
   katalog serta detail; pencarian/filter belum ditampilkan, tanpa kontrol mati.
5. Grid tiga kartu per baris: foto rasio 4:3, nama contoh, wilayah simulasi,
   informasi contoh berlabel, dan detail singkat melalui details/summary native.
6. Panel preferensi: penjelasan tujuan, contoh isian lokasi dan anggaran,
   serta keterangan bahwa isian belum dihitung atau disimpan.
7. Penjelasan metode singkat dan footer status prototipe; tanpa skor hasil buatan.

Lebar isi maksimal sekitar 1200px; margin samping 40–64px dan jarak antarbagian
sekitar 64–96px. Kartu memakai garis tipis, radius sekitar 12px, tanpa bayangan berat.
Panel preferensi dapat memakai latar sage; tombol berisi memakai hijau gelap
dengan teks gading. Gunakan teks biasa untuk menyampaikan batas prototipe.

## Interaksi yang dapat diperiksa

- Tautan bagian menggulir ke katalog atau preferensi; detail dibuka lewat summary.
- Formulir hanya pratinjau; jelaskan bahwa perhitungan belum aktif dan input tidak disimpan.
- Pencarian/filter belum ditampilkan; jangan menambahkan tombol yang tidak berfungsi.
- Semua detail tambahan tetap bertanda data simulasi, bukan hasil algoritma.

## Mobile dan aksesibilitas

Pada lebar kecil, hero bertumpuk dengan pengantar sebelum foto; grid satu kolom.
Margin samping sekitar 20px; keterangan foto tidak terpotong, formulir satu
kolom, dan navigasi tetap berupa tautan terlihat. Tidak perlu menu yang bergantung JS.
Kontrol sentuh ditargetkan setinggi minimal 44px; fokus keyboard terlihat jelas.
Gunakan satu h1, judul berurutan, label terhubung ke input, dan penanda status teks.
Garis dekoratif #DDE2DA tidak cukup untuk menandai kontrol input; gunakan batas
kontrol yang lebih gelap. Periksa kontras teks dan fokus saat implementasi.
Jangan memaksakan animasi; jangan menyembunyikan informasi penting saat hover saja.

## Foto dan integritas data

Foto interior adalah ilustrasi atmosfer; tidak menggambarkan lokasi penelitian.
Cantumkan “Foto ilustrasi” pada gambar/kartu dan tulis sumber serta lisensinya
ketika aset dipilih. Berkas lokal diutamakan agar prototipe tetap bisa dibuka offline.
Alt menggambarkan interior secara singkat, tanpa menyebut nama tempat yang belum terbukti.
Jika foto belum tersedia, gunakan placeholder yang jelas; jangan memalsukan atribusi.
Nama tempat, wilayah, harga, rating, dan kepuasan contoh harus berlabel simulasi;
jarak tidak boleh disiratkan berasal dari lokasi pengguna. Tidak ada skor hybrid contoh.

## Pemeriksaan bagi pemula

Buka berkas HTML lokal; periksa tampilan desktop dan layar sempit. Coba navigasi
bagian dan buka/tutup detail dengan klik serta keyboard. Formulir tidak menghasilkan
rekomendasi pada tahap ini. Pastikan label simulasi terbaca sebelum melihat kartu.
Periksa tidak ada teks terpotong, foto gagal tanpa alternatif, atau tombol mati tanpa
keterangan. Metode dan rumus tetap mengikuti keputusan penelitian yang belum final.
