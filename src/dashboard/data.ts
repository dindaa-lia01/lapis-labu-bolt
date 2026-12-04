export const fmtRp = (n: number) => {
  if (n >= 1_000_000) return `Rp${(n / 1_000_000).toFixed(2).replace('.', ',')} jt`;
  if (n >= 1_000) return `Rp${(n / 1_000).toFixed(0)}rb`;
  return `Rp${n}`;
};

export const fmtRpFull = (n: number) =>
  'Rp' + n.toLocaleString('id-ID');

export interface SparklineItem {
  name: string;
  price: string;
  delta: number;
  data: number[];
  unit: string;
}

export const sparklineItems: SparklineItem[] = [
  { name: 'Telur Ayam', price: 'Rp32.500', delta: 15.0, unit: '/kg', data: [27, 27.5, 28, 28.5, 29, 30, 30.5, 31, 31.8, 32.5] },
  { name: 'Tepung Terigu', price: 'Rp13.000', delta: -4.5, unit: '/kg', data: [14.2, 14, 13.9, 14.1, 13.8, 13.6, 13.5, 13.3, 13.2, 13.0] },
  { name: 'Gula Pasir', price: 'Rp17.500', delta: 2.3, unit: '/kg', data: [17, 17.2, 17.1, 17.3, 17.4, 17.3, 17.5, 17.4, 17.6, 17.5] },
  { name: 'Kemasan', price: 'Rp2.400', delta: 8.0, unit: '/pcs', data: [2.2, 2.2, 2.25, 2.3, 2.3, 2.35, 2.4, 2.5, 2.55, 2.6] },
];

export const weeklyTrend = [
  { label: 'W1', value: 920_000 },
  { label: 'W2', value: 1_050_000 },
  { label: 'W3', value: 880_000 },
  { label: 'W4', value: 1_180_000 },
];

export const dailyAvg = [
  { label: 'Sen', value: 152_000, highlight: false },
  { label: 'Sel', value: 138_000, highlight: false },
  { label: 'Rab', value: 165_000, highlight: false },
  { label: 'Kam', value: 172_000, highlight: false },
  { label: 'Jum', value: 198_000, highlight: false },
  { label: 'Sab', value: 245_000, highlight: true },
  { label: 'Min', value: 178_000, highlight: false },
];

export const categoryComposition = [
  { label: 'Bahan Baku', pct: 46, rp: 2_231_000 },
  { label: 'Kemasan', pct: 18, rp: 873_000 },
  { label: 'Transport', pct: 12, rp: 582_000 },
  { label: 'Operasional', pct: 11, rp: 533_500 },
  { label: 'Sewa Alat', pct: 8, rp: 388_000 },
  { label: 'Lainnya', pct: 5, rp: 242_500 },
];

export const inflationRegression = [
  { label: 'Agu', price: 27_000 },
  { label: 'Sep', price: 28_500 },
  { label: 'Okt', price: 30_200 },
  { label: 'Nov', price: 32_000 },
  { label: 'Des', price: 32_500 },
];

export interface AnomalyItem {
  id: number;
  title: string;
  detail: string;
  amount: string;
  date: string;
  kind: 'typo' | 'high';
}

export const anomalyItems: AnomalyItem[] = [
  {
    id: 1,
    title: 'Nominal tidak wajar',
    detail: 'Gula Pasir 25kg — kemungkinan typo: Rp350.000/kg (normal Rp17.500/kg)',
    amount: 'Rp8.750.000',
    date: '28 Nov 2026',
    kind: 'typo',
  },
  {
    id: 2,
    title: 'Nominal sangat tinggi',
    detail: 'Pembelian Telur Ayam 20kg di Toko Bahan Kue Jaya, 68% di atas rata-rata 90 hari',
    amount: 'Rp740.000',
    date: '26 Nov 2026',
    kind: 'high',
  },
  {
    id: 3,
    title: 'Nominal sangat tinggi',
    detail: 'Sewa Oven Roti harian naik 3x dibanding minggu sebelumnya',
    amount: 'Rp450.000',
    date: '22 Nov 2026',
    kind: 'high',
  },
  {
    id: 4,
    title: 'Nominal tidak wajar',
    detail: 'Tepung Terigu 10kg — selisih hitung subtotal vs qty x harga',
    amount: 'Rp5.000.000',
    date: '18 Nov 2026',
    kind: 'typo',
  },
];

export interface ExpenseRecord {
  id: number;
  date: string;
  items: number;
  store: string;
  total: string;
}

export const expenseRecords: ExpenseRecord[] = [
  { id: 1, date: '29 Nov 2026', items: 2, store: 'Toko Bahan Kue', total: 'Rp185.000' },
  { id: 2, date: '28 Nov 2026', items: 1, store: 'Pasar Segar Samarinda', total: 'Rp96.000' },
  { id: 3, date: '27 Nov 2026', items: 4, store: 'UD Sumber Rejeki', total: 'Rp412.000' },
  { id: 4, date: '25 Nov 2026', items: 2, store: 'Toko Kemasan Mulia', total: 'Rp148.000' },
  { id: 5, date: '23 Nov 2026', items: 1, store: 'Agen Telur Barokah', total: 'Rp310.000' },
];
