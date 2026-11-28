import Papa from "papaparse";

export interface Barbershop {
  id_barbershop: string;
  nama_barbershop: string;
  kota_kabupaten: string;
  kecamatan: string;
  alamat_lengkap: string;
  harga_potong_dasar_idr: number;
  rentang_harga_idr: string;
  status_data_harga: string;
  rating: number;
  jumlah_ulasan: number;
  jarak_referensi_km: number;
  skor_fasilitas: number;
  layanan: string;
  fasilitas: string;
  gaya_spesialisasi: string;
  ringkasan_ulasan: string;
  jam_operasional: string;
  telepon: string;
  dokumen_cbf_gabungan: string;
}

export const SHEETS_CSV_URL = "https://docs.google.com/spreadsheets/d/1Q1ah2FlPoX5JDTVS0iNK0x4-WYMTavg3/gviz/tq?tqx=out:csv&sheet=Dataset_Barbershop";

const columns: (keyof Barbershop)[] = ["id_barbershop", "nama_barbershop", "kota_kabupaten", "kecamatan", "alamat_lengkap", "harga_potong_dasar_idr", "rentang_harga_idr", "status_data_harga", "rating", "jumlah_ulasan", "jarak_referensi_km", "skor_fasilitas", "layanan", "fasilitas", "gaya_spesialisasi", "ringkasan_ulasan", "jam_operasional", "telepon", "dokumen_cbf_gabungan"];
const numeric = new Set<keyof Barbershop>(["harga_potong_dasar_idr", "rating", "jumlah_ulasan", "jarak_referensi_km", "skor_fasilitas"]);

function numberFromSheet(value: string): number {
  const cleaned = value.trim().replace(/\s/g, "");
  // Sheets exports Indonesian decimals with commas and thousands with periods.
  return Number(cleaned.includes(",") ? cleaned.replace(/\./g, "").replace(",", ".") : cleaned.replace(/\.(?=\d{3}(?:\D|$))/g, ""));
}

export function parseBarbershopCsv(csv: string): Barbershop[] {
  const parsed = Papa.parse<string[]>(csv, { skipEmptyLines: true });
  if (parsed.errors.length) throw new Error("CSV Google Sheets tidak dapat dibaca.");
  // Some exports merge the title and first header into one cell; others place
  // the title on its own row. Find the header instead of assuming its position.
  const headerIndex = parsed.data.findIndex((row) => row.some((cell) => cell.trim().endsWith("id_barbershop")) && row.includes("nama_barbershop"));
  if (headerIndex < 0) throw new Error("Header dataset tidak ditemukan.");
  const header = parsed.data[headerIndex].map((cell) => cell.trim().endsWith("id_barbershop") ? "id_barbershop" : cell.trim());
  if (!columns.every((column) => header.includes(column))) throw new Error("Kolom dataset tidak lengkap.");
  const rows = parsed.data.slice(headerIndex + 1).filter((row) => row.some((value) => value.trim()));
  const result = rows.map((row) => {
    const record: Record<string, string | number> = {};
    for (const column of columns) {
      const value = (row[header.indexOf(column)] ?? "").trim();
      record[column] = numeric.has(column) ? numberFromSheet(value) : value;
    }
    return record as unknown as Barbershop;
  });
  if (!result.length || result.some((row) => !row.id_barbershop || !row.nama_barbershop || [...numeric].some((key) => !Number.isFinite(row[key] as number) || (row[key] as number) <= 0))) {
    throw new Error("Dataset kosong atau mengandung nilai kriteria tidak valid.");
  }
  return result;
}

export async function fetchBarbershops(): Promise<Barbershop[]> {
  const response = await fetch(SHEETS_CSV_URL, { cache: "no-store" });
  if (!response.ok) throw new Error(`Gagal mengambil dataset (${response.status}).`);
  return parseBarbershopCsv(await response.text());
}
