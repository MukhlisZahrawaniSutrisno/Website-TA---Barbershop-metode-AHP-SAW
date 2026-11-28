/** Saaty random index for a five-criterion pairwise comparison. */
export const AHP_RANDOM_INDEX = 1.12;

export type AhpResult = {
  weights: number[];
  lambdaMax: number;
  consistencyIndex: number;
  consistencyRatio: number;
  isConsistent: boolean;
};

/** Calculate the principal eigenvector by power iteration and Saaty's consistency ratio. */
export function calculateAhp(matrix: number[][]): AhpResult {
  const n = matrix.length;
  if (n !== 5 || matrix.some((row) => row.length !== n || row.some((v) => !Number.isFinite(v) || v <= 0))) {
    throw new Error('Matriks AHP harus berukuran 5 × 5 dengan nilai positif.');
  }
  let weights = Array<number>(n).fill(1 / n);
  for (let iteration = 0; iteration < 1000; iteration++) {
    const product = matrix.map((row) => row.reduce((sum, value, j) => sum + value * weights[j], 0));
    const total = product.reduce((sum, value) => sum + value, 0);
    const next = product.map((value) => value / total);
    const delta = Math.max(...next.map((value, i) => Math.abs(value - weights[i])));
    weights = next;
    if (delta < 1e-12) break;
  }
  const lambdaMax = matrix.reduce((sum, row, i) => sum + row.reduce((s, value, j) => s + value * weights[j], 0) / weights[i], 0) / n;
  const consistencyIndex = Math.max(0, (lambdaMax - n) / (n - 1));
  const consistencyRatio = consistencyIndex / AHP_RANDOM_INDEX;
  return { weights, lambdaMax, consistencyIndex, consistencyRatio, isConsistent: consistencyRatio < 0.1 };
}

/** Build a reciprocal pairwise matrix from a positive priority vector. */
export function matrixFromWeights(weights: number[]): number[][] {
  if (weights.length !== 5 || weights.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new Error('Lima bobot positif diperlukan.');
  }
  return weights.map((left) => weights.map((right) => left / right));
}

export const AHP_PRESETS = {
  'Hemat Mahasiswa': [0.4, 0.2, 0.17, 0.08, 0.15],
  'Rating Utama': [0.12, 0.12, 0.4, 0.24, 0.12],
  'Terdekat & Nyaman': [0.12, 0.4, 0.16, 0.08, 0.24],
} as const;
