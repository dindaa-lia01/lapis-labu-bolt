import { LayoutDashboard, FileBarChart, Receipt, Package, ShoppingCart, Users, Settings, LifeBuoy } from 'lucide-react';

const menu = [
  { icon: LayoutDashboard, label: 'Beranda', active: true },
  { icon: FileBarChart, label: 'Laporan', active: false },
  { icon: Receipt, label: 'Pengeluaran', active: false },
  { icon: Package, label: 'Stok Bahan', active: false },
  { icon: ShoppingCart, label: 'Pesanan', active: false },
  { icon: Users, label: 'Pemasok', active: false },
  { icon: Settings, label: 'Pengaturan', active: false },
];

function Sidebar({ dark }: { dark: boolean }) {
  return (
    <aside
      className="flex h-[900px] w-[240px] shrink-0 flex-col p-[20px]"
      style={{ borderRight: `1px solid ${dark ? '#2E2924' : '#E5E7EB'}`, backgroundColor: dark ? '#1F1C18' : '#FFFFFF' }}
    >
      <div className="flex items-center gap-3 px-2 pb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F97316]">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
            <ellipse cx="12" cy="14" rx="8" ry="6.5" />
            <ellipse cx="12" cy="14" rx="3.5" ry="6.5" />
            <path d="M12 7.5c-.5-2 .5-3.5 1.5-4" />
          </svg>
        </div>
        <div className="leading-tight">
          <p className="text-[15px] font-bold text-[#111827] dark:text-[#F9FAFB]">Lapis Labu</p>
          <p className="text-[12px] font-medium text-[#9CA3AF]">Samarinda</p>
        </div>
      </div>

      <nav className="mt-2 flex flex-col gap-1">
        {menu.map((item) => (
          <a
            key={item.label}
            href="#"
            onClick={(e) => e.preventDefault()}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium transition-colors ${
              item.active
                ? 'bg-[#F97316] text-white'
                : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] dark:text-[#A8A29E] dark:hover:bg-[#2F2A24] dark:hover:text-[#F3F4F6]'
            }`}
          >
            <item.icon className="h-[18px] w-[18px]" strokeWidth={2} />
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-1">
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13.5px] font-medium text-[#6B7280] transition-colors hover:bg-[#F3F4F6] hover:text-[#111827] dark:text-[#A8A29E] dark:hover:bg-[#2F2A24] dark:hover:text-[#F3F4F6]"
        >
          <LifeBuoy className="h-[18px] w-[18px]" strokeWidth={2} />
          Bantuan
        </a>
        <div className="mt-2 flex items-center gap-3 rounded-xl border border-gray-200 p-3 dark:border-[#332E29]">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[12px] font-bold text-[#EA580C] dark:bg-[#2F2A24]">
            HB
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-semibold text-[#111827] dark:text-[#F3F4F6]">Hj. Badriah</p>
            <p className="truncate text-[11.5px] text-[#9CA3AF]">Owner</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
