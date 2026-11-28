# Kontrak API Bersama - DRAF

Status: **DRAF untuk seluruh agen; bukan kontrak implementasi final.**
Dokumen ini netral teknologi. Semua endpoint di bawah merupakan usulan.
Master mengoordinasikan perubahan; frontend dan backend menggunakan versi kontrak yang sama.
Backend menjadi sumber validasi, perhitungan, skor, peringkat, serta alasan rekomendasi.
Frontend menyajikan respons backend tanpa menghitung ulang atau mengarang hasil.

## Keputusan yang masih terbuka

Sumber data, wilayah, penentu bobot AHP, rumus rinci, fitur CBF, normalisasi skor,
dan bobot hybrid belum disepakati. Nama dan struktur bidang terkait masih provisional.
**Rekomendasi dan rincian perhitungannya belum diaktifkan sampai metode disepakati.**
Jangan mengembalikan hasil dummy sebagai hasil perhitungan; gunakan status belum tersedia.

## Konvensi data bersama

- ID berupa string stabil; waktu menggunakan ISO 8601 dengan zona waktu.
- `null` berarti tidak tersedia/tidak diketahui; `0` hanya nilai nol yang benar-benar diketahui.
- Nilai wajib yang tidak ada ditolak; daftar kosong berbeda dari nilai yang tidak diketahui.
- Harga menyertakan `currency`, misalnya `IDR`; arti harga (layanan/rentang) harus dinyatakan.
- Jarak menyertakan `unit`, misalnya `km`, serta dasar penghitungan dan referensi lokasi.
- Koordinat menggunakan `latitude`/`longitude` derajat desimal; validasi rentang di backend.
- Rating menyertakan skala dan jumlah ulasan jika tersedia; jangan mengasumsikan skala tertentu.
- Kepuasan pelanggan memiliki definisi, instrumen, dan skala tersendiri setelah disepakati.
- Skor menyertakan `method`, `value`, `scale`, dan `method_version`; skala belum ditetapkan.
- Nilai yang belum dapat dihitung tetap `null` dengan penjelasan; jangan menggantinya dengan nol.
- Respons daftar mendefinisikan `items`, `page`, `page_size`, dan `total` secara konsisten.

## Provenance dan pemisahan dataset

Setiap dataset memiliki `dataset_id`, `dataset_version`, `data_kind`, `sources`,
`collected_at`, `updated_at`, dan cakupan wilayah. `data_kind` hanya `simulasi` atau
`penelitian`; label penelitian menyatakan asal/penggunaan data, bukan bukti validitas metode.
Setiap sumber mencatat identitas/referensi dan cara pengumpulan; tiap data barbershop
merujuk sumbernya. Nilai yang belum diketahui tetap dinyatakan secara eksplisit.
Satu permintaan menggunakan satu dataset/versi; jangan mencampur simulasi dengan penelitian.
Seluruh respons data, perhitungan, dan ekspor membawa identitas serta jenis dataset.
Frontend menampilkan label **DATA SIMULASI** secara jelas pada seluruh tampilan terkait.

## Endpoint usulan: baca katalog dan detail

| Metode dan jalur | Kebutuhan dan respons konseptual |
| --- | --- |
| `GET /api/barbershops` | Dataset, pencarian, filter/pengurutan yang disetujui, paginasi; metadata dataset dan daftar ringkasan. |
| `GET /api/barbershops/{id}` | Profil, foto, area/lokasi, layanan dan harga yang tersedia, rating, atribut terverifikasi, provenance. |

Ringkasan memuat `id`, `name`, `photo`, `area`, harga berunit, rating berskala,
dan jarak jika dapat dihitung. Lokasi pengguna bersifat opsional untuk membaca katalog.
Detail tidak menyertakan alasan personal tanpa konteks perhitungan yang sah.
Filter, kolom atribut, dan aturan pengurutan final menunggu inventaris data.

## Endpoint usulan: rekomendasi (belum aktif)

`POST /api/recommendations` menerima struktur konseptual berikut:

```json
{
  "dataset_id": "<dataset yang tersedia>",
  "dataset_version": "<versi dataset>",
  "preferences": {},
  "location": null
}
```

`preferences` belum memiliki skema final; objek kosong di atas hanya penanda struktur,
bukan input valid yang dijamin diterima. Atribut lokasi dan kebijakan retensinya perlu disepakati.
Preferensi pengguna tidak otomatis menjadi bobot AHP/hybrid. Bobot tidak diterima bebas
dari klien sampai otoritas penetapan dan aturan validasinya ditentukan.
Saat belum aktif, permintaan menghasilkan `409 METHOD_NOT_READY` tanpa skor atau peringkat.

Setelah metode disahkan, respons sukses dirancang memuat:

- `calculation_id`, waktu perhitungan, dataset/versi/jenis, dan konfigurasi metode/versi.
- Input efektif serta keterangan nilai hilang atau alternatif yang tidak memenuhi syarat.
- `results`: identitas barbershop, peringkat, skor berlabel `ahp_topsis`,
  `content_based`, dan `hybrid`, dengan satuan/skala dan status keterhitungannya.
- `reasons`: kode alasan, uraian yang dapat ditampilkan, serta rujukan atribut/tahap
  perhitungan pendukung. Uraian harus dapat ditelusuri, bukan klaim keunggulan empiris.
- Pembanding AHP-TOPSIS menggunakan dataset, alternatif, dan konteks evaluasi yang tercatat.

## Endpoint usulan: jejak perhitungan dan ekspor (belum aktif)

`GET /api/calculations/{calculation_id}` menyediakan snapshot input/data, konfigurasi,
bobot beserta asal penetapannya, tahapan AHP/TOPSIS, komponen CBF, dan penggabungan hybrid
sesuai metode yang disahkan. Simpan presisi perhitungan; pembulatan tampilan diberi keterangan.
ID menunjuk hasil yang dapat direproduksi, bukan menghitung ulang diam-diam dengan data terbaru.
`GET /api/calculations/{calculation_id}/export` adalah usulan ekspor pemeriksaan/evaluasi;
format, metrik evaluasi, dan hak akses belum final. Ekspor mencantumkan provenance dan label data.
Akses rincian/ekspor yang mengandung preferensi atau lokasi wajib dibatasi pada pemilik/admin;
cara identifikasi pemilik dan autentikasi perlu disepakati sebelum endpoint diaktifkan.

## Admin dan galat

Usulan `/api/admin/barbershops` dan `/api/admin/datasets` menangani pengelolaan data.
Operasi tulis membutuhkan autentikasi dan peran `admin` yang diverifikasi backend.
Frontend menyembunyikan kontrol tanpa hak; pemeriksaan frontend bukan kontrol keamanan.
Perubahan data dicatat dan membuat versi baru agar perhitungan lama tetap dapat ditelusuri.

Galat konsisten: `error.code`, `error.message`, `error.fields` (opsional), `request_id`.
Gunakan `400` untuk input tidak valid, `401` belum autentikasi, `403` tidak berhak,
`404` data/ID tidak ditemukan, `409` metode belum siap atau konflik versi,
dan `500` kegagalan internal tanpa membocorkan detail sistem.
UI membedakan galat, hasil kosong, nilai tidak tersedia, dan fitur belum aktif.

## Untuk Agen 1

Finalisasi definisi harga/rating/kepuasan, jarak dan lokasi, data hilang, fitur CBF,
penentu bobot, skala skor, rumus hybrid, serta rancangan evaluasi sebelum mengunci kontrak.
Tidak ada booking, pembayaran, checkout, atau chatbot dalam cakupan kontrak ini.
