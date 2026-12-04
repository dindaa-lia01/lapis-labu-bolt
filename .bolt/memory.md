# Project memory

## Product intent & audience

- Internal analytics dashboard for an SME bakery, "Lapis Labu Samarinda" (pumpkin layer cake business in Samarinda, Indonesia).
- Primary user: the non-technical business owner ("Owner" role); copy is Indonesian and must be scannable at a glance.
- Core workflows: CSV/Excel expense upload, spending summaries, raw-material price monitoring (Telur Ayam, Tepung Terigu, Gula Pasir, Kemasan), inflation alerts, anomaly detection, and a shortcut to a fuller "Laporan" (report) page.

## Brand personality & voice

- Warm, approachable, trustworthy — clean and professional, not loud or cartoonish despite the pumpkin theme.
- Indonesian UI copy; friendly but concise owner-facing tone.

## Visual design & UX direction

- Fixed left sidebar is a protected exact reference: 240px wide, brand mark "Lapis Labu" / "Samarinda", fixed menu items with orange active state, bottom profile footer — never alter.
- Dashboard content: 1200px vertical auto-layout frame, padding 28px top / 32px sides+bottom, 20px section gap → 1136px inner width.
- Light palette: canvas #FCFBF7/#FAF8F5, cards #FFFFFF with 1px #E5E7EB borders, badges/icon buttons #F3F4F6, orange accent #F97316/#EA580C (primary actions, card bottom accent lines, chart bars), olive #4D7C0F for Sab bar, mint #ECFDF5/#D1FAE5 for recommendation cards; text #111827 / #6B7280 / #9CA3AF.
- Dark palette: warm charcoal canvas #171411/#1C1917 (never pure black), cards #1F1C18/#26221E with #332E29 borders, badges #2F2A24, recommendation cards #1A2E22 with #2A4736 border, olive #4D7C0F/#3F6212 for Sab; text #F9FAFB / #9CA3AF / #A8A29E. Light/dark share identical layout.
- Subtle low-opacity pumpkin line-art accents tucked in header/banner corners only.
- Page structure: clean header (title "Beranda" + subtitle; only Upload CSV/Excel and Laporan shortcut — period/category filters live inside card toolbars, never in the header) → AI inflation alert banner → 4 equal summary cards (Bulan Ini, Hari Ini, Minggu Ini, Transaksi Bulan Ini) → 4 sparkline cards with Rp price + red-up/green-down delta badges → unified analytics card (Select filter with 3 options: weekly/daily trend, category composition, inflation + linear regression with red trendline; collapsible "Lihat/Sembunyikan Detail Grafik" accordion so heavy charts stay hidden by default) → 2-column row: anomaly detection (scoped dropdown: Semua Temuan, Salah Hitung/Potensi Typo, Nominal Sangat Tinggi) + recent expense track record (date, item-count pill, store name, right-aligned bold subtotal, footnote + Laporan shortcut).
- Use tabular numerals for Rp amounts; right-align monetary totals.
- All charts are custom lightweight SVG; avoid adding chart/UI libraries.

## Decisions, constraints & rationale

- Charts grouped into one analytics card with a Select filter + accordion to keep the page airy and avoid overwhelming the owner with many open charts at once.
- Filters are scoped per card (analytics toolbar, anomaly dropdown) rather than global header-level, per explicit direction.
- Fixed placeholder figures in use: Bulan Ini Rp4.850.000, Hari Ini Rp185.000, Minggu Ini Rp1.240.000, 42 transaksi; Telur Ayam alert (+15% in 30 days, avg Rp 32.000/kg); composition period Agu–Nov 2026.
- `.bolt/prompt` global instructions (JSX + Tailwind, lucide-react icons only, `@/` alias, no extra UI/icon packages, production-quality non-cookie-cutter output) apply and are not restated here.

## Open questions & assumptions

- Sidebar menu item list is only known from the reference image; items beyond "Beranda" not yet itemized in text.
- Data is currently mock/static; real CSV upload parsing and persistence not yet implemented or specified.
- "Laporan" page itself is not yet designed — only shortcut entry points exist.
- Exact sparkline history ranges and regression model parameters unspecified (illustrative data used).