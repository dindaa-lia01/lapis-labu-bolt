import { Upload, ArrowRight, Sun, Moon, AlertTriangle, TrendingUp, Wallet, CalendarDays, Hash, Tag, ChevronDown, ChevronUp, ShieldAlert, FileBarChart } from 'lucide-react';
import { useState } from 'react';
import Sidebar from './dashboard/Sidebar';
import { PumpkinArt, Card } from './dashboard/ui';
import Sparkline from './dashboard/charts/Sparkline';
import LineChart from './dashboard/charts/LineChart';
import BarChart from './dashboard/charts/BarChart';
import RegressionChart from './dashboard/charts/RegressionChart';
import {
  sparklineItems, weeklyTrend, dailyAvg, categoryComposition,
  inflationRegression, anomalyItems, expenseRecords,
} from './dashboard/data';

type AnalyticsView = 'trend' | 'composition' | 'inflation';
type AnomalyFilter = 'all' | 'typo' | 'high';

const analyticsOptions: { id: AnalyticsView; label: string }[] = [
  { id: 'trend', label: 'Tren Pengeluaran Mingguan & Harian' },
  { id: 'composition', label: 'Analisis Komposisi Kategori Pengeluaran (Agu–Nov 2026)' },
  { id: 'inflation', label: 'Detail Inflasi & Regresi Linear Bahan Baku' },
];

const anomalyOptions: { id: AnomalyFilter; label: string }[] = [
  { id: 'all', label: 'Semua Temuan' },
  { id: 'typo', label: 'Salah Hitung / Potensi Typo' },
  { id: 'high', label: 'Nominal Sangat Tinggi' },
];

function SummaryCard({ icon: Icon, label, value, sub }: { icon: typeof Wallet; label: string; value: string; sub?: string }) {
  return (
    <Card accent className="p-5">
      <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#6B7280] dark:text-[#A8A29E]">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3F4F6] dark:bg-[#2F2A24]">
          <Icon className="h-4 w-4 text-[#EA580C]" strokeWidth={2} />
        </span>
        {label}
      </div>
      <p className="mt-3 text-[22px] font-bold tracking-tight text-[#111827] dark:text-[#F9FAFB] [font-variant-numeric:tabular-nums]">{value}</p>
      {sub && <p className="mt-1.5 text-[12px] text-[#9CA3AF]">{sub}</p>}
    </Card>
  );
}

function Select<T extends string>({ value, onChange, options, className = '' }: {
  value: T; onChange: (v: T) => void; options: { id: T; label: string }[]; className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
        className="w-full appearance-none rounded-lg border border-gray-200 bg-[#F9FAFB] py-2 pl-3 pr-8 text-[12.5px] font-medium text-[#111827] outline-none transition-colors hover:border-gray-300 focus:border-[#F97316] dark:border-[#332E29] dark:bg-[#26221E] dark:text-[#F3F4F6] dark:hover:border-[#4a4239]"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
    </div>
  );
}

function DashboardContent({ dark, onToggleDark }: { dark: boolean; onToggleDark: () => void }) {
  const [analytics, setAnalytics] = useState<AnalyticsView>('trend');
  const [showDetail, setShowDetail] = useState(false);
  const [anomalyFilter, setAnomalyFilter] = useState<AnomalyFilter>('all');
  const [period, setPeriod] = useState('3bln');
  const [category, setCategory] = useState('all');

  const periodOptions = [
    { id: '30hr', label: '30 Hari Terakhir' },
    { id: '3bln', label: '3 Bulan Terakhir' },
    { id: '6bln', label: '6 Bulan Terakhir' },
  ];
  const categoryOptions = [
    { id: 'all', label: 'Semua Kategori' },
    { id: 'bahan', label: 'Bahan Baku' },
    { id: 'kemasan', label: 'Kemasan' },
    { id: 'ops', label: 'Operasional' },
  ];

  const filteredAnomalies = anomalyItems.filter((a) => anomalyFilter === 'all' || a.kind === anomalyFilter);

  return (
    <main className="w-[1200px] px-8 pb-8 pt-7" style={{ backgroundColor: dark ? '#171411' : '#FCFBF7' }}>
      {/* Header */}
      <header className="relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 dark:border-[#332E29] dark:bg-[#1F1C18]">
        <PumpkinArt className="pointer-events-none absolute -right-2 -top-4 h-[130px] w-[240px] opacity-[0.13]" />
        <div className="relative flex items-start justify-between">
          <div>
            <h1 className="text-[24px] font-bold tracking-tight text-[#111827] dark:text-[#F9FAFB]">Beranda</h1>
            <p className="mt-1 text-[13px] text-[#6B7280] dark:text-[#9CA3AF]">Lapis Labu Samarinda / Owner</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleDark}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F3F4F6] text-[#6B7280] transition-colors hover:bg-[#E5E7EB] dark:bg-[#2F2A24] dark:text-[#A8A29E] dark:hover:bg-[#3a332c]"
              aria-label="Ganti mode terang/gelap"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-[#F3F4F6] px-4 py-2.5 text-[13px] font-semibold text-[#111827] transition-colors hover:bg-[#E5E7EB] dark:bg-[#2F2A24] dark:text-[#F3F4F6] dark:hover:bg-[#3a332c]">
              <Upload className="h-4 w-4" strokeWidth={2.2} />
              Upload CSV / Excel
            </button>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-[#EA580C]"
            >
              <FileBarChart className="h-4 w-4" strokeWidth={2.2} />
              Lihat Laporan
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </header>

      {/* Smart alert */}
      <div className="flex items-start gap-3 rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-4 dark:border-[#4a2c14] dark:bg-[#2a1c0e]">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F97316]">
          <AlertTriangle className="h-4 w-4 text-white" strokeWidth={2.2} />
        </span>
        <div className="text-[13px] leading-relaxed text-[#111827] dark:text-[#F3F4F6]">
          <span className="font-bold">Peringatan Inflasi:</span> Harga rata-rata 'Telur Ayam' naik 15% dalam 30 hari terakhir (rata-rata Rp 32.000/kg). Cek kembali HPP Lapis Labu atau pertimbangkan pemasok baru.
        </div>
      </div>

      {/* 4-card summary */}
      <div className="grid grid-cols-4 gap-5">
        <SummaryCard icon={Wallet} label="Bulan Ini" value="Rp4.850.000" sub="+8,2% vs bulan lalu" />
        <SummaryCard icon={CalendarDays} label="Hari Ini" value="Rp185.000" sub="2 transaksi tercatat" />
        <SummaryCard icon={TrendingUp} label="Minggu Ini" value="Rp1.240.000" sub="sesuai target mingguan" />
        <SummaryCard icon={Hash} label="Transaksi Bulan Ini" value="42 transaksi" sub="Top: Bahan Baku" />
      </div>

      {/* Sparklines */}
      <div className="grid grid-cols-4 gap-5">
        {sparklineItems.map((item) => (
          <Card key={item.name} className="p-5">
            <p className="text-[12.5px] font-medium text-[#6B7280] dark:text-[#A8A29E]">{item.name}</p>
            <div className="mt-1.5 flex items-baseline gap-2">
              <p className="text-[18px] font-bold text-[#111827] dark:text-[#F9FAFB] [font-variant-numeric:tabular-nums]">{item.price}</p>
              <span className="text-[11px] text-[#9CA3AF]">{item.unit}</span>
              <span
                className={`ml-auto flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                  item.delta > 0
                    ? 'bg-[#FEF2F2] text-[#DC2626] dark:bg-[#3a1a1a] dark:text-[#f87171]'
                    : 'bg-[#F0FDF4] text-[#16A34A] dark:bg-[#1a2e22] dark:text-[#4ADE80]'
                }`}
              >
                {item.delta > 0 ? '▲' : '▼'} {Math.abs(item.delta).toFixed(1)}%
              </span>
            </div>
            <Sparkline data={item.data} up={item.delta > 0} className="mt-3 w-full" />
          </Card>
        ))}
      </div>

      {/* Unified analytics card */}
      <Card>
        <div className="flex flex-wrap items-center gap-3 border-b border-gray-200 p-5 dark:border-[#332E29]">
          <div className="mr-auto">
            <h2 className="text-[15px] font-bold text-[#111827] dark:text-[#F9FAFB]">Analitik Pengeluaran</h2>
            <p className="mt-0.5 text-[12px] text-[#9CA3AF]">Pilih jenis analisis, periksa detail grafik bila perlu</p>
          </div>
          <Select value={analytics} onChange={setAnalytics} options={analyticsOptions} className="w-[340px]" />
          <button
            onClick={() => setShowDetail((s) => !s)}
            className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3.5 py-2 text-[12.5px] font-semibold text-[#111827] transition-colors hover:bg-[#F3F4F6] dark:border-[#332E29] dark:text-[#F3F4F6] dark:hover:bg-[#2F2A24]"
          >
            {showDetail ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            {showDetail ? 'Sembunyikan Detail Grafik' : 'Lihat Detail Grafik'}
          </button>
        </div>

        <div className="p-5">
          {analytics === 'trend' && (
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Select value={period} onChange={setPeriod} options={periodOptions} className="w-[170px]" />
                <Select value={category} onChange={setCategory} options={categoryOptions} className="w-[170px]" />
                <span className="ml-auto text-[12px] text-[#9CA3AF]">Periode Aktif: {periodOptions.find((p) => p.id === period)?.label}</span>
              </div>
              {showDetail ? (
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="mb-2 text-[12.5px] font-semibold text-[#6B7280] dark:text-[#A8A29E]">Tren Mingguan (Line Chart)</p>
                    <LineChart points={weeklyTrend} height={210} className="w-full" />
                  </div>
                  <div>
                    <p className="mb-2 text-[12.5px] font-semibold text-[#6B7280] dark:text-[#A8A29E]">Rata-rata Harian Sen–Min (Bar Chart)</p>
                    <BarChart bars={dailyAvg} height={210} className="w-full" dark={dark} />
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-lg bg-[#F9FAFB] p-4 dark:bg-[#26221E]">
                  <p className="text-[13px] text-[#6B7280] dark:text-[#A8A29E]">Ringkasan: pengeluaran minggu ini <span className="font-bold text-[#111827] dark:text-[#F9FAFB]">Rp1.240.000</span>, puncak di hari Sabtu.</p>
                  <button onClick={() => setShowDetail(true)} className="text-[12.5px] font-semibold text-[#EA580C] hover:underline">
                    Lihat Detail Grafik
                  </button>
                </div>
              )}
            </div>
          )}

          {analytics === 'composition' && (
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Select value={period} onChange={setPeriod} options={periodOptions} className="w-[170px]" />
                <Select value={category} onChange={setCategory} options={categoryOptions} className="w-[170px]" />
                <span className="ml-auto text-[12px] text-[#9CA3AF]">Agu–Nov 2026 · Total Rp4.850.000 · Tertinggi: Bahan Baku 46%</span>
              </div>
              {showDetail ? (
                <div className="grid grid-cols-[1.6fr_1fr] gap-6">
                  <BarChart
                    bars={categoryComposition.map((c) => ({ label: c.label, value: c.pct * 1000 }))}
                    height={230}
                    className="w-full"
                    dark={dark}
                  />
                  <div className="flex flex-col gap-2">
                    {categoryComposition.map((c) => (
                      <div key={c.label} className="flex items-center justify-between rounded-lg bg-[#F9FAFB] px-3 py-2 dark:bg-[#26221E]">
                        <span className="flex items-center gap-2 text-[12.5px] font-medium text-[#111827] dark:text-[#F3F4F6]">
                          <Tag className="h-3.5 w-3.5 text-[#EA580C]" />
                          {c.label}
                        </span>
                        <span className="text-[12.5px] font-bold text-[#111827] dark:text-[#F9FAFB] [font-variant-numeric:tabular-nums]">
                          {c.pct}% · {c.rp >= 1_000_000 ? `Rp${(c.rp / 1_000_000).toFixed(2).replace('.', ',')}jt` : `Rp${Math.round(c.rp / 1000)}rb`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-lg bg-[#F9FAFB] p-4 dark:bg-[#26221E]">
                  <p className="text-[13px] text-[#6B7280] dark:text-[#A8A29E]">Ringkasan: kategori terbesar <span className="font-bold text-[#111827] dark:text-[#F9FAFB]">Bahan Baku (46%)</span> dari total Rp4.850.000.</p>
                  <button onClick={() => setShowDetail(true)} className="text-[12.5px] font-semibold text-[#EA580C] hover:underline">
                    Lihat Detail Grafik
                  </button>
                </div>
              )}
            </div>
          )}

          {analytics === 'inflation' && (
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Select value={period} onChange={setPeriod} options={periodOptions} className="w-[170px]" />
                <Select value={category} onChange={setCategory} options={categoryOptions} className="w-[170px]" />
                <span className="ml-auto text-[12px] text-[#9CA3AF]">Regresi: +Rp1.375/bulan (Telur Ayam, Agu–Nov 2026)</span>
              </div>
              <div className="grid grid-cols-[1.5fr_1fr] gap-5">
                {showDetail ? (
                  <RegressionChart points={inflationRegression} className="w-full" />
                ) : (
                  <div className="flex items-center justify-between rounded-lg bg-[#F9FAFB] p-4 dark:bg-[#26221E]">
                    <p className="text-[13px] text-[#6B7280] dark:text-[#A8A29E]">Harga Telur Ayam naik konsisten ~15% sejak Agustus.</p>
                    <button onClick={() => setShowDetail(true)} className="text-[12.5px] font-semibold text-[#EA580C] hover:underline">
                      Lihat Detail Grafik
                    </button>
                  </div>
                )}
                <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 dark:border-[#2A4736] dark:bg-[#1A2E22]">
                  <p className="text-[12px] font-bold uppercase tracking-wide text-[#047857] dark:text-[#6EE7B7]">Rekomendasi</p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[12.5px] leading-relaxed text-[#064E3B] dark:text-[#D1FAE5]">
                    <li>Kunci harga telur dengan pemasok tetap selama 3 bulan.</li>
                    <li>Naikkan harga jual Lapis Labu 3–5% atau sesuaikan porsi.</li>
                    <li>Review HPP per resep setiap 2 minggu.</li>
                  </ul>
                  <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1A2E22] px-4 py-2 text-[12.5px] font-semibold text-[#D1FAE5] transition-opacity hover:opacity-90 dark:bg-[#2A4736] dark:text-[#ECFDF5]">
                    Lihat Laporan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Bottom 2-col grid */}
      <div className="grid grid-cols-2 gap-5">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-[15px] font-bold text-[#111827] dark:text-[#F9FAFB]">Sistem Peringatan Dini (Deteksi Anomali)</h2>
              <p className="mt-0.5 text-[12px] text-[#9CA3AF]">{filteredAnomalies.length} temuan perlu ditinjau</p>
            </div>
            <Select value={anomalyFilter} onChange={setAnomalyFilter} options={anomalyOptions} className="w-[220px]" />
          </div>
          <div className="mt-4 flex flex-col gap-2.5">
            {filteredAnomalies.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-lg border border-gray-200 p-3.5 transition-colors hover:bg-[#F9FAFB] dark:border-[#332E29] dark:hover:bg-[#26221E]">
                <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  a.kind === 'typo' ? 'bg-[#FEF2F2] text-[#DC2626] dark:bg-[#3a1a1a] dark:text-[#f87171]' : 'bg-[#FFF7ED] text-[#EA580C] dark:bg-[#2a1c0e] dark:text-[#F97316]'
                }`}>
                  <ShieldAlert className="h-4 w-4" strokeWidth={2.2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-[#111827] dark:text-[#F3F4F6]">{a.title}</p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[#6B7280] dark:text-[#9CA3AF]">{a.detail}</p>
                  <p className="mt-1 text-[11px] text-[#9CA3AF]">{a.date}</p>
                </div>
                <span className="shrink-0 text-[13px] font-bold text-[#DC2626] dark:text-[#f87171] [font-variant-numeric:tabular-nums]">{a.amount}</span>
              </div>
            ))}
            {filteredAnomalies.length === 0 && (
              <p className="rounded-lg bg-[#F9FAFB] p-4 text-center text-[12.5px] text-[#9CA3AF] dark:bg-[#26221E]">Tidak ada temuan pada filter ini.</p>
            )}
          </div>
        </Card>

        <Card className="flex flex-col p-5">
          <div>
            <h2 className="text-[15px] font-bold text-[#111827] dark:text-[#F9FAFB]">Track Record Pengeluaran Terbaru</h2>
            <p className="mt-0.5 text-[12px] text-[#9CA3AF]">5 pencatatan terakhir</p>
          </div>
          <div className="mt-4 flex flex-1 flex-col divide-y divide-gray-100 dark:divide-[#2E2924]">
            {expenseRecords.map((r) => (
              <div key={r.id} className="flex items-center gap-3 py-3">
                <span className="rounded-full bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#6B7280] dark:bg-[#2F2A24] dark:text-[#A8A29E]">
                  {r.items} barang
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#111827] dark:text-[#F3F4F6]">{r.store}</p>
                  <p className="text-[11.5px] text-[#9CA3AF]">{r.date}</p>
                </div>
                <span className="text-[14px] font-bold text-[#111827] dark:text-[#F9FAFB] [font-variant-numeric:tabular-nums]">{r.total}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3 dark:border-[#332E29]">
            <p className="text-[11.5px] text-[#9CA3AF]">Total 5 transaksi terakhir: Rp1.151.000</p>
            <a href="#" onClick={(e) => e.preventDefault()} className="flex items-center gap-1 text-[12.5px] font-semibold text-[#EA580C] hover:underline">
              Lihat Laporan
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Card>
      </div>
    </main>
  );
}

function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={`${dark ? 'dark' : ''} font-sans antialiased`}>
      <div className="flex min-h-screen" style={{ backgroundColor: dark ? '#171411' : '#FCFBF7' }}>
        <Sidebar dark={dark} />
        <DashboardContent dark={dark} onToggleDark={() => setDark((d) => !d)} />
      </div>
    </div>
  );
}

export default App;
