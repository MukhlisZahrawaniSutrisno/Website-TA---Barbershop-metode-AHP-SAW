/** The five numeric criteria used in the decision matrix. */
export type SawAlternative = {
  harga_potong_dasar_idr: number;
  jarak_referensi_km: number;
  rating: number;
  jumlah_ulasan: number;
  skor_fasilitas: number;
};

export const SAW_CRITERIA = [
  { key: 'harga_potong_dasar_idr', label: 'Harga', kind: 'cost' },
  { key: 'jarak_referensi_km', label: 'Jarak', kind: 'cost' },
  { key: 'rating', label: 'Rating', kind: 'benefit' },
  { key: 'jumlah_ulasan', label: 'Jumlah Ulasan', kind: 'benefit' },
  { key: 'skor_fasilitas', label: 'Skor Fasilitas', kind: 'benefit' },
] as const;

export type SawResult<T extends SawAlternative> = {
  alternative: T;
  decision: number[];
  normalized: number[];
  score: number;
  rank: number;
};

/** Normalize the provided alternatives and rank them using weighted SAW. */
export function calculateSaw<T extends SawAlternative>(alternatives: T[], weights: readonly number[]): SawResult<T>[] {
  if (weights.length !== 5 || weights.some((weight) => !Number.isFinite(weight) || weight < 0) || weights.reduce((a, b) => a + b, 0) <= 0) {
    throw new Error('SAW membutuhkan lima bobot non-negatif dengan jumlah positif.');
  }
  if (alternatives.length === 0) return [];
  const decisions = alternatives.map((item) => SAW_CRITERIA.map(({ key }) => item[key]));
  if (decisions.some((row) => row.some((value) => !Number.isFinite(value) || value < 0))) {
    throw new Error('Nilai kriteria SAW harus berupa angka non-negatif.');
  }
  const extrema = SAW_CRITERIA.map((criterion, index) => {
    const values = decisions.map((row) => row[index]);
    return criterion.kind === 'cost' ? Math.min(...values) : Math.max(...values);
  });
  const weightSum = weights.reduce((sum, weight) => sum + weight, 0);
  return alternatives.map((alternative, i) => {
    const decision = decisions[i];
    const normalized = decision.map((value, j) => {
      if (SAW_CRITERIA[j].kind === 'cost') {
        // A zero cost is optimal; positive costs score zero when the minimum is zero.
        return value === 0 ? 1 : extrema[j] / value;
      }
      return extrema[j] === 0 ? 0 : value / extrema[j];
    });
    const score = normalized.reduce((sum, value, j) => sum + value * weights[j] / weightSum, 0);
    return { alternative, decision, normalized, score, rank: 0 };
  }).sort((a, b) => b.score - a.score).map((result, index) => ({ ...result, rank: index + 1 }));
}
