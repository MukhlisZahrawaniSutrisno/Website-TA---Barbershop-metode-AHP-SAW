# Untuk Agen 1 — keputusan penelitian dan pemeriksaan metode

Status: **DRAF — untuk pembahasan dan persetujuan penelitian**.

Dokumen ini mencatat pilihan yang masih terbuka. Isinya bukan penetapan rumus,
bobot, sumber data, teknologi, atau klaim bahwa hybrid lebih baik.

## Kerangka yang menjadi arah rancangan

- AHP menentukan bobot kriteria; TOPSIS menghasilkan skor barbershop.
- Content-Based Filtering (CBF) mencocokkan profil atribut dengan preferensi pengguna.
- Hybrid berbobot menggabungkan skor kedua komponen.
- Pembanding penelitian adalah AHP-TOPSIS saja.
- Kriteria awal: rating, harga, jarak, dan kepuasan pelanggan; definisinya belum final.

## Keputusan terbuka

| Topik | Pilihan dan hal yang perlu diputuskan |
| --- | --- |
| Sumber data | Survei langsung, data pengelola, sumber publik yang diizinkan, atau kombinasi. Tentukan izin, provenance, tanggal pengambilan, validasi, dan frekuensi pembaruan. |
| Wilayah dan kandidat | Tetapkan area penelitian, syarat barbershop masuk dataset, serta batas kelengkapan data. Penyaringan kandidat harus konsisten pada kedua metode. |
| Harga | Pilih harga layanan yang setara, paket tertentu, atau ukuran lain yang dapat dipertanggungjawabkan. Tetapkan mata uang, periode, promo, dan perlakuan rentang harga. |
| Jarak | Pilih jarak garis lurus atau rute perjalanan dengan alasan dan sumber koordinat. Tentukan satuan, lokasi acuan, serta alternatif input manual jika lokasi perangkat tidak tersedia. |
| Rating dan kepuasan | Definisikan konstruk, sumber, skala, jumlah penilaian, dan periode masing-masing. Jika sumbernya sama, kaji apakah keduanya mewakili informasi yang tumpang tindih. |
| Penentu bobot AHP | Pilih peneliti, ahli, pengguna, atau kombinasi. Tetapkan instrumen perbandingan, agregasi beberapa penilai, ukuran/ambang konsistensi, dan tindakan jika tidak konsisten. |
| Profil CBF | Tentukan atribut barbershop, representasi profil pengguna, pengkodean kategorikal/numerik, ukuran kecocokan, dan penanganan preferensi kosong. |
| Peran preferensi | Tentukan apakah preferensi hanya masuk CBF atau juga penyaringan/TOPSIS. Jika atribut digunakan berulang, jelaskan pengaruhnya agar tidak terjadi penghitungan ganda yang tidak disengaja. |
| Hybrid | Tentukan bobot gabungan, siapa yang memilih, dasar pemilihan, serta apakah tetap atau bergantung pengguna. Opsi dapat dibandingkan melalui analisis sensitivitas. |
| Normalisasi | Tentukan arah benefit/cost, transformasi tiap kriteria, dan penyetaraan rentang serta arah skor TOPSIS–CBF sebelum penggabungan. Belum ada pilihan rumus final. |
| Data bermasalah | Tetapkan kebijakan nilai kosong, nilai nol, nilai di luar skala, duplikasi, kandidat tunggal, atribut tanpa variasi, dan skor sama. Jangan mengganti nilai tanpa jejak. |
| Evaluasi | Tentukan pertanyaan penelitian, responden atau sumber relevansi, skenario preferensi, metrik, ukuran sampel, dan pelaporan ketidakpastian sesuai rancangan penelitian. |

## Pembanding yang adil

- Gunakan snapshot dataset, kandidat, kriteria, bobot AHP, dan skenario pengguna yang sama
  untuk hybrid dan AHP-TOPSIS; dokumentasikan perbedaan yang memang menjadi perlakuan.
- Jika ada penyaringan atau transformasi, gunakan kebijakan yang setara dan jelaskan
  pengaruhnya terhadap populasi kandidat yang dibandingkan.
- Jika bobot atau parameter disetel berdasarkan penilaian relevansi, pisahkan data
  penyetelan dan evaluasi agar hasil evaluasi tidak digunakan untuk memilih parameter.
- Tetapkan penanganan skor sama dan panjang daftar rekomendasi sebelum evaluasi.
- Laporkan hasil masing-masing metode dan keterbatasannya tanpa menjanjikan peningkatan.

## Pemisahan simulasi dan penelitian

- Setiap dataset memiliki identitas, jenis `simulasi` atau `penelitian`, versi, dan sumber.
- Data simulasi hanya untuk demonstrasi alur dan pemeriksaan teknis; tampilkan labelnya
  pada antarmuka, rincian perhitungan, serta ekspor.
- Satu proses rekomendasi/evaluasi menggunakan satu snapshot dataset yang jelas.
  Data simulasi tidak otomatis dimasukkan ke dataset atau hasil penelitian.
- Perpindahan data ke dataset penelitian memerlukan validasi sumber dan pencatatan,
  bukan sekadar menghapus label simulasi.

## Usulan entitas konseptual

- **Dataset/snapshot:** identitas, jenis data, area, versi, waktu, dan sumber.
- **Barbershop:** identitas, alamat, koordinat, deskripsi, dan atribut profil.
- **Layanan/harga:** jenis layanan yang dibandingkan, nominal, satuan, dan masa berlaku.
- **Observasi kriteria:** nilai, skala, sumber, tanggal, serta status validasi.
- **Konfigurasi metode:** definisi kriteria, penilaian AHP, aturan konsistensi,
  pengaturan CBF, normalisasi, bobot hybrid, dan versi konfigurasi.
- **Skenario preferensi:** input preferensi dan lokasi yang diperlukan; hindari
  penyimpanan identitas atau lokasi pribadi yang tidak dibutuhkan penelitian.
- **Proses perhitungan:** input, kandidat, snapshot, konfigurasi, tahap hitung, dan hasil.
- **Evaluasi:** skenario, penilaian relevansi, parameter, hasil tiap metode, dan ekspor.

Entitas ini belum menentukan tabel fisik, platform database, atau kontrak API final.
Admin perlu pengelolaan dan validasi data, konfigurasi berversi, serta akses jejak hitung.

## Jejak hitung untuk pemeriksaan sidang

- Rekam input, identitas snapshot, versi metode, kandidat yang masuk/keluar, dan alasannya.
- Sertakan perbandingan AHP, bobot, serta hasil pemeriksaan konsistensi.
- Sertakan matriks kriteria, transformasi/normalisasi, tahap TOPSIS, dan skor akhirnya.
- Sertakan profil/preferensi, kontribusi atribut CBF, serta skor kecocokan.
- Sertakan skor yang disetarakan, bobot gabungan, skor hybrid, dan kedua peringkat.
- Tentukan presisi komputasi dan pembulatan tampilan; ekspor harus cukup rinci untuk
  mereproduksi hasil tanpa bergantung pada angka tampilan yang sudah dibulatkan.
- Ekspor evaluasi menyertakan jenis dataset, konfigurasi, skenario, metrik, dan waktu proses.

## Kriteria uji setelah metode disepakati

- Cocokkan contoh kecil dengan perhitungan manual independen dan toleransi yang ditetapkan.
- Periksa arah benefit/cost dan pengaruh perubahan satu kriteria dengan kasus terkontrol.
- Periksa konsistensi AHP, agregasi penilai bila digunakan, dan kebijakan penilaian tidak konsisten.
- Uji ties, missing values, nol, normalisasi bernilai penyebut nol, atribut konstan,
  kandidat kosong/tunggal, preferensi kosong, dan nilai di luar domain.
- Periksa kesetaraan kandidat serta konfigurasi pembanding dan cegah kebocoran evaluasi.
- Pastikan input dan konfigurasi yang sama menghasilkan keluaran yang dapat direproduksi,
  serta rincian/ekspor sesuai hasil rekomendasi yang ditampilkan.
- Pastikan dataset simulasi tidak masuk evaluasi penelitian dan labelnya tetap terbawa.

Urutan berikutnya: bahas keputusan terbuka dengan pembimbing, catat keputusan beserta
alasannya, lalu perbarui spesifikasi bersama dan kontrak API sebelum implementasi metode.
